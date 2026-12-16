"use client";

import React from "react";
import { X, ShieldCheck } from "lucide-react";
import { ProductSku } from "@/data/products";
import { useCart } from "./CartContext";

interface NutritionModalProps {
  product: ProductSku | null;
  onClose: () => void;
}

export function NutritionModal({ product, onClose }: NutritionModalProps) {
  const { addItem } = useCart();

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1210]/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} Nutrition and FSSAI details`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-[24px] bg-[#FFF6EE] border border-[#1E1210] p-6 sm:p-7 space-y-5 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-body font-semibold uppercase tracking-[0.14em] text-[#147A3B]">
              What&apos;s Inside · FSSAI Transparent
            </p>
            <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#1E1210] mt-0.5">
              {product.name}
            </h3>
            <p className="text-xs text-[#5C4B44] mt-0.5">
              {product.line} · Net Wt. {product.weightGrams}g (Illustrative)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full border border-[#1E1210] bg-white flex items-center justify-center hover:bg-[#1E1210] hover:text-[#FFF6EE] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Pack Pillars */}
        <div className="grid grid-cols-2 gap-2.5">
          {product.nutrition.pillars.map((pillar) => (
            <div
              key={pillar}
              className="rounded-xl bg-white border border-[#1E1210]/20 px-3.5 py-2.5 flex items-center gap-2"
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0 border border-[#1E1210]"
                style={{ backgroundColor: product.theme.bg }}
              />
              <span className="font-display font-bold text-sm text-[#1E1210]">{pillar}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3 text-xs sm:text-sm text-[#1E1210] bg-white rounded-2xl border border-[#1E1210]/20 p-4">
          <div>
            <p className="font-display font-bold uppercase text-[11px] tracking-wider text-[#5C4B44]">
              Ingredients
            </p>
            <p className="mt-1 leading-relaxed">{product.nutrition.ingredients}</p>
          </div>
          <div className="pt-2 border-t border-[#1E1210]/10">
            <p className="font-display font-bold uppercase text-[11px] tracking-wider text-[#5C4B44]">
              Allergens &amp; Storage
            </p>
            <p className="mt-1 text-[#5C4B44]">
              {product.nutrition.allergens} {product.nutrition.shelfLife}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-xs text-[#147A3B] font-medium bg-[#DCF7C8] border border-[#1E1210] rounded-xl px-3.5 py-2.5">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>
            100% Vegetarian · Exact FSSAI licence, nutrition per 100g &amp; Legal Metrology synced from pack sheets.
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            addItem({
              key: `${product.id}-pouch`,
              id: product.id,
              name: product.name,
              unit: "pouch",
              unitPrice: product.pouchPrice,
              image: product.image,
            });
            onClose();
          }}
          className="w-full py-3.5 rounded-full bg-[#1E1210] text-[#FFF6EE] font-body font-semibold text-sm hover:bg-[#D91E2A] transition-colors cursor-pointer"
        >
          Add Pouch (₹{product.pouchPrice}) to Cart ↗
        </button>
      </div>
    </div>
  );
}
