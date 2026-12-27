import type { PlacedOrder } from "@/lib/woo/types";

const KEY = "snax_last_order";

/** Kept only in this browser tab, so no personal details end up in the page address. */
export function saveOrder(order: PlacedOrder) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(order));
  } catch {
    // Storage is blocked: the confirmation page falls back to pointing at the email.
  }
}

export function readOrder(): PlacedOrder | null {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "null") as PlacedOrder | null;
  } catch {
    return null;
  }
}
