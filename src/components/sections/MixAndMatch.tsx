"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FREE_SHIPPING_THRESHOLD } from "@/data/products";
import { useCart } from "@/components/CartContext";
import { useProducts } from "@/components/CatalogContext";

export function MixAndMatch({ showFullPageLink = true }: { showFullPageLink?: boolean }) {
  const { addItems, showToast } = useCart();
  const products = useProducts();
  const [unitMode, setUnitMode] = useState<"pouch" | "box">("pouch");
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(products.map((p) => [p.id, p.stock.pouch ? 1 : 0]))
  );

  const isInStock = (p: (typeof products)[number]) =>
    unitMode === "pouch" ? p.stock.pouch : p.stock.box;

  const getUnitPrice = (p: (typeof products)[number]) =>
    unitMode === "pouch" ? p.pouchPrice : p.boxPrice;

  const handleModeChange = (next: "pouch" | "box") => {
    setUnitMode(next);
    setCounts((prev) =>
      Object.fromEntries(
        products.map((p) => {
          const inStock = next === "pouch" ? p.stock.pouch : p.stock.box;
          return [p.id, inStock ? prev[p.id] ?? 0 : 0];
        })
      )
    );
  };

  const adjustQty = (id: string, delta: number) => {
    const sku = products.find((p) => p.id === id);
    if (!sku) return;
    if (delta > 0 && !isInStock(sku)) return;
    setCounts((prev) => {
      const curr = prev[id] ?? 0;
      return { ...prev, [id]: Math.max(0, curr + delta) };
    });
  };

  const selectedItems = products.filter((p) => (counts[p.id] ?? 0) > 0 && isInStock(p));
  const totalUnits = selectedItems.reduce((sum, p) => sum + (counts[p.id] ?? 0), 0);
  const finalTotal = selectedItems.reduce(
    (sum, p) => sum + (counts[p.id] ?? 0) * getUnitPrice(p),
    0
  );
  const shippingPct = Math.min(100, Math.round((finalTotal / FREE_SHIPPING_THRESHOLD) * 100));
  const unlockedShipping = finalTotal >= FREE_SHIPPING_THRESHOLD;

  const handleAddBundle = () => {
    if (totalUnits === 0) {
      showToast("Pick at least 1 flavour to add");
      return;
    }
    const label =
      unitMode === "pouch"
        ? `${totalUnits} ${totalUnits === 1 ? "packet" : "packets"}`
        : `${totalUnits} ${totalUnits === 1 ? "box" : "boxes"}`;

    void addItems(
      selectedItems.map((p) => ({
        id: p.id,
        unit: unitMode,
        quantity: counts[p.id] ?? 0,
      })),
      label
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
              Mix any number of flavours—choose individual 20 g packets or whole 10-pack boxes with no cap.
            </p>
          </div>
          {showFullPageLink && (
            <Link
              href="/mix-and-match"
              className="font-body font-semibold text-sm text-[#FFF6EE] underline underline-offset-4 hover:text-[#FFE8D6] shrink-0"
            >
              Open full Mix &amp; Match builder →
            </Link>
          )}
        </div>

        <div className="w-full h-[1px] bg-white/25 my-8" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Flexible Live-Catalog Controls Card */}
          <div className="lg:col-span-5 rounded-[30px] bg-white/95 backdrop-blur-xl text-[#1E1210] shadow-[0_28px_60px_-20px_rgba(80,10,16,0.45)] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              {/* Packet / Box Mode Toggle */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#1E1210]/10">
                <div className="inline-flex rounded-full bg-[#FFF4EA] p-1">
                  <button
                    type="button"
                    onClick={() => handleModeChange("pouch")}
                    className={`px-3.5 py-1.5 rounded-full font-body font-semibold text-[11px] transition-colors cursor-pointer ${
                      unitMode === "pouch"
                        ? "bg-[#1E1210] text-[#FFF8F2]"
                        : "text-[#5C4B44] hover:text-[#1E1210]"
                    }`}
                  >
                    Packets
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeChange("box")}
                    className={`px-3.5 py-1.5 rounded-full font-body font-semibold text-[11px] transition-colors cursor-pointer ${
                      unitMode === "box"
                        ? "bg-[#1E1210] text-[#FFF8F2]"
                        : "text-[#5C4B44] hover:text-[#1E1210]"
                    }`}
                  >
                    Boxes
                  </button>
                </div>
                <span className="font-display font-extrabold text-xs text-[#5C4B44]">
                  No limit
                </span>
              </div>

              <div className="divide-y divide-[#1E1210]/10">
                {products.map((sku) => {
                  const inStock = isInStock(sku);
                  const qty = inStock ? counts[sku.id] ?? 0 : 0;
                  return (
                    <div key={sku.id} className="flex items-center justify-between py-4 gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0"
                          style={{ background: sku.theme.cardGradient }}
                        />
                        <div className="min-w-0">
                          <span className="block font-display font-bold text-base truncate">
                            {sku.name}
                            {!inStock && " · Sold out"}
                          </span>
                          <span className="block font-body text-[11px] text-[#5C4B44]">
                            ₹{getUnitPrice(sku)} / {unitMode === "pouch" ? "20 g pack" : "10-pack box"}
                          </span>
                        </div>
                      </div>

                      <div className="inline-flex items-center h-9 rounded-full bg-[#FFF4EA] overflow-hidden shrink-0">
                        <button
                          type="button"
                          onClick={() => adjustQty(sku.id, -1)}
                          aria-label={`Remove one ${sku.name}`}
                          className="w-9 h-full font-display font-bold text-lg hover:bg-white active:scale-90 transition-all cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-9 text-center font-display font-extrabold text-sm">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustQty(sku.id, 1)}
                          disabled={!inStock}
                          aria-label={`Add one ${sku.name}`}
                          className="w-9 h-full font-display font-bold text-lg hover:bg-white active:scale-90 disabled:opacity-40 transition-all cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Free-Shipping Progress */}
            <div className="pt-4 border-t border-[#1E1210]/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-body font-semibold uppercase tracking-[1.35px] text-[#5C4B44]">
                  FREE-SHIPPING PROGRESS
                </span>
                <span className="font-display font-extrabold">
                  ₹{finalTotal} / ₹{FREE_SHIPPING_THRESHOLD}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-[#FFE8D6] overflow-hidden">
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

          {/* Right: Dynamic Selection Summary (Zero Empty Placeholder Slots) */}
          <div
            className="lg:col-span-7 rounded-[30px] p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-[0_32px_70px_-20px_rgba(30,10,10,0.6)]"
            style={{
              background:
                "radial-gradient(circle at 80% 10%, rgba(255, 184, 108, 0.12) 0%, transparent 45%), linear-gradient(155deg, #271613 0%, #140A08 100%)",
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#FFF8F2]/85">
                YOUR SELECTION
              </span>
              <span className="px-4 py-1.5 rounded-full bg-[#FFB86C] text-[#1E1210] font-body font-semibold text-[10px] uppercase tracking-wider">
                {totalUnits} {unitMode === "pouch" ? "PACKET" : "BOX"}
                {totalUnits === 1 ? "" : unitMode === "pouch" ? "S" : "ES"} SELECTED
              </span>
            </div>

            <div className="rounded-[22px] bg-white/[0.06] p-4 flex-1 flex flex-col justify-center">
              {selectedItems.length === 0 ? (
                <div className="text-center py-12 space-y-2">
                  <p className="font-display font-bold text-xl text-[#FFF8F2]">
                    Pick your flavours to start.
                  </p>
                  <p className="font-body text-xs text-[#FFF8F2]/65">
                    Use the + buttons on the left to build any combination you like.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {selectedItems.map((item) => {
                    const qty = counts[item.id] ?? 0;
                    const linePrice = qty * getUnitPrice(item);
                    return (
                      <div
                        key={item.id}
                        className="rounded-[20px] p-4 flex flex-col items-center text-center gap-3"
                        style={{ background: item.theme.cardGradient }}
                      >
                        <div className="relative w-24 h-32 shrink-0">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="100px"
                            className="object-contain drop-shadow-[0_12px_16px_rgba(30,18,16,0.28)]"
                          />
                        </div>
                        <div style={{ color: item.theme.ink }} className="space-y-1">
                          <h3 className="font-display font-extrabold text-base leading-tight">
                            {item.name}
                          </h3>
                          <p className="font-body font-semibold text-xs opacity-90">
                            {qty}× · ₹{linePrice}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-body font-semibold text-[11px] uppercase tracking-[1.35px] text-[#FFF8F2]/75">
                  BUNDLE TOTAL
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
                <span>Add Selection to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
