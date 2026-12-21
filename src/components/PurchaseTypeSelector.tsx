"use client";

import React, { useId } from "react";
import { RefreshCw, Check } from "lucide-react";
import type { PurchaseType, SubscriptionFrequency } from "@/data/pdp-catalog";

export interface PurchaseTypeSelectorProps {
  basePrice: number;
  discountPct: number;
  purchaseType: PurchaseType;
  frequency: SubscriptionFrequency;
  onPurchaseTypeChange: (next: PurchaseType) => void;
  onFrequencyChange: (next: SubscriptionFrequency) => void;
  compact?: boolean;
  className?: string;
}

/**
 * Reusable Purchase Type Selector
 * Designed for PDP Buy Box, range cards, quick-view modal, CartDrawer, and Mix & Match.
 * Defaults to "one-time" (controlled by caller).
 */
export function PurchaseTypeSelector({
  basePrice,
  discountPct,
  purchaseType,
  frequency,
  onPurchaseTypeChange,
  onFrequencyChange,
  compact = false,
  className = "",
}: PurchaseTypeSelectorProps) {
  const groupLabelId = useId();
  const freqId = useId();

  const discountedPrice = Math.max(1, Math.round(basePrice * (1 - discountPct / 100)));
  const isSubscribe = purchaseType === "subscribe";

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          id={groupLabelId}
          className="font-body font-semibold text-xs uppercase tracking-[0.12em] text-[#5C4B44]"
        >
          Purchase Option
        </span>
        <span className="font-body text-[11px] text-[#5C4B44]">
          Skip, pause or cancel anytime
        </span>
      </div>

      <div
        role="radiogroup"
        aria-labelledby={groupLabelId}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        {/* Option 1: One-time purchase */}
        <button
          type="button"
          role="radio"
          aria-checked={!isSubscribe}
          onClick={() => onPurchaseTypeChange("one-time")}
          className={`relative rounded-2xl text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1210] ${
            compact ? "p-3.5" : "p-4"
          } ${
            !isSubscribe
              ? "bg-[#FFF0E2] ring-2 ring-[#1E1210]"
              : "bg-[#FFF8F2] hover:bg-[#FFF0E2]/70 ring-1 ring-[#1E1210]/12"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-display font-bold text-sm sm:text-base text-[#1E1210]">
                One-time purchase
              </p>
              <p className="font-body text-xs text-[#5C4B44] mt-0.5">
                Standard single order
              </p>
            </div>
            <span
              aria-hidden="true"
              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                !isSubscribe
                  ? "bg-[#1E1210] text-[#FFF8F2]"
                  : "border border-[#1E1210]/30 bg-white"
              }`}
            >
              {!isSubscribe && <Check className="w-3 h-3" strokeWidth={3} />}
            </span>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display font-extrabold text-xl text-[#1E1210]">
              ₹{basePrice}
            </span>
          </div>
        </button>

        {/* Option 2: Subscribe & Save X% */}
        <button
          type="button"
          role="radio"
          aria-checked={isSubscribe}
          onClick={() => onPurchaseTypeChange("subscribe")}
          className={`relative rounded-2xl text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1210] ${
            compact ? "p-3.5" : "p-4"
          }`}
          style={{
            background: isSubscribe
              ? "linear-gradient(135deg, #FFE4CC 0%, #FFD0A6 100%)"
              : "linear-gradient(135deg, #FFF8F2 0%, #FFEDE0 100%)",
            boxShadow: isSubscribe ? "0 0 0 2px #1E1210" : "0 0 0 1px rgba(30,18,16,0.12)",
          }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <RefreshCw className="w-3.5 h-3.5 text-[#147A3B] shrink-0" />
                <p className="font-display font-bold text-sm sm:text-base text-[#1E1210]">
                  Subscribe &amp; Save {discountPct}%
                </p>
              </div>
              <p className="font-body text-xs text-[#5C4B44] mt-0.5">
                Auto-delivered fresh batches
              </p>
            </div>
            <span
              aria-hidden="true"
              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                isSubscribe
                  ? "bg-[#1E1210] text-[#FFF8F2]"
                  : "border border-[#1E1210]/30 bg-white"
              }`}
            >
              {isSubscribe && <Check className="w-3 h-3" strokeWidth={3} />}
            </span>
          </div>

          <div className="mt-3 flex items-baseline gap-2 flex-wrap">
            <span className="font-display font-extrabold text-xl text-[#1E1210]">
              ₹{discountedPrice}
            </span>
            <span className="font-body text-xs text-[#5C4B44] line-through">
              ₹{basePrice}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#147A3B] text-[#FFF8F2] font-body font-semibold text-[10px] uppercase tracking-wide">
              Save {discountPct}%
            </span>
          </div>
        </button>
      </div>

      {/* Frequency selector — visible ONLY when Subscribe is chosen */}
      {isSubscribe && (
        <div className="rounded-2xl bg-[#FFF6EE] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <label
            htmlFor={freqId}
            className="font-body font-semibold text-xs text-[#1E1210]"
          >
            Delivery frequency
          </label>
          <select
            id={freqId}
            value={frequency}
            onChange={(e) => onFrequencyChange(e.target.value as SubscriptionFrequency)}
            className="rounded-xl bg-white px-3.5 py-2 font-body font-semibold text-xs text-[#1E1210] ring-1 ring-[#1E1210]/15 focus:outline-none focus:ring-2 focus:ring-[#1E1210] cursor-pointer"
          >
            <option value="monthly">Every month (Most popular)</option>
            <option value="biweekly">Every 2 weeks</option>
          </select>
        </div>
      )}
    </div>
  );
}
