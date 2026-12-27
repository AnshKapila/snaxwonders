"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD } from "@/data/products";
import { useCart } from "@/components/CartContext";
import { useProducts } from "@/components/CatalogContext";

const MAX_SLOTS = 4;

export function MixAndMatch({ showFullPageLink = true }: { showFullPageLink?: boolean }) {
  const { addItems, showToast } = useCart();
  const products = useProducts();
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      products.map((p) => [p.id, !p.stock.box ? 0 : p.id === "cream-onion" ? 2 : 1])
    )
  );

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

  const finalTotal = products.reduce((sum, p) => sum + (counts[p.id] ?? 0) * p.boxPrice, 0);
  const samePrice = products.every((p) => p.boxPrice === products[0].boxPrice);
  const shippingPct = Math.min(100, Math.round((finalTotal / FREE_SHIPPING_THRESHOLD) * 100));
  const unlockedShipping = finalTotal >= FREE_SHIPPING_THRESHOLD;

  const traySlots: Array<(typeof products)[number] | null> = [];
  products.forEach((p) => {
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
    void addItems(
      products
        .filter((p) => (counts[p.id] ?? 0) > 0)
        .map((p) => ({ id: p.id, unit: "box" as const, quantity: counts[p.id] })),
      `${totalBoxes} ${totalBoxes === 1 ? "box" : "boxes"}`
    );
  };

  return (
    <section
      id="mix-and-match"
      className="w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16 text-[#FFF6EE]"
      style={{
        background: "radial-gradient(60% 60% at 50% 35%, #E82C38 0%, #D91E2A 55%, #A6101B 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-[44px] sm:text-[60px] lg:text-[72px] leading-[1.0] tracking-[-0.04em] text-[#FFF6EE]">
              Build your crunch box.
            </h2>
            <p className="font-body text-base text-[#FFF6EE]/90 mt-2">
              Choose up to four whole single-flavour boxes—each box stays sealed in one flavour for maximum crunch.
            </p>
          </div>
          {showFullPageLink && (
            <Link
              href="/mix-and-match"
              className="font-body font-semibold text-sm text-[#FFF6EE] underline underline-offset-4 hover:text-[#82D943] shrink-0"
            >
              Open full Mix &amp; Match builder →
            </Link>
          )}
        </div>

        <div className="w-full h-[1px] bg-white/25 my-8" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Frosted Whole-Box Controls Card (Borderless v3.0) */}
          <div className="lg:col-span-5 rounded-[30px] bg-white/95 backdrop-blur-xl text-[#1E1210] border border-white shadow-[0_28px_60px_-20px_rgba(80,10,16,0.45)] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between pb-3.5 border-b border-[#1E1210]/10">
                <span className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#5C4B44]">
                  CHOOSE WHOLE BOXES
                </span>
                <span className="font-display font-extrabold text-[14px]">{samePrice ? `₹${products[0].boxPrice} / 10-PACK BOX` : "10-PACK BOX"}</span>
              </div>

              <div className="divide-y divide-[#1E1210]/10">
                {products.map((sku) => {
                  const qty = counts[sku.id] ?? 0;
                  return (
                    <div key={sku.id} className="flex items-center justify-between py-4 gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0 shadow-sm"
                          style={{ background: sku.theme.cardGradient }}
                        />
                        <span className="font-display font-bold text-base truncate">
                          {sku.name}
                          {!sku.stock.box && " · Sold out"}
                        </span>
                      </div>

                      <div className="inline-flex items-center h-9 rounded-full bg-[#FFF4EA] shadow-inner overflow-hidden shrink-0">
                        <button
                          type="button"
                          onClick={() => adjustBox(sku.id, -1)}
                          aria-label={`Remove one box of ${sku.name}`}
                          className="w-9 h-full font-display font-bold text-lg hover:bg-white active:scale-90 transition-all cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-9 text-center font-display font-extrabold text-sm">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustBox(sku.id, 1)}
                          disabled={!sku.stock.box}
                          aria-label={`Add one box of ${sku.name}`}
                          className="w-9 h-full font-display font-bold text-lg hover:bg-white active:scale-90 transition-all cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Liquid Shimmer Free-Shipping Progress */}
            <div className="pt-4 border-t border-[#1E1210]/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-body font-semibold uppercase tracking-[1.35px] text-[#5C4B44]">
                  FREE-SHIPPING PROGRESS
                </span>
                <span className="font-display font-extrabold">
                  ₹{finalTotal} / ₹{FREE_SHIPPING_THRESHOLD}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-[#FFE8D6] shadow-inner overflow-hidden">
                <div
                  className="snax-shimmer-bar h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${shippingPct}%`,
                    background: "linear-gradient(90deg, #6EC732 0%, #9CF05B 100%)",
                  }}
                />
              </div>
              <p className="font-body text-[13px] text-[#5C4B44]">
                {unlockedShipping
                  ? "Free shipping unlocked."
                  : `Add ₹${FREE_SHIPPING_THRESHOLD - finalTotal} more to unlock free shipping.`}
              </p>
            </div>
          </div>

          {/* Right: Glossy 4-Slot Collector's Tray */}
          <div
            className="lg:col-span-7 rounded-[30px] border border-white/15 p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-[0_32px_70px_-20px_rgba(30,10,10,0.6)]"
            style={{
              background:
                "radial-gradient(circle at 80% 10%, rgba(130, 217, 67, 0.14) 0%, transparent 45%), linear-gradient(155deg, #271613 0%, #140A08 100%)",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#FFF8F2]/85">
                YOUR BOX TRAY
              </span>
              <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#9CF05B] to-[#6EC732] text-[#1E1210] font-body font-semibold text-[10px] uppercase tracking-wider shadow-[0_0_16px_rgba(130,217,67,0.45)]">
                {totalBoxes} / {MAX_SLOTS} FILLED
              </span>
            </div>

            <div className="rounded-[22px] bg-white/[0.06] border border-white/10 p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
              {traySlots.map((slot, idx) =>
                slot ? (
                  <div
                    key={`slot-${idx}-${slot.id}`}
                    className="snax-tab-active rounded-[18px] p-3 flex items-center gap-3.5 min-h-[148px] shadow-lg border border-white/40"
                    style={{ background: slot.theme.cardGradient }}
                  >
                    <div className="relative w-[88px] h-[122px] shrink-0">
                      <Image
                        src={slot.image}
                        alt={slot.name}
                        fill
                        sizes="96px"
                        className="object-contain p-1 drop-shadow-[0_10px_14px_rgba(30,18,16,0.28)]"
                      />
                    </div>
                    <div
                      className="flex flex-col justify-between h-full py-1"
                      style={{ color: slot.theme.ink }}
                    >
                      <div>
                        <p className="font-body font-semibold text-[10px] uppercase tracking-[1.35px] opacity-85">
                          SLOT 0{idx + 1}
                        </p>
                        <h3 className="font-display font-extrabold text-xl leading-[1.08] tracking-[-0.02em] mt-1">
                          {slot.name}
                        </h3>
                      </div>
                      <span className="inline-flex w-fit px-3 py-1 rounded-full bg-white/85 backdrop-blur-sm text-[#1E1210] font-body font-semibold text-[9px] uppercase shadow-sm">
                        1 BOX
                      </span>
                    </div>
                  </div>
                ) : (
                  <div
                    key={`empty-${idx}`}
                    className="rounded-[18px] border border-dashed border-white/25 bg-black/20 flex flex-col items-center justify-center min-h-[148px] text-[#FFF8F2]/50 text-xs font-body uppercase tracking-wider"
                  >
                    Slot 0{idx + 1} · Empty
                  </div>
                )
              )}
            </div>

            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-body font-semibold text-[11px] uppercase tracking-[1.35px] text-[#FFF8F2]/75">
                  BOX TOTAL
                </p>
                <p className="font-display font-extrabold text-[36px] leading-tight tracking-[-0.03em] text-[#FFF8F2]">
                  ₹{finalTotal}
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddBundle}
                className="snax-btn inline-flex items-center justify-center gap-2.5 h-[54px] px-8 rounded-full bg-[#FFB86C] text-[#1E1210] font-body font-semibold text-sm hover:bg-white cursor-pointer"
              >
                <span>Add Combo to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
