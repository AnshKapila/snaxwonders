import type { Metadata } from "next";
import { OrderConfirmedClient } from "@/components/checkout/OrderConfirmedClient";

export const metadata: Metadata = {
  title: "Order Confirmed | Snaxwonders",
  robots: { index: false },
};

export default function OrderConfirmedPage() {
  return <OrderConfirmedClient />;
}
