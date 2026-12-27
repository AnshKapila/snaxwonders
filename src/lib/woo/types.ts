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
  discount: number;
  /** Null until WooCommerce has an address it can deliver to. */
  shipping: number | null;
  /** Tax already included in the total. */
  tax: number;
  total: number;
  codAvailable: boolean;
}

export const EMPTY_CART: Cart = {
  items: [],
  subtotal: 0,
  discount: 0,
  shipping: null,
  tax: 0,
  total: 0,
  codAvailable: false,
};

export interface CheckoutDetails {
  first_name: string;
  last_name: string;
  address_1: string;
  address_2: string;
  city: string;
  state: string;
  postcode: string;
  phone: string;
  email: string;
}

export interface PlacedOrder {
  /** Null when WooCommerce took the order but its reply was lost. */
  number: string | null;
  cart: Cart;
  details: CheckoutDetails;
}

export interface CartResponse {
  cart?: Cart;
  order?: PlacedOrder;
  error?: string;
}

export type CartRequest =
  | { action: "add"; items: { id: string; unit: SellUnit; quantity: number }[] }
  | { action: "update"; key: string; quantity: number }
  | { action: "remove"; key: string };
