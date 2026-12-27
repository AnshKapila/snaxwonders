"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FOUNDER_REASONS } from "@/data/products";

const GRAIN_PILLS = [
  "देसी Grain",
  "Global Taste",
  "Oven-Baked",
  "Light Puff",
  "Big Crunch",
  "Bold Flavour",
  "20 g Launch Pack",
  "₹15 Launch Pack",
];

export function FoundersBento() {
  const [activeReason, setActiveReason] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setActiveReason((prev) => (prev + 1) % FOUNDER_REASONS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const prevReason = () =>
    setActiveReason((prev) => (prev - 1 + FOUNDER_REASONS.length) % FOUNDER_REASONS.length);
  const nextReason = () =>
    setActiveReason((prev) => (prev + 1) % FOUNDER_REASONS.length);

  return (
    <section
      id="founders-story"
      className="w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16"
      style={{
        background:
          "radial-gradient(circle at 82% 20%, rgba(255, 196, 140, 0.42), transparent 46%), linear-gradient(180deg, #FFF3E8 0%, #FFE7D3 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-display font-extrabold text-[40px] sm:text-[54px] lg:text-[64px] leading-[0.98] tracking-[-0.04em] text-[#1E1210]">
            A family inspiration. A new beginning.
          </h2>
          <p className="font-body text-base text-[#5C4B44] max-w-md">
            Founded by Shiva Pawar and Shama Pawar at Opa A.H. Food &amp; Beverage Pvt. Ltd., starting our journey in East Delhi.
          </p>
        </div>

        {/* Independent Dimensional Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Tall Card: Shiva Pawar & Shama Pawar + Opa Axel Legacy */}
          <div
            className="lg:col-span-5 rounded-[30px] text-[#FFF8F2] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_28px_60px_-20px_rgba(30,18,16,0.35)]"
            style={{
              background: "linear-gradient(155deg, #2D1B18 0%, #173B2D 100%)",
            }}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-body font-semibold text-xs uppercase tracking-[1.2px] text-[#FFD8A8]">
                  Shiva Pawar &amp; Shama Pawar · Founders
                </span>
              </div>

              <div className="relative w-full aspect-[4/3] rounded-[22px] overflow-hidden shadow-xl">
                <Image
                  src="/images/editorial/founders-couple.jpg"
                  alt="Shiva Pawar and Shama Pawar — Founders of Opa A.H. Food & Beverage Pvt Ltd (Snaxwonders)"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="space-y-4">
              <p className="font-body text-sm sm:text-[15px] leading-[1.68] text-[#FFF8F2]/92">
                Our company name carries a personal meaning. The initials A.H. honour Axel Haensel, remembered by the family as Opa Axel. Snaxwonders began with one simple question: what would make people choose jowar when they crave a crunchy snack?
              </p>
              <div className="pt-3 border-t border-white/20 flex items-center justify-between text-xs font-body font-semibold uppercase tracking-wider text-[#FFF8F2]/80">
                <span>Opa A.H. Food &amp; Beverage Pvt. Ltd.</span>
                <span>East Delhi, India</span>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Top Warm Amber-Gold Card: Taste. Roots. Accessibility. */}
            <div
              className="rounded-[30px] text-[#1E1210] p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-hidden shadow-[0_24px_54px_-18px_rgba(200,120,40,0.28)]"
              style={{
                background:
                  "radial-gradient(circle at 80% 20%, #FFF0D4 0%, #F7CF96 60%, #E5A55D 100%)",
              }}
            >
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-3xl sm:text-5xl leading-[0.98] tracking-[-0.035em] uppercase">
                  TASTE. ROOTS. ACCESSIBILITY.
                </h3>
                <p className="font-body text-sm sm:text-base text-[#1E1210]/85 max-w-xl leading-relaxed">
                  Start with taste, respect the grain that inspires us, and make the snack easy to discover and enjoy at ₹15 for a 20 g launch pack.
                </p>
              </div>

              {/* Continuous Marquee */}
              <div className="-mx-6 sm:-mx-8 overflow-hidden py-1">
                <div className="animate-snax-marquee items-center gap-2.5 px-4">
                  {[...GRAIN_PILLS, ...GRAIN_PILLS].map((pill, i) => (
                    <span
                      key={i}
                      className="px-4 py-1.5 rounded-full bg-white/85 font-body font-semibold text-xs text-[#1E1210] whitespace-nowrap"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom 2-Column Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
              {/* SINGLE SLIDER CELL (3 Individual Sliding Options: 01 / 02 / 03) */}
              <div
                className="rounded-[30px] text-[#FFF8F2] p-6 sm:p-7 flex flex-col justify-between min-h-[260px] overflow-hidden"
                style={{
                  background: "linear-gradient(155deg, #2D1B18 0%, #160C0A 100%)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {FOUNDER_REASONS.map((r, i) => (
                      <button
                        key={r.num}
                        type="button"
                        onClick={() => setActiveReason(i)}
                        aria-label={`View story slide ${r.num}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          i === activeReason ? "w-7 bg-[#FFB86C]" : "w-3 bg-white/25 hover:bg-white/45"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Individual Prev / Next Slider Controls */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={prevReason}
                      aria-label="Previous story pillar"
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-[#FFF8F2] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextReason}
                      aria-label="Next story pillar"
                      className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#FFB86C] hover:text-[#1E1210] text-[#FFF8F2] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Sliding Track inside this single cell */}
                <div className="overflow-hidden mt-5">
                  <div
                    className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ transform: `translateX(-${activeReason * 100}%)` }}
                  >
                    {FOUNDER_REASONS.map((item) => (
                      <div key={item.num} className="w-full shrink-0 space-y-2.5 pr-1">
                        <span className="block font-display font-extrabold text-4xl leading-none text-[#FFB86C]">
                          {item.num}
                        </span>
                        <h4 className="font-display font-bold text-2xl tracking-tight text-[#FFF8F2]">
                          {item.title}
                        </h4>
                        <p className="font-body text-sm text-[#FFF8F2]/80 leading-relaxed">
                          {item.copy}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Independent Discover Our Story Card */}
              <Link
                href="/our-story"
                className="snax-btn relative rounded-[30px] overflow-hidden min-h-[260px] p-6 sm:p-7 flex flex-col justify-between group"
              >
                <Image
                  src="/images/editorial/opa-axel-2d.jpg"
                  alt="2D illustration of Opa Axel holding golden jowar grain stalks"
                  fill
                  sizes="(max-width: 1024px) 100vw, 28vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(24,13,11,0.18) 0%, rgba(24,13,11,0.84) 100%)",
                  }}
                />
                <span className="relative z-10 w-fit px-3.5 py-1.5 rounded-full bg-white/85 text-[#1E1210] font-body font-semibold text-[11px] uppercase tracking-wider">
                  Opa Axel Legacy
                </span>
                <div className="relative z-10 text-[#FFF8F2]">
                  <p className="font-display font-extrabold text-2xl leading-tight">
                    Discover Our Story →
                  </p>
                  <p className="font-body text-xs text-[#FFF8F2]/80 mt-1">
                    Mission, Vision &amp; How It&apos;s Made
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
