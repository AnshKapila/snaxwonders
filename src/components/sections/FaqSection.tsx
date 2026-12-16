"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { HOME_FAQS } from "@/data/products";

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1]);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <section id="faq" className="w-full bg-[#F6F6F6] py-14 lg:py-20 px-4 sm:px-8 lg:px-16">
      <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Title Column */}
        <div className="lg:col-span-5">
          <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#1E1210]">
            07 / THE QUICK ANSWERS
          </p>
          <h2 className="font-display font-bold text-[48px] sm:text-[64px] lg:text-[77px] leading-[0.95] tracking-[-0.045em] text-[#1E1210] mt-3">
            Good to
            <br />
            know.
          </h2>
          <p className="font-body text-[15px] text-[#1E1210] mt-5">
            The details before you dig in.
          </p>
        </div>

        {/* Right Hairline-Divided Multi-Open FAQ Rows */}
        <div className="lg:col-span-7 border-t border-[#1E1210]">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div key={item.q} className="border-b border-[#1E1210] py-5">
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-display font-bold text-lg sm:text-[22px] leading-snug tracking-[-0.015em] text-[#1E1210] group-hover:text-[#D91E2A] transition-colors">
                    {item.q}
                  </span>
                  <span
                    className={`w-10 h-10 rounded-full border border-[#1E1210] flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? "bg-[#82D943] text-[#1E1210]" : "bg-transparent text-[#1E1210]"
                    }`}
                  >
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="font-body text-sm leading-[1.65] text-[#1E1210]/85 mt-3 pr-12 max-w-[690px]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
