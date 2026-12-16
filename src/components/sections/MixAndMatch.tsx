"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS, FREE_SHIPPING_THRESHOLD } from "@/data/products";
import { useCart } from "@/components/CartContext";

const MAX_SLOTS = 4;

export function MixAndMatch() {
  const { addItem, showToast } = useCart();
  const [counts, setCounts] = useState<Record<string, number>>({
    "cream-onion": 1,
    "tomato-oregano": 1,
    "cheese-herbs": 1,
    "chocolate-strawberry": 1,
  });
  const [isSubscribe, setIsSubscribe] = useState(false);

  const totalBoxes = Object.values(counts).reduce((a, b) => a + b, 0);

  const adjustBox = (id: string, delta: number) => {
    setCounts((prev) => {
      const curr = prev[id] ?? 0;
      if (delta > 0 && totalBoxes >= MAX_SLOTS) {
        showToast("Tray full (4 whole boxes max)");
        return prev;
      }
      if (delta < 0 && curr <= 0) return prev;
      return { ...prev, [id]: curr + delta };
    });
  };

  const rawTotal = PRODUCTS.reduce((sum, p) => sum + (counts[p.id] ?? 0) * p.boxPrice, 0);
  const finalTotal = isSubscribe ? Math.round(rawTotal * 0.85) : rawTotal;
  const shippingPct = Math.min(100, Math.round((finalTotal / FREE_SHIPPING_THRESHOLD) * 100));
  const unlockedShipping = finalTotal >= FREE_SHIPPING_THRESHOLD;

  // Build 4 visual tray slots
  const traySlots: Array<(typeof PRODUCTS)[number] | null> = [];
  PRODUCTS.forEach((p) => {
    const qty = counts[p.id] ?? 0;
    for (let i = 0; i < qty; i++) {
      traySlots.push(p);
    }
  });
  while (traySlots.length < MAX_SLOTS) {
    traySlots.push(null);
  }

  const handleAddBundle = () => {
    if (totalBoxes === 0) {
      showToast("Pick at least 1 whole box to add");
      return;
    }
    const summary = PRODUCTS.filter((p) => (counts[p.id] ?? 0) > 0)
      .map((p) => `${counts[p.id]}× ${p.name.split(" ")[0]}`)
      .join(", ");

    addItem({
      key: `combo-${summary}-${isSubscribe ? "sub" : "once"}`,
      id: "mix-and-match-bundle",
      name: `Mix & Match (${totalBoxes} Boxes)`,
      unit: "combo",
      unitPrice: finalTotal,
      image: PRODUCTS[0].image,
      isSubscription: isSubscribe,
      subtitle: summary,
    });
  };

  return (
    <section
      id="mix-and-match"
      className="w-full py-14 lg:py-20 px-4 sm:px-8 lg:px-16 text-[#FFF6EE]"
      style={{
        background: "radial-gradient(60% 60% at 50% 35%, #E82C38 0%, #D91E2A 55%, #A6101B 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto">
        {/* Header */}
        <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#FFF6EE]">
          04 / MIX &amp; MATCH
        </p>
        <h2 className="font-display font-bold text-[44px] sm:text-[60px] lg:text-[72px] leading-[1.02] tracking-[-0.04em] text-[#FFF6EE] mt-2">
          Build your crunch box.
        </h2>
        <p className="font-body text-base text-[#FFF6EE]/90 mt-2">
          Four whole boxes, your choice of flavours.
        </p>

        <div className="w-full h-[1px] bg-[#FFF6EE]/85 my-7" />

        {/* 2-Column Configurator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Whole-Box Controls Card (#FFF6EE) */}
          <div className="lg:col-span-5 rounded-[22px] bg-[#FFF6EE] text-[#1E1210] border border-[#1E1210] p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#1E1210]/25">
                <span className="font-body font-semibold text-xs uppercase tracking-[1.35px]">
                  CHOOSE WHOLE BOXES
                </span>
                <span className="font-display font-bold text-[13px]">₹129 / BOX</span>
              </div>

              <div className="divide-y divide-[#1E1210]/20">
                {PRODUCTS.map((sku) => {
                  const qty = counts[sku.id] ?? 0;
                  return (
                    <div key={sku.id} className="flex items-center justify-between py-3.5 gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-3 h-3 rounded-full border border-[#1E1210] shrink-0"
                          style={{ backgroundColor: sku.theme.tint }}
                        />
                        <span className="font-display font-bold text-base truncate">
                          {sku.name}
                        </span>
                      </div>

                      <div className="inline-flex items-center h-9 rounded-full border border-[#1E1210] bg-white overflow-hidden shrink-0">
                        <button
                          type="button"
                          onClick={() => adjustBox(sku.id, -1)}
                          aria-label={`Remove one box of ${sku.name}`}
                          className="w-9 h-full font-display font-bold text-lg hover:bg-[#FFE8D6] cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-9 text-center font-display font-bold text-sm border-x border-[#1E1210]/20">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustBox(sku.id, 1)}
                          aria-label={`Add one box of ${sku.name}`}
                          className="w-9 h-full font-display font-bold text-lg hover:bg-[#FFE8D6] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Subscribe & Save 15% Toggle */}
            <div className="pt-4 border-t border-[#1E1210] flex items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-lg leading-tight">Subscribe &amp; Save 15%</p>
                <p className="font-body text-xs text-[#5C4B44] mt-0.5">
                  Optional recurring monthly delivery
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={isSubscribe}
                onClick={() => setIsSubscribe((v) => !v)}
                className={`w-[52px] h-7 rounded-full border border-[#1E1210] p-0.5 transition-colors cursor-pointer shrink-0 ${
                  isSubscribe ? "bg-[#82D943]" : "bg-[#FFE8D6]"
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-[#1E1210] transition-transform duration-200 ${
                    isSubscribe ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Free-Shipping Progress */}
            <div className="pt-4 border-t border-[#1E1210]/25 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-body font-semibold uppercase tracking-[1.35px]">
                  FREE-SHIPPING PROGRESS
                </span>
                <span className="font-display font-bold">
                  ₹{finalTotal} / ₹{FREE_SHIPPING_THRESHOLD}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#FFE8D6] border border-[#1E1210] overflow-hidden">
                <div
                  className="h-full bg-[#82D943] transition-all duration-300"
                  style={{ width: `${shippingPct}%` }}
                />
              </div>
              <p className="font-body text-[13px] text-[#1E1210]">
                {unlockedShipping
                  ? "Free shipping unlocked."
                  : `Add ₹${FREE_SHIPPING_THRESHOLD - finalTotal} more to unlock free shipping.`}
              </p>
            </div>
          </div>

          {/* Right: 4-Slot Visual Crate Tray (#1E1210) */}
          <div className="lg:col-span-7 rounded-[22px] bg-[#1E1210] border border-[#1E1210] p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between">
              <span className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#FFF6EE]">
                YOUR BOX TRAY
              </span>
              <span className="px-4 py-1.5 rounded-full bg-[#82D943] text-[#1E1210] font-body font-semibold text-[10px] uppercase tracking-wider">
                {totalBoxes} / {MAX_SLOTS} FILLED
              </span>
            </div>

            {/* 4 Single-Flavour Box Slots */}
            <div className="rounded-[15px] bg-[#49312A] border border-[#896457] p-3 grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
              {traySlots.map((slot, idx) =>
                slot ? (
                  <div
                    key={`slot-${idx}-${slot.id}`}
                    className="rounded-[11px] border border-[#1E1210] p-2.5 flex items-center gap-3.5 min-h-[148px]"
                    style={{ backgroundColor: slot.theme.tint }}
                  >
                    <div className="relative w-[92px] h-[126px] rounded-lg bg-[#FFF6EE]/70 border border-[#1E1210] overflow-hidden shrink-0">
                      <Image
                        src={slot.image}
                        alt={slot.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col justify-between h-full py-1 text-[#1E1210]">
                      <div>
                        <p className="font-body font-semibold text-[11px] uppercase tracking-[1.35px]">
                          SLOT 0{idx + 1}
                        </p>
                        <h3 className="font-display font-bold text-xl leading-[1.08] tracking-[-0.02em] mt-1">
                          {slot.name}
                        </h3>
                      </div>
                      <span className="inline-flex w-fit px-3.5 py-1 rounded-full bg-[#FFF6EE] border border-[#1E1210] font-body font-semibold text-[9px] uppercase">
                        1 BOX
                      </span>
                    </div>
                  </div>
                ) : (
                  <div
                    key={`empty-${idx}`}
                    className="rounded-[11px] border border-dashed border-[#FFF6EE]/30 bg-black/20 flex flex-col items-center justify-center min-h-[148px] text-[#FFF6EE]/50 text-xs font-body uppercase tracking-wider"
                  >
                    Slot 0{idx + 1} · Empty
                  </div>
                )
              )}
            </div>

            {/* Bottom Summary + Add Combo CTA */}
            <div className="pt-4 border-t border-[#805C50] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-body font-semibold text-[11px] uppercase tracking-[1.35px] text-[#FFF6EE]/80">
                  BOX TOTAL {isSubscribe ? "(15% OFF)" : ""}
                </p>
                <p className="font-display font-bold text-[34px] leading-tight tracking-[-0.03em] text-[#FFF6EE]">
                  ₹{finalTotal}
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddBundle}
                className="inline-flex items-center justify-center gap-2.5 h-[53px] px-8 rounded-full bg-[#82D943] text-[#1E1210] font-body font-semibold text-sm hover:bg-[#FFF6EE] transition-colors cursor-pointer"
              >
                <span>Add Combo to Cart</span>
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <p className="font-body text-[11px] text-[#FFF6EE]/85 mt-5">
          Illustrative pricing. One flavour per box—never mixed inside a single box.
        </p>
      </div>
    </section>
  );
}
