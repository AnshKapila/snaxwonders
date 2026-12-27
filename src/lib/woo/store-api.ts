import "server-only";
import { findBySku, WOO_SKUS } from "@/data/skus";
import { PDP_CATALOG } from "@/data/pdp-catalog";
import type { Cart, CartItem, CheckoutDetails, LiveCatalog, PlacedOrder } from "./types";
import { EMPTY_CART } from "./types";

const TIMEOUT_MS = 10_000;
/** Placing an order also sends emails, which can be slow. */
const ORDER_TIMEOUT_MS = 45_000;

/** Used by production builds unless WOO_STORE_URL says otherwise. It is a public address, not a secret. */
const LIVE_STORE_URL = "https://store.snaxwonders.com";

export class StoreError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

interface WooMoney {
  currency_minor_unit: number;
}

interface WooProduct {
  id: number;
  sku: string;
  is_in_stock: boolean;
  is_purchasable: boolean;
  prices: WooMoney & { price: string };
}

interface WooCart {
  items: {
    key: string;
    name: string;
    sku: string;
    quantity: number;
    quantity_limits?: { maximum?: number };
    images?: { src: string }[];
    totals: WooMoney & { line_subtotal: string; line_subtotal_tax: string };
  }[];
  shipping_rates?: {
    package_id: number | string;
    shipping_rates: { rate_id: string; price: string; taxes: string; selected: boolean }[];
  }[];
  payment_methods?: string[];
  totals: WooMoney & {
    total_items: string;
    total_items_tax: string;
    total_discount: string;
    total_discount_tax: string;
    total_shipping: string | null;
    total_shipping_tax: string | null;
    total_tax: string;
    total_price: string;
  };
}

interface WooOrder {
  order_id: number;
  order_number?: string;
  payment_result?: { payment_status?: string };
}

function apiBase(): string | null {
  const configured =
    process.env.WOO_STORE_URL ??
    (process.env.NODE_ENV === "production" ? LIVE_STORE_URL : undefined);
  const url = configured?.trim().replace(/\/+$/, "");
  return url ? `${url}/wp-json/wc/store/v1` : null;
}

/** WooCommerce sends money as whole paise in strings, e.g. "1500" for ₹15. */
function toRupees(paise: number, money: WooMoney): number {
  return paise / 10 ** money.currency_minor_unit;
}

function plainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&quot;/g, '"')
    .replace(/&[mn]dash;/g, "–")
    .replace(/&amp;/g, "&")
    .trim();
}

