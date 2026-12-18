"use client";

import React from "react";
import { X, ShieldCheck, Flame, Wheat, Sparkles, Heart } from "lucide-react";
import { ProductSku } from "@/data/products";

interface NutritionModalProps {
  product: ProductSku | null;
  onClose: () => void;
}

const PILLAR_ICONS = [Flame, Wheat, Sparkles, Heart];

export function NutritionModal({ product, onClose }: NutritionModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1210]/55 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} Nutrition and FSSAI details`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-[28px] bg-[#FFF8F2] p-6 sm:p-7 space-y-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-body font-semibold uppercase tracking-[0.14em] text-[#C84D09]">
              What&apos;s Inside · FSSAI Transparent
            </p>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#1E1210] mt-0.5">
              {product.name}
            </h3>
            <p className="text-xs text-[#5C4B44] mt-0.5">
              {product.line} · Net Wt. {product.weightGrams}g
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-[#FFF0E2] flex items-center justify-center text-[#1E1210] hover:bg-[#1E1210] hover:text-[#FFF8F2] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Nutrition Pointers Horizontally — 1 Icon + 1 Text Each, NO Boxes */}
        <div className="grid grid-cols-4 gap-2 py-2 border-y border-[#1E1210]/10">
          {product.nutrition.pillars.slice(0, 4).map((pillar, i) => {
            const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length];
            return (
              <div key={pillar} className="flex flex-col items-center text-center gap-1.5 px-1">
                <Icon className="w-5 h-5 text-[#C84D09]" strokeWidth={1.8} />
                <span className="font-display font-bold text-[11px] sm:text-xs leading-tight text-[#1E1210]">
                  {pillar}
                </span>
              </div>
            );
          })}
        </div>

        {/* Ingredients — Separate Box #1 */}
        <div className="rounded-2xl bg-white p-4 space-y-1.5">
          <p className="font-display font-bold uppercase text-[11px] tracking-wider text-[#5C4B44]">
            Ingredients
          </p>
          <p className="font-body text-xs sm:text-sm text-[#1E1210] leading-relaxed">
            {product.nutrition.ingredients}
          </p>
        </div>

        {/* Allergens & Storage — Separate Box #2 */}
        <div className="rounded-2xl bg-[#FFF2E6] p-4 space-y-1.5">
          <p className="font-display font-bold uppercase text-[11px] tracking-wider text-[#5C4B44]">
            Allergens &amp; Storage
          </p>
          <p className="font-body text-xs sm:text-sm text-[#5C4B44] leading-relaxed">
            {product.nutrition.allergens} {product.nutrition.shelfLife}
          </p>
        </div>

        {/* Clean FSSAI Note (No Red Button) */}
        <div className="flex items-center gap-2.5 text-xs text-[#5C4B44] font-medium bg-white rounded-xl px-4 py-3">
          <ShieldCheck className="w-4 h-4 text-[#C84D09] shrink-0" />
          <span>
            100% Vegetarian · Exact FSSAI licence, nutrition per 100g &amp; Legal Metrology printed on every pack.
          </span>
        </div>
      </div>
    </div>
  );
}
