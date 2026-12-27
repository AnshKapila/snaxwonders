import type { SellUnit } from "@/data/skus";

export interface LiveOffer {
  wooId: number;
  price: number;
  inStock: boolean;
}

/** Offers by site product id. A missing offer means the SKU is not published in WooCommerce. */
export type LiveCatalog = Record<string, Partial<Record<SellUnit, LiveOffer>>>;

export interface CartItem {
  key: string;
  id: string;
  name: string;
  unit: SellUnit;
  quantity: number;
  maxQuantity: number;
  lineTotal: number;
  image: string;
  subtitle: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
}

export interface CartResponse {
  cart?: Cart;
  error?: string;
}

export type CartRequest =
  | { action: "add"; items: { id: string; unit: SellUnit; quantity: number }[] }
  | { action: "update"; key: string; quantity: number }
  | { action: "remove"; key: string };
