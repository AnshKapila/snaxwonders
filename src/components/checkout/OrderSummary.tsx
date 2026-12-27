import React from "react";
import Image from "next/image";
import type { Cart } from "@/lib/woo/types";

export function OrderItems({ cart }: { cart: Cart }) {
  return (
    <ul className="space-y-3">
      {cart.items.map((item) => (
        <li key={item.key} className="flex items-center gap-3">
          <div className="relative w-12 h-14 rounded-xl bg-[#FFE8D6] overflow-hidden shrink-0">
            <Image src={item.image} alt="" fill sizes="48px" className="object-contain p-1" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display font-bold text-sm leading-tight">{item.name}</p>
            <p className="font-body text-xs text-[#5C4B44]">
              {item.subtitle} · Qty {item.quantity}
            </p>
          </div>
          <span className="font-display font-bold text-sm">₹{item.lineTotal}</span>
        </li>
      ))}
    </ul>
  );
}

/** `ready` is false while the shipping charge for the entered address is not known. */
export function OrderTotals({ cart, ready = true }: { cart: Cart; ready?: boolean }) {
  const known = ready && cart.shipping !== null;
  const shipping = !known ? "Enter your address" : cart.shipping === 0 ? "Free" : `₹${cart.shipping}`;
  return (
    <dl className="space-y-2 pt-4 border-t border-[#1E1210]/10 font-body text-sm">
      <Row label="Subtotal" value={`₹${cart.subtotal}`} />
      {cart.discount > 0 && <Row label="Discount" value={`−₹${cart.discount}`} />}
      <Row label="Delivery" value={shipping} />
      <div className="flex justify-between items-baseline pt-2 border-t border-[#1E1210]/10">
        <dt className="font-semibold">Total</dt>
        <dd className="font-display font-extrabold text-2xl" data-testid="order-total">
          {known ? `₹${cart.total}` : "—"}
        </dd>
      </div>
      {known && cart.tax > 0 && (
        <p className="text-xs text-[#5C4B44] text-right">Includes ₹{cart.tax} GST</p>
      )}
    </dl>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-[#5C4B44]">
      <dt>{label}</dt>
      <dd className="text-[#1E1210]">{value}</dd>
    </div>
  );
}
