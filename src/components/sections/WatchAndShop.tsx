"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS, ProductSku } from "@/data/products";
import { useCart } from "@/components/CartContext";

interface WatchAndShopProps {
  onOpenNutrition: (product: ProductSku) => void;
}

export function WatchAndShop({ onOpenNutrition }: WatchAndShopProps) {
  const { addItem } = useCart();
  const [units, setUnits] = useState<Record<string, "pouch" | "box">>(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, "pouch"]))
  );

  const setUnit = (id: string, unit: "pouch" | "box") => {
    setUnits((prev) => ({ ...prev, [id]: unit }));
  };

  return (
    <section
      id="watch-and-shop"
      className="w-full bg-[#F6F6F6] py-14 lg:py-20 px-4 sm:px-8 lg:px-16"
    >
      <div className="max-w-[1312px] mx-auto">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#1E1210]">
          <div>
            <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#1E1210]">
              02 / THE SNACK SHOP
            </p>
            <h2 className="font-display font-bold text-[44px] sm:text-[58px] lg:text-[70px] leading-[1.02] tracking-[-0.04em] text-[#1E1210] mt-2">
              Watch &amp; Shop.
            </h2>
          </div>
          <p className="font-body text-base text-[#1E1210] max-w-[440px] leading-relaxed">
            Three savoury jowar puffs. One sweet oat crunch. Pick a pouch to try, or stock up by the box.
          </p>
        </div>

        {/* 4-Column Fizz-Structured Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {PRODUCTS.map((sku) => {
            const unit = units[sku.id] ?? "pouch";
            const price = unit === "pouch" ? sku.pouchPrice : sku.boxPrice;

            return (
              <article
                key={sku.id}
                className="snax-card bg-white border border-[#1E1210] rounded-[18px] overflow-hidden flex flex-col"
              >
                {/* Tinted Flavour Media Zone */}
                <div
                  className="relative h-[291px] flex items-center justify-center overflow-hidden cursor-pointer"
                  style={{ backgroundColor: sku.theme.tint }}
                  onClick={() => onOpenNutrition(sku)}
                  title="Click for Nutrition & FSSAI details"
                >
                  {/* Tint-on-tint circular halo */}
                  <div className="w-[211px] h-[211px] rounded-full bg-white/40 absolute pointer-events-none" />

                  {/* Founder's Pick Tag (when applicable) */}
                  {sku.isFoundersPick && (
                    <span className="absolute top-3.5 left-3.5 z-10 px-3.5 py-1 rounded-full bg-[#82D943] border border-[#1E1210] font-body font-semibold text-[10px] text-[#1E1210]">
                      Founder&apos;s Pick
                    </span>
                  )}

                  {/* Actual Product Pouch */}
                  <div className="snax-card-pouch relative z-10 w-[156px] h-[216px] rounded-lg overflow-hidden shadow-lg">
                    <Image
                      src={sku.image}
                      alt={`Snaxwonders ${sku.name} ${sku.line}`}
                      fill
                      sizes="(max-width: 640px) 180px, 160px"
                      className="object-cover"
                    />
                  </div>

                  {/* Card Index */}
                  <span className="absolute bottom-3.5 right-4 font-body font-semibold text-xs tracking-[0.4px] text-[#1E1210]">
                    {sku.index}
                  </span>
                </div>

                {/* Separated Clean White Bottom Bar */}
                <div className="border-t border-[#1E1210] bg-white p-4 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="font-body font-semibold text-[9px] uppercase tracking-[1.05px] text-[#1E1210]">
                      {sku.line}
                    </p>
                    <h3 className="font-display font-bold text-[21px] leading-tight tracking-[-0.02em] text-[#1E1210] mt-1">
                      {sku.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    {/* Pouch / Box Toggle */}
                    <div className="inline-flex items-center p-[2px] rounded-full bg-[#F6F6F6] border border-[#1E1210]">
                      <button
                        type="button"
                        onClick={() => setUnit(sku.id, "pouch")}
                        className={`px-3 py-1 rounded-full font-body font-semibold text-[10px] transition-colors cursor-pointer ${
                          unit === "pouch"
                            ? "bg-[#1E1210] text-white"
                            : "text-[#1E1210] hover:bg-[#FFE8D6]"
                        }`}
                      >
                        Pouch
                      </button>
                      <button
                        type="button"
                        onClick={() => setUnit(sku.id, "box")}
                        className={`px-3 py-1 rounded-full font-body font-semibold text-[10px] transition-colors cursor-pointer ${
                          unit === "box"
                            ? "bg-[#1E1210] text-white"
                            : "text-[#1E1210] hover:bg-[#FFE8D6]"
                        }`}
                      >
                        Box
                      </button>
                    </div>

                    {/* Price */}
                    <span className="font-display font-bold text-[19px] text-[#1E1210]">
                      ₹{price}
                    </span>

                    {/* Fizz Square Arrow Add Button */}
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          key: `${sku.id}-${unit}`,
                          id: sku.id,
                          name: sku.name,
                          unit,
                          unitPrice: price,
                          image: sku.image,
                          subtitle:
                            unit === "box"
                              ? `Single-flavour box (${sku.pouchesPerBox} pouches)`
                              : `Single pouch (${sku.weightGrams}g)`,
                        })
                      }
                      aria-label={`Add ${sku.name} ${unit} to cart`}
                      className="snax-card-arrow w-11 h-11 rounded-[8px] bg-[#1E1210] text-white flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <ArrowUpRight className="w-5 h-5 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer Micro-Caption */}
        <div className="flex flex-wrap items-center justify-between gap-2 mt-6 text-[11px] font-body text-[#1E1210]">
          <span>Prices shown are illustrative Phase 1 placeholders.</span>
          <span className="font-semibold uppercase tracking-[1.3px]">ROASTED / NEVER FRIED</span>
        </div>
      </div>
    </section>
  );
}
