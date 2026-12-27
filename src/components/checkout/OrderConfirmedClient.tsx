"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { INDIAN_STATES } from "@/data/india";
import { getWhatsAppUrl } from "@/data/pdp-catalog";
import type { PlacedOrder } from "@/lib/woo/types";
import { CARD, CheckoutShell } from "./CheckoutShell";
import { readOrder } from "./lastOrder";
import { OrderItems, OrderTotals } from "./OrderSummary";

export function OrderConfirmedClient() {
  // Undefined until this tab's storage has been read.
  const [order, setOrder] = useState<PlacedOrder | null | undefined>(undefined);
  useEffect(() => setOrder(readOrder()), []);

  if (order === undefined) return <CheckoutShell>{null}</CheckoutShell>;

  if (!order) {
    return (
      <CheckoutShell>
        <div className={`${CARD} max-w-xl mx-auto text-center space-y-4`}>
          <h1 className="font-display font-extrabold text-3xl">No recent order here.</h1>
          <p className="font-body text-sm text-[#5C4B44]">
            If you have just ordered, your confirmation is in your email.
          </p>
          <Link href="/shop" className="font-body font-semibold text-sm underline underline-offset-4">
            Go to the shop
          </Link>
        </div>
      </CheckoutShell>
    );
  }

  const { cart, details, number } = order;
  return (
    <CheckoutShell>
      <div className={`${CARD} max-w-2xl mx-auto space-y-6`}>
        <div className="space-y-2">
          <CheckCircle2 className="w-10 h-10 text-[#147A3B]" />
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.03em]">
            Thank you, {details.first_name}!
          </h1>
          <p className="font-body text-sm text-[#5C4B44]">
            {number ? (
              <>
                Order <strong className="text-[#1E1210]">#{number}</strong> is confirmed.
              </>
            ) : (
              "We have received your order. Your order number will be in your email."
            )}{" "}
            Pay ₹{cart.total} in cash when it arrives.
          </p>
        </div>

        <OrderItems cart={cart} />
        <OrderTotals cart={cart} />

        <div className="font-body text-sm text-[#5C4B44] pt-4 border-t border-[#1E1210]/10">
          <h2 className="font-semibold text-[#1E1210]">Delivering to</h2>
          <address className="not-italic">
            {details.first_name} {details.last_name}
            <br />
            {[details.address_1, details.address_2].filter(Boolean).join(", ")}
            <br />
            {details.city}, {INDIAN_STATES[details.state]} {details.postcode}
            <br />
            {details.phone} · {details.email}
          </address>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/shop"
            className="snax-btn inline-flex items-center justify-center h-12 px-7 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm"
          >
            Keep shopping
          </Link>
          <a
            href={getWhatsAppUrl(
              number
                ? `Hi Snaxwonders! I have a question about order #${number}.`
                : "Hi Snaxwonders! I have a question about the order I just placed."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body font-semibold text-sm text-[#147A3B] hover:underline underline-offset-4"
          >
            <MessageCircle className="w-4 h-4" />
            Ask about this order
          </a>
        </div>
      </div>
    </CheckoutShell>
  );
}
