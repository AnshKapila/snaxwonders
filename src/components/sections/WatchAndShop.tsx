"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
      className="w-full bg-[#F6F6F6] py-16 lg:py-24 px-4 sm:px-8 lg:px-16"
    >
      <div className="max-w-[1312px] mx-auto">
        {/* Header Row (No section number) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#1E1210]">
          <div>
            <h2 className="font-display font-bold text-[44px] sm:text-[58px] lg:text-[70px] leading-[1.02] tracking-[-0.04em] text-[#1E1210]">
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
                <Link
                  href={`/product/${sku.slug}`}
                  className="relative h-[291px] flex items-center justify-center overflow-hidden"
                  style={{ backgroundColor: sku.theme.tint }}
                >
                  <div className="w-[211px] h-[211px] rounded-full bg-white/40 absolute pointer-events-none" />

                  {sku.isFoundersPick && (
                    <span className="absolute top-3.5 left-3.5 z-10 px-3.5 py-1 rounded-full bg-[#82D943] border border-[#1E1210] font-body font-semibold text-[10px] text-[#1E1210]">
                      Founder&apos;s Pick
                    </span>
                  )}

                  <div className="snax-card-pouch relative z-10 w-[156px] h-[216px] rounded-lg overflow-hidden shadow-lg">
                    <Image
                      src={sku.image}
                      alt={`Snaxwonders ${sku.name} ${sku.line}`}
                      fill
                      sizes="(max-width: 640px) 180px, 160px"
                      className="object-cover"
                    />
                  </div>
                </Link>

                {/* Separated Clean White Bottom Bar */}
                <div className="border-t border-[#1E1210] bg-white p-4 flex-1 flex flex-col justify-between gap-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-body font-semibold text-[9px] uppercase tracking-[1.05px] text-[#5C4B44]">
                        {sku.line}
                      </p>
                      <Link
                        href={`/product/${sku.slug}`}
                        className="font-display font-bold text-[21px] leading-tight tracking-[-0.02em] text-[#1E1210] hover:text-[#D91E2A] transition-colors mt-1 block"
                      >
                        {sku.name}
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenNutrition(sku)}
                      className="text-[11px] font-body font-semibold text-[#5C4B44] underline underline-offset-2 hover:text-[#1E1210] cursor-pointer shrink-0 pt-1"
                    >
                      Nutrition
                    </button>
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

        {/* Clean Primary CTA to Full Shop Page (Replaces placeholder micro-captions) */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#1E1210]/15">
          <p className="font-body text-sm text-[#5C4B44]">
            Want to filter by Jowar, Oats, or pick the Complete 4-Flavour Tasting Box?
          </p>
          <Link
            href="/shop"
            className="snax-btn inline-flex items-center justify-center gap-2.5 h-[54px] px-8 rounded-full bg-[#1E1210] text-[#FFF6EE] font-body font-semibold text-sm hover:bg-[#D91E2A] shrink-0"
          >
            <span>Explore Full Shop</span>
            <span aria-hidden="true" className="snax-btn-icon inline-block">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
