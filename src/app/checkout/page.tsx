import type { Metadata } from "next";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout | Snaxwonders",
  robots: { index: false },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
