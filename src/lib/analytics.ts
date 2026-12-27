/**
 * Single GA4 Analytics Event Helper for Snaxwonders
 * Pushes structured events to window.gtag (GA4) and window.dataLayer when present,
 * and logs cleanly in development mode for QA verification.
 */

export type SnaxAnalyticsEvent =
  | "view_item"
  | "select_purchase_type"
  | "select_unit"
  | "add_to_cart"
  | "subscribe_click"
  | "begin_checkout"
  | "purchase"
  | "faq_open"
  | "whatsapp_click";

export interface AnalyticsPayload {
  item_id?: string;
  item_name?: string;
  item_category?: string;
  price?: number;
  quantity?: number;
  currency?: string;
  purchase_type?: "one-time" | "subscribe";
  frequency?: "monthly" | "biweekly";
  unit?: "pouch" | "box" | "combo";
  value?: number;
  transaction_id?: string;
  question?: string;
  source?: string;
}

declare global {
  interface Window {
    gtag?: (command: "event", eventName: string, params?: Record<string, unknown>) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackEvent(event: SnaxAnalyticsEvent, payload: AnalyticsPayload = {}): void {
  if (typeof window === "undefined") return;

  const eventParams: Record<string, unknown> = {
    currency: "INR",
    ...payload,
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", event, eventParams);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event, ...eventParams });
  }

  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.debug(`[GA4] ${event}`, eventParams);
  }
}
