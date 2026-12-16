"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { FOUNDER_REASONS } from "@/data/products";

const GRAIN_PILLS = [
  "Whole Jowar",
  "Roasted Oats",
  "Real Herbs",
  "Garden Onion",
  "Sun-Ripened Tomato",
  "Cheddar & Spices",
  "Real Cocoa",
  "Zero Palm Oil",
];

export function FoundersBento() {
  const [activeReason, setActiveReason] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setActiveReason((prev) => (prev + 1) % FOUNDER_REASONS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const reason = FOUNDER_REASONS[activeReason];

  return (
    <section
      id="founders-story"
      className="w-full bg-[#FFE8D6] py-20 lg:py-28 px-4 sm:px-8 lg:px-16 border-t border-[#1E1210]/15"
    >
      <div className="max-w-[1312px] mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-display font-bold text-[44px] sm:text-[60px] lg:text-[68px] leading-[0.96] tracking-[-0.04em] text-[#1E1210]">
            Why we made this.
          </h2>
          <p className="font-body text-base text-[#5C4B44] max-w-md">
            Real founders behind every pouch—inspired by Opa in Germany, crafted from Indian farms in Delhi.
          </p>
        </div>

        {/* Fizz "Fruit First"-Inspired Asymmetric 2-Column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Tall Card: Real Founder Portrait + Note (Spans 5 cols) */}
          <div className="lg:col-span-5 rounded-[24px] bg-[#147A3B] text-[#FFF6EE] border border-[#1E1210] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-body font-semibold text-xs uppercase tracking-[1.2px] text-[#82D943]">
                  Shiva &amp; Shama Pawar
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#82D943] text-[#1E1210] font-body font-semibold text-[10px] uppercase">
                  <ShieldCheck className="w-3.5 h-3.5" /> FSSAI Certified
                </span>
              </div>

              <div className="relative w-full aspect-[4/3] rounded-[18px] overflow-hidden border border-[#1E1210]">
                <Image
                  src="/images/editorial/founders-kitchen.jpg"
                  alt="Snaxwonders founders in the tasting kitchen with golden jowar and roasted puffs"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-4">
              <p className="font-body text-sm sm:text-[15px] leading-[1.65] text-[#FFF6EE]/95">
                “We wanted a snack that felt right at home next to evening chai—inspired by Opa&apos;s belief in honest, quality everyday food. So we roasted whole Indian jowar and oats into flavours our own family reaches for.”
              </p>
              <div className="pt-3 border-t border-[#FFF6EE]/25 flex items-center justify-between text-xs font-body font-semibold uppercase tracking-wider text-[#FFF6EE]/85">
                <span>Opa A.H Food &amp; Beverage</span>
                <span>Made in India</span>
              </div>
            </div>
          </div>

          {/* Right Column (Spans 7 cols): Top Ingredient Card + Bottom 2-Col Split */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Top Lime Bento Card: Real Grains First + Ingredient Marquee */}
            <div className="rounded-[24px] bg-[#82D943] text-[#1E1210] border border-[#1E1210] p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-hidden">
              <div className="space-y-2">
                <h3 className="font-display font-bold text-3xl sm:text-5xl leading-[0.98] tracking-[-0.035em] uppercase">
                  REAL GRAINS FIRST.
                </h3>
                <p className="font-body text-sm sm:text-base text-[#1E1210]/85 max-w-xl leading-relaxed">
                  Whole jowar and oats take centre stage—backed by plain-English ingredient tables, zero palm-oil tricks, and full Legal Metrology transparency.
                </p>
              </div>

              {/* Continuous Ingredient Pill Marquee */}
              <div className="-mx-6 sm:-mx-8 overflow-hidden py-1">
                <div className="animate-snax-marquee items-center gap-2.5 px-4">
                  {[...GRAIN_PILLS, ...GRAIN_PILLS].map((pill, i) => (
                    <span
                      key={i}
                      className="px-4 py-1.5 rounded-full bg-[#FFF6EE] border border-[#1E1210] font-body font-semibold text-xs text-[#1E1210] whitespace-nowrap"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom 2-Column Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
              {/* Auto-Rotating Dark Reasons Card (Fizz Style) */}
              <div className="rounded-[24px] bg-[#1E1210] text-[#FFF6EE] border border-[#1E1210] p-6 flex flex-col justify-between min-h-[250px]">
                <div className="flex items-start justify-between">
                  <span className="font-display font-bold text-5xl leading-none text-[#82D943]">
                    {reason.num}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {FOUNDER_REASONS.map((r, i) => (
                      <button
                        key={r.num}
                        type="button"
                        onClick={() => setActiveReason(i)}
                        aria-label={`View story pillar ${r.num}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          i === activeReason ? "w-7 bg-[#82D943]" : "w-3 bg-[#FFF6EE]/30"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2 mt-6">
                  <h4 className="font-display font-bold text-2xl tracking-tight text-[#FFF6EE]">
                    {reason.title}
                  </h4>
                  <p className="font-body text-sm text-[#FFF6EE]/80 leading-relaxed">
                    {reason.copy}
                  </p>
                </div>
              </div>

              {/* Our Story Human Lifestyle + CTA Card */}
              <Link
                href="/our-story"
                className="snax-btn relative rounded-[24px] overflow-hidden border border-[#1E1210] min-h-[250px] p-6 flex flex-col justify-between group"
              >
                <Image
                  src="/images/editorial/people-sharing.jpg"
                  alt="Friends sharing roasted Snaxwonders puffs over evening chai"
                  fill
                  sizes="(max-width: 1024px) 100vw, 28vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(30,18,16,0.2) 0%, rgba(30,18,16,0.82) 100%)",
                  }}
                />
                <span className="relative z-10 w-fit px-3 py-1 rounded-full bg-[#FFF6EE] text-[#1E1210] font-body font-semibold text-[11px] uppercase tracking-wider">
                  The Opa Story
                </span>
                <div className="relative z-10 flex items-end justify-between gap-3 text-[#FFF6EE]">
                  <div>
                    <p className="font-display font-bold text-2xl leading-tight">
                      Read Our Story
                    </p>
                    <p className="font-body text-xs text-[#FFF6EE]/80 mt-1">
                      Germany to India · Behind the Scenes
                    </p>
                  </div>
                  <span className="w-11 h-11 rounded-xl bg-[#82D943] text-[#1E1210] flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-5 h-5 snax-btn-icon-diag" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
