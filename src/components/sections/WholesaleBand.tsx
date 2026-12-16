"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useCart } from "@/components/CartContext";

export function WholesaleBand() {
  const { showToast } = useCart();

  return (
    <section id="wholesale" className="w-full bg-[#82D943] border-y border-[#1E1210] py-10 lg:py-12 px-4 sm:px-8 lg:px-16">
      <div className="max-w-[1312px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#1E1210]">
            06 / WHOLESALE &amp; B2B
          </p>
          <h2 className="font-display font-bold text-[38px] sm:text-[48px] lg:text-[54px] leading-[1.06] tracking-[-0.035em] text-[#1E1210] mt-1">
            Good crunch travels.
          </h2>
          <p className="font-body text-[15px] text-[#1E1210] mt-1.5">
            For retail shelves, cafes, hotels, office pantries and corporate gifting (Delhi/NCR &amp; Pan-India).
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            showToast("Wholesale & Corporate page (/wholesale/) coming next in Phase 1")
          }
          className="inline-flex items-center justify-center gap-3 h-[55px] px-8 rounded-full bg-[#1E1210] text-[#FFF6EE] font-body font-semibold text-[13px] hover:bg-[#D91E2A] transition-colors shrink-0 cursor-pointer"
        >
          <span>Wholesale Enquiries</span>
          <ArrowUpRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