/** Live prices and stock, or null when the store is not configured or not reachable. */
export async function getLiveCatalog(): Promise<LiveCatalog | null> {
  const base = apiBase();
  if (!base) return null;

  const skus = Object.values(WOO_SKUS).flatMap((units) => [units.pouch, units.box]);
  const query = new URLSearchParams({ sku: skus.join(","), per_page: "100" });
  try {
    const res = await fetch(`${base}/products?${query}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const catalog: LiveCatalog = {};
    for (const product of (await res.json()) as WooProduct[]) {
      const match = findBySku(product.sku);
      if (!match) continue;
      (catalog[match.id] ??= {})[match.unit] = {
        wooId: product.id,
        price: toRupees(Number(product.prices.price), product.prices),
        inStock: product.is_in_stock && product.is_purchasable,
      };
    }
    return catalog;
  } catch (error) {
    console.error("[woo] Could not load products:", error);
    return null;
  }
}

function toCart(raw: WooCart): Cart {
  const items = raw.items.map((line): CartItem => {
    const match = findBySku(line.sku);
    const product = PDP_CATALOG.find((p) => p.id === match?.id);
    const unit = match?.unit ?? "pouch";
    return {
      key: line.key,
      id: match?.id ?? line.sku,
      name: product?.name ?? plainText(line.name),
      unit,
      quantity: line.quantity,
      maxQuantity: line.quantity_limits?.maximum ?? 9999,
      lineTotal: toRupees(
        Number(line.totals.line_subtotal) + Number(line.totals.line_subtotal_tax),
        line.totals
      ),
      image: product?.media[0]?.src ?? "/images/products/cream-onion.png",
      subtitle: !product
        ? ""
        : unit === "pouch"
          ? `${product.netQuantity.value} pack`
          : product.line === "combo"
            ? `${product.boxSizeN.value} boxes`
            : `Box (${product.boxSizeN.value} × ${product.netQuantity.value})`,
    };
  });
  const t = raw.totals;
  const canShip = raw.shipping_rates?.length
    ? raw.shipping_rates.every((p) => p.shipping_rates.length > 0)
    : false;
  return {
    items,
    subtotal: toRupees(Number(t.total_items) + Number(t.total_items_tax), t),
    discount: toRupees(Number(t.total_discount) + Number(t.total_discount_tax), t),
    shipping: canShip
      ? toRupees(Number(t.total_shipping ?? 0) + Number(t.total_shipping_tax ?? 0), t)
      : null,
    tax: toRupees(Number(t.total_tax), t),
    total: toRupees(Number(t.total_price), t),
    codAvailable: raw.payment_methods?.includes("cod") ?? false,
  };
}

/** One shopper's WooCommerce cart, identified by its Cart-Token. */
export class CartSession {
  constructor(public token: string | undefined) {}

  async load(): Promise<Cart> {
    return toCart(await this.send("GET", "cart"));
  }

  async add(wooId: number, quantity: number): Promise<Cart> {
    return this.change("add-item", { id: wooId, quantity });
  }

  async update(key: string, quantity: number): Promise<Cart> {
    return this.change("update-item", { key, quantity });
  }

  async remove(key: string): Promise<Cart> {
    return this.change("remove-item", { key });
  }

  /** Sets the delivery address and applies the cheapest shipping WooCommerce offers for it. */
  async quote(address: Partial<CheckoutDetails>): Promise<Cart> {
    const { email, ...rest } = address;
    const shipping = { ...rest, country: "IN" };
    let raw = await this.changeRaw("update-customer", {
      shipping_address: shipping,
      billing_address: email ? { ...shipping, email } : shipping,
    });
    for (const pack of raw.shipping_rates ?? []) {
      const cost = (r: { price: string; taxes: string }) => Number(r.price) + Number(r.taxes);
      const cheapest = [...pack.shipping_rates].sort((a, b) => cost(a) - cost(b))[0];
      if (cheapest && !cheapest.selected) {
        raw = await this.changeRaw("select-shipping-rate", {
          package_id: pack.package_id,
          rate_id: cheapest.rate_id,
        });
      }
    }
    return toCart(raw);
  }

  async placeCodOrder(
    cart: Cart,
    details: CheckoutDetails,
    note: string
  ): Promise<{ cart: Cart; order: PlacedOrder }> {
    const { email, ...address } = details;
    const shipping = { ...address, country: "IN" };
    const placed = (number: string | null) => ({
      cart: EMPTY_CART,
      order: { number, cart, details },
    });
    try {
      const order = await this.send<WooOrder>(
        "POST",
        "checkout",
        {
          billing_address: { ...shipping, email },
          shipping_address: shipping,
          customer_note: note,
          payment_method: "cod",
        },
        ORDER_TIMEOUT_MS
      );
      if (order.payment_result?.payment_status !== "success") {
        console.error("[woo] Order not accepted:", order.order_id, order.payment_result);
        throw new StoreError("Your order did not go through. Please try again.", 409);
      }
      return placed(order.order_number ?? String(order.order_id));
    } catch (error) {
      if (!(error instanceof StoreError) || error.status < 500) throw error;
      // The reply was lost. WooCommerce empties the cart once it accepts an order, so ask it.
      const after = await this.load().catch(() => null);
      if (after?.items.length === 0) return placed(null);
      throw new StoreError(
        "We couldn't confirm your order. Please check your email for a confirmation before trying again.",
        504
      );
    }
  }

  private async change(action: string, body: object): Promise<Cart> {
    return toCart(await this.changeRaw(action, body));
  }

  private async changeRaw(action: string, body: object): Promise<WooCart> {
    // Changes are only accepted with a token, and loading the cart is what issues one.
    if (!this.token) await this.load();
    return this.send("POST", `cart/${action}`, body);
  }

  private async send<T = WooCart>(
    method: "GET" | "POST",
    path: string,
    body?: object,
    timeout = TIMEOUT_MS
  ): Promise<T> {
    const base = apiBase();
    if (!base) throw new StoreError("Online ordering opens soon.", 503);

    const request = () => {
      // The unique query stops a WordPress page cache from serving one shopper's cart to another.
      return fetch(`${base}/${path}?nocache=${crypto.randomUUID()}`, {
        method,
        cache: "no-store",
        signal: AbortSignal.timeout(timeout),
        headers: {
          ...(body ? { "Content-Type": "application/json" } : {}),
          ...(this.token ? { "Cart-Token": this.token } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
      });
    };

    let res: Response;
    try {
      res = await request();
      if (this.token && (res.status === 401 || res.status === 403)) {
        // The saved cart expired: start a new one and try once more.
        this.token = undefined;
        if (method === "POST") await this.load();
        res = await request();
      }
    } catch (error) {
      if (error instanceof StoreError) throw error;
      console.error(`[woo] ${path} failed:`, error);
      throw new StoreError("The shop is not responding. Please try again.", 502);
    }

    this.token = res.headers.get("cart-token") ?? this.token;
    const data = await res.json().catch(() => null);
    if (res.ok && data) return data as T;

    console.error(`[woo] ${path} returned ${res.status}:`, data?.code);
    if (res.status >= 400 && res.status < 500 && typeof data?.message === "string") {
      throw new StoreError(plainText(data.message), res.status);
    }
    throw new StoreError("The shop is not responding. Please try again.", 502);
  }
}
