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
    <section
      id="faq"
      className="w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16"
      style={{
        background: "linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Title Column */}
        <div className="lg:col-span-5 space-y-5">
          <h2 className="font-display font-extrabold text-[48px] sm:text-[64px] lg:text-[77px] leading-[0.95] tracking-[-0.045em] text-[#1E1210]">
            Good to
            <br />
            know.
          </h2>
          <p className="font-body text-[15px] text-[#5C4B44] max-w-sm leading-relaxed">
            The details before you dig in—shipping, baked whole-grain ingredients, single-flavour boxes, and subscriptions.
          </p>
          <a
            href="https://wa.me/919958878351?text=Hi%20Snaxwonders%2C%20I%20have%20a%20quick%20question."
            target="_blank"
            rel="noreferrer"
            className="snax-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/85 backdrop-blur-md border border-white/95 shadow-md text-[#1E1210] font-body font-semibold text-xs uppercase tracking-wider hover:bg-[#1E1210] hover:text-[#FFF8F2]"
          >
            <span>Ask us on WhatsApp</span>
            <span className="snax-btn-icon">→</span>
          </a>
        </div>

        {/* Right Borderless Morphing FAQ Cards */}
        <div className="lg:col-span-7 space-y-3.5">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div
                key={item.q}
                className={`rounded-[24px] p-5 sm:p-6 transition-all duration-300 border ${
                  isOpen
                    ? "bg-gradient-to-br from-[#FFF6EE] to-[#FFE8D6] border-white shadow-[0_18px_40px_-16px_rgba(90,48,29,0.18)]"
                    : "bg-white/85 backdrop-blur-md border-white/95 shadow-[0_10px_28px_-14px_rgba(90,48,29,0.12)] hover:shadow-[0_16px_36px_-14px_rgba(90,48,29,0.18)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-display font-bold text-lg sm:text-[21px] leading-snug tracking-[-0.015em] text-[#1E1210] group-hover:text-[#D91E2A] transition-colors">
                    {item.q}
                  </span>
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-gradient-to-br from-[#9CF05B] to-[#6EC732] text-[#1E1210] rotate-180 shadow-md"
                        : "bg-[#FFF4EA] text-[#1E1210]"
                    }`}
                  >
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="font-body text-sm leading-[1.7] text-[#5C4B44] mt-3.5 pr-10 max-w-[690px]">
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
