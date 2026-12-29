"use client";

import React from "react";
import { Plus, Minus, Truck, ShieldCheck, RotateCcw, MessageCircle } from "lucide-react";
import type { LivePdpProduct } from "@/lib/woo/overlay";
import { SUBSCRIPTIONS_ENABLED } from "@/data/features";
import { FREE_SHIPPING_THRESHOLD } from "@/data/products";
import type {
  PurchaseType,
  SubscriptionFrequency,
} from "@/data/pdp-catalog";
import { formatConfirmable, getWhatsAppUrl } from "@/data/pdp-catalog";
import { PurchaseTypeSelector } from "@/components/PurchaseTypeSelector";
import { trackEvent } from "@/lib/analytics";

export interface ProductBuyBoxProps {
  product: LivePdpProduct;
  unit: "pouch" | "box";
  purchaseType: PurchaseType;
  frequency: SubscriptionFrequency;
  qty: number;
  onUnitChange: (unit: "pouch" | "box") => void;
  onPurchaseTypeChange: (pt: PurchaseType) => void;
  onFrequencyChange: (freq: SubscriptionFrequency) => void;
  onQtyChange: (qty: number) => void;
  onAddToCart: () => void;
  buyBoxRef: React.RefObject<HTMLDivElement | null>;
}

export function ProductBuyBox({
  product,
  unit,
  purchaseType,
  frequency,
  qty,
  onUnitChange,
  onPurchaseTypeChange,
  onFrequencyChange,
  onQtyChange,
  onAddToCart,
  buyBoxRef,
}: ProductBuyBoxProps) {
  const basePrice = unit === "pouch" ? product.pouchPrice.value : product.boxPrice.value;
  const discountPct = product.subscriptionDiscountPct.value;
  const isSubscribe = purchaseType === "subscribe";
  const finalUnitPrice = isSubscribe
    ? Math.max(1, Math.round(basePrice * (1 - discountPct / 100)))
    : basePrice;
  const lineTotal = finalUnitPrice * qty;

  const whatsappHref = getWhatsAppUrl(
    `Hi Snaxwonders! I have a question about ${product.name} (${product.lineLabel}).`
  );

  return (
    <div
      ref={buyBoxRef}
      className="rounded-[30px] bg-white/95 shadow-[0_24px_56px_-18px_rgba(90,48,29,0.14)] p-6 sm:p-8 space-y-6"
    >
      {/* Pouch / Box Toggle */}
      <div className="space-y-2.5">
        <p className="font-body font-semibold text-xs uppercase tracking-[0.12em] text-[#5C4B44]">
          Select Pack Format
        </p>
        <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Pack format">
          <button
            type="button"
            role="radio"
            aria-checked={unit === "pouch"}
            onClick={() => onUnitChange("pouch")}
            className={`p-3.5 sm:p-4 rounded-2xl text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E1210] ${
              unit === "pouch"
                ? "bg-[#FFEBD9] ring-2 ring-[#1E1210]"
                : "bg-[#FFF8F2] hover:bg-[#FFF0E2] ring-1 ring-[#1E1210]/12"
            }`}
          >
            <div className="font-display font-bold text-base text-[#1E1210]">
              {product.line === "combo" ? "3-Pack Tasting Set" : "Select Your Pouch"}
            </div>
            <div className="font-body text-xs text-[#5C4B44] mt-0.5">
              ₹{formatConfirmable(product.pouchPrice)} · {formatConfirmable(product.netQuantity)}
            </div>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={unit === "box"}
            onClick={() => onUnitChange("box")}
            className={`p-3.5 sm:p-4 rounded-2xl text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E1210] ${
              unit === "box"
                ? "bg-[#FFEBD9] ring-2 ring-[#1E1210]"
                : "bg-[#FFF8F2] hover:bg-[#FFF0E2] ring-1 ring-[#1E1210]/12"
            }`}
          >
            <div className="font-display font-bold text-base text-[#1E1210]">
              {product.line === "combo" ? "3-Box Family Bundle" : "Whole Box"}
            </div>
            <div className="font-body text-xs text-[#5C4B44] mt-0.5">
              ₹{formatConfirmable(product.boxPrice)} · {formatConfirmable(product.boxSizeN)}{" "}
              {product.line === "combo" ? "boxes" : "pouches (1 flavour)"}
            </div>
          </button>
        </div>
      </div>

      {/* Price Header (Placed Below Select Pack Format) */}
      <div className="flex flex-wrap items-baseline gap-3">
        <span className="font-display font-extrabold text-4xl text-[#1E1210]">
          ₹{finalUnitPrice}
        </span>
        {isSubscribe && (
          <>
            <span className="font-body text-base text-[#5C4B44] line-through">
              ₹{basePrice}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#147A3B] text-[#FFF8F2] font-body font-semibold text-xs">
              Save {discountPct}%
            </span>
          </>
        )}
        <span className="font-body text-xs text-[#5C4B44]">
          {unit === "pouch"
            ? `${formatConfirmable(product.netQuantity)} pack`
            : `Single-flavour box (${formatConfirmable(product.boxSizeN)} × ${formatConfirmable(
                product.netQuantity
              )})`}
        </span>
      </div>

      {/* Reusable Purchase Type Selector (Defaults to One-time purchase) */}
      {SUBSCRIPTIONS_ENABLED && (
        <PurchaseTypeSelector
          basePrice={basePrice}
          discountPct={discountPct}
          purchaseType={purchaseType}
          frequency={frequency}
          onPurchaseTypeChange={onPurchaseTypeChange}
          onFrequencyChange={onFrequencyChange}
        />
      )}

      {/* Quantity Stepper + Full-Width Add to Cart (or Out-of-Stock Notice) */}
      {product.stock[unit] ? (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="inline-flex items-center justify-between h-[54px] rounded-full bg-[#FFF4EA] px-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onQtyChange(Math.max(1, qty - 1))}
              aria-label="Decrease quantity"
              className="w-9 h-9 rounded-full hover:bg-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center font-display font-extrabold text-base" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => onQtyChange(qty + 1)}
              aria-label="Increase quantity"
              className="w-9 h-9 rounded-full hover:bg-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onAddToCart}
            className="snax-btn flex-1 h-[54px] rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1210]"
          >
            {isSubscribe
              ? `Subscribe & Add — ₹${lineTotal}`
              : `Add to Cart — ₹${lineTotal}`}
          </button>
        </div>
      ) : (
        <div className="rounded-2xl bg-[#FFF4EA] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="font-display font-bold text-base text-[#1E1210]">
              Currently out of stock
            </p>
            <p className="font-body text-xs text-[#5C4B44]">
              Leave your email below and we&apos;ll notify you the moment this flavour launches.
            </p>
          </div>
          <a
            href="#back-in-stock"
            className="snax-btn inline-flex items-center justify-center h-11 px-5 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-xs shrink-0"
          >
            Notify Me
          </a>
        </div>
      )}

      {/* Reassurance Line + WhatsApp Link */}
      <div className="pt-3 border-t border-[#1E1210]/10 space-y-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-body text-[#5C4B44]">
          <span className="inline-flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-[#C84D09]" />
            Free delivery above ₹{FREE_SHIPPING_THRESHOLD}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C84D09]" />
            Cash on delivery available
          </span>
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="w-3.5 h-3.5 text-[#C84D09]" />
            Easy returns on damaged packs
          </span>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("whatsapp_click", {
              item_id: product.id,
              item_name: product.name,
              source: "pdp_buy_box",
            })
          }
          className="inline-flex items-center gap-2 font-body font-semibold text-xs text-[#147A3B] hover:underline underline-offset-4"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Questions about this pack? Chat on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
