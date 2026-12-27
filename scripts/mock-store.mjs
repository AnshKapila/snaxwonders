// A stand-in for the parts of the WooCommerce Store API this site uses. For local development only.
// Prices differ from the ones in the repo on purpose, so it is obvious when live prices are showing.
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";

const PORT = Number(process.env.PORT ?? 4010);
const PRODUCTS = [
  ["SW-JW-CO-20G", 16], ["SW-JW-CO-BOX10", 155],
  ["SW-JW-TO-20G", 16], ["SW-JW-TO-BOX10", 155, 3],
  ["SW-JW-CH-20G", 16, 0], ["SW-JW-CH-BOX10", 155],
  ["SW-JW-COMBO-3X20G", 44], ["SW-JW-COMBO-3BOX", 440],
].map(([sku, price, stock = 9999], i) => ({ id: 101 + i, sku, price, stock }));

const money = { currency_code: "INR", currency_minor_unit: 2 };
const paise = (rupees) => String(rupees * 100);
const carts = new Map(); // token -> Map(product id -> quantity)
const addresses = new Map(); // token -> { state, free: true once free delivery is picked }
let nextOrder = 1001;

// For testing: Ladakh has no delivery, Goa raises the Cream & Onion price every time, and an order note of "lost reply" or
// "declined" acts out that problem.
function ratesFor(address, subtotal) {
  if (!address || address.state === "LA") return [];
  const flat = { rate_id: "flat_rate:2", price: "3000", taxes: "0", selected: true };
  if (subtotal < 49900) return [flat];
  // The dearer rate starts selected, so the site has to pick the free one itself.
  const free = { rate_id: "free_shipping:1", price: "0", taxes: "0", selected: !!address.free };
  return [{ ...flat, selected: !address.free }, free];
}

function cartJson(cart, address) {
  const items = [...cart].map(([id, quantity]) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return {
      key: `line-${id}`, id, quantity, name: p.sku, sku: p.sku, images: [],
      quantity_limits: { minimum: 1, maximum: p.stock, multiple_of: 1 },
      totals: { ...money, line_subtotal: paise(p.price * quantity), line_subtotal_tax: "0" },
    };
  });
  const total = items.reduce((sum, i) => sum + Number(i.totals.line_subtotal), 0);
  const rates = ratesFor(address, total);
  const shipping = Number(rates.find((r) => r.selected)?.price ?? 0);
  return {
    items,
    shipping_rates: address ? [{ package_id: 0, shipping_rates: rates }] : [],
    payment_methods: ["cod"],
    totals: {
      ...money, total_items: String(total), total_items_tax: "0", total_discount: "0",
      total_discount_tax: "0", total_shipping: String(shipping), total_shipping_tax: "0",
      total_tax: "0", total_price: String(total + shipping),
    },
  };
}

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const path = url.pathname.replace("/wp-json/wc/store/v1/", "");
  const send = (status, body, headers = {}) => {
    res.writeHead(status, { "Content-Type": "application/json", ...headers });
    res.end(JSON.stringify(body));
  };
  const fail = (status, code, message) => send(status, { code, message, data: { status } });

  if (path === "products") {
    const skus = (url.searchParams.get("sku") ?? "").split(",");
    return send(200, PRODUCTS.filter((p) => skus.includes(p.sku)).map((p) => ({
      id: p.id, sku: p.sku, is_in_stock: p.stock > 0, is_purchasable: true,
      prices: { ...money, price: paise(p.price) },
    })));
  }

  let token = req.headers["cart-token"];
  if (req.method === "POST" && !carts.has(token)) {
    return fail(401, "woocommerce_rest_missing_nonce", "Missing the Nonce header.");
  }
  if (!carts.has(token)) carts.set((token = randomUUID()), new Map());
  const cart = carts.get(token);
  const ok = () => send(200, cartJson(cart, addresses.get(token)), { "Cart-Token": token });
  if (path === "cart") return ok();

  let raw = "";
  for await (const chunk of req) raw += chunk;
  const body = JSON.parse(raw || "{}");
  if (path === "cart/update-customer") {
    if (body.shipping_address.state === "GA") PRODUCTS[0].price += 1; // Goa: prices keep rising.
    addresses.set(token, { state: body.shipping_address.state });
    return ok();
  }
  if (path === "cart/select-shipping-rate") {
    addresses.get(token).free = body.rate_id === "free_shipping:1";
    return ok();
  }
  if (path === "checkout") {
    if (!cart.size) {
      return fail(409, "woocommerce_rest_cart_empty", "Cannot place an order, your cart is empty.");
    }
    const { total_price } = cartJson(cart, addresses.get(token)).totals;
    const result = (status) =>
      send(200, { order_id: nextOrder, order_number: String(nextOrder), status: "processing",
        payment_result: { payment_status: status } }, { "Cart-Token": token });
    if (body.customer_note === "declined") return result("failure");
    cart.clear();
    console.log(`Order ${nextOrder}: ₹${total_price / 100}`, JSON.stringify(body));
    if (body.customer_note === "lost reply") return req.socket.destroy();
    result("success");
    nextOrder += 1;
    return;
  }
  const id = body.id ?? Number(String(body.key).replace("line-", ""));
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return fail(404, "woocommerce_rest_cart_invalid_key", "Cart item does not exist.");

  if (path === "cart/remove-item") {
    cart.delete(id);
    return ok();
  }
  const wanted = path === "cart/add-item" ? (cart.get(id) ?? 0) + body.quantity : body.quantity;
  if (wanted > product.stock) {
    return fail(400, "woocommerce_rest_product_partially_out_of_stock",
      `You cannot add that amount of &quot;${product.sku}&quot; to the cart &mdash; only ${product.stock} left.`);
  }
  cart.set(id, wanted);
  return ok();
}).listen(PORT, () => console.log(`Mock store on http://localhost:${PORT}`));
