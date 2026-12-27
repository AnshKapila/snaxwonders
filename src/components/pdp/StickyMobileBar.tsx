"use client";

import React, { useEffect, useState } from "react";
import type { PurchaseType } from "@/data/pdp-catalog";
import type { LivePdpProduct } from "@/lib/woo/overlay";

interface StickyMobileBarProps {
  product: LivePdpProduct;
  unit: "pouch" | "box";
  purchaseType: PurchaseType;
  qty: number;
  targetRef: React.RefObject<HTMLDivElement | null>;
  onAddToCart: () => void;
}

export function StickyMobileBar({
  product,
  unit,
  purchaseType,
  qty,
  targetRef,
  onAddToCart,
}: StickyMobileBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = targetRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [targetRef]);

  const basePrice = unit === "pouch" ? product.pouchPrice.value : product.boxPrice.value;
  const isSubscribe = purchaseType === "subscribe";
  const unitPrice = isSubscribe
    ? Math.max(1, Math.round(basePrice * (1 - product.subscriptionDiscountPct.value / 100)))
    : basePrice;
  const total = unitPrice * qty;

  return (
    <div
      aria-hidden={!visible}
      className={`lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFF8F2]/95 backdrop-blur-md border-t border-[#1E1210]/12 px-4 py-3 shadow-[0_-12px_32px_rgba(30,18,16,0.12)] transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full pointer-events-none"
      }`}
    >
      <div className="max-w-lg mx-auto flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display font-bold text-sm text-[#1E1210] truncate">
            {product.name}
          </p>
          <p className="font-body text-xs text-[#5C4B44]">
            ₹{total} · {unit === "pouch" ? "Pouch" : "Box"}
            {isSubscribe ? ` · Subscribe (-${product.subscriptionDiscountPct.value}%)` : ""}
          </p>
        </div>

        {product.stock[unit] ? (
          <button
            type="button"
            onClick={onAddToCart}
            className="snax-btn h-11 px-5 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-xs shrink-0 cursor-pointer"
          >
            Add to Cart
          </button>
        ) : (
          <a
            href="#back-in-stock"
            className="snax-btn inline-flex items-center justify-center h-11 px-5 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-xs shrink-0"
          >
            Notify Me
          </a>
        )}
      </div>
    </div>
  );
}
