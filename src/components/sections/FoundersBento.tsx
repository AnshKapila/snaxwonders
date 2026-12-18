"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { FOUNDER_REASONS } from "@/data/products";

const GRAIN_PILLS = [
  "Whole Jowar",
  "Oven-Baked",
  "Light Puff",
  "Big Crunch",
  "Bold Flavour",
  "Garden Herbs",
  "Sun-Ripened Tomato",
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
      className="w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16"
      style={{
        background:
          "radial-gradient(circle at 82% 20%, rgba(255, 196, 140, 0.42), transparent 46%), linear-gradient(180deg, #FFF3E8 0%, #FFE7D3 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-display font-extrabold text-[44px] sm:text-[60px] lg:text-[68px] leading-[0.96] tracking-[-0.04em] text-[#1E1210]">
            Meet the founders.
          </h2>
          <p className="font-body text-base text-[#5C4B44] max-w-md">
            Owned and led by Shiva Pawar &amp; Shama Pawar—inspired by Opa&apos;s international farm heritage to redefine healthy snacking.
          </p>
        </div>

        {/* Borderless Dimensional Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Tall Card: Rich Emerald Gradient + Real Founder Portrait */}
          <div
            className="lg:col-span-5 rounded-[30px] text-[#FFF8F2] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_28px_60px_-20px_rgba(14,90,43,0.45)] border border-white/20"
            style={{
              background:
                "radial-gradient(circle at 20% 10%, rgba(130, 217, 67, 0.25) 0%, transparent 50%), linear-gradient(155deg, #1B9349 0%, #0E5A2B 100%)",
            }}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-body font-semibold text-xs uppercase tracking-[1.2px] text-[#B6F784]">
                  Shiva Pawar &amp; Shama Pawar · Founders
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[#FFF8F2] font-body font-semibold text-[10px] uppercase">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9CF05B]" /> FSSAI Certified
                </span>
              </div>

              <div className="relative w-full aspect-[4/3] rounded-[22px] overflow-hidden shadow-xl ring-1 ring-white/25">
                <Image
                  src="/images/editorial/founders-kitchen.jpg"
                  alt="Golden international countryside grain farm at sunset inspiring the Opa harvest ethos"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="space-y-4">
              <p className="font-body text-sm sm:text-[15px] leading-[1.68] text-[#FFF8F2]/95">
                “We built Snaxwonders under Opa A.H Food &amp; Beverage to prove healthy snacks never have to taste bland. Inspired by Opa&apos;s international farm-first quality ethos, we oven-bake whole jowar into a light puff with big crunch and bold flavour.”
              </p>
              <div className="pt-3 border-t border-white/20 flex items-center justify-between text-xs font-body font-semibold uppercase tracking-wider text-[#FFF8F2]/80">
                <span>Opa A.H Food &amp; Beverage Pvt. Ltd.</span>
                <span>Founders &amp; Directors</span>
              </div>
            </div>
          </div>

          {/* Right Column (Spans 7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Top Radiant Lime Studio Card: Real Grains First + Ingredient Marquee */}
            <div
              className="rounded-[30px] text-[#1E1210] p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-hidden shadow-[0_24px_54px_-18px_rgba(110,199,50,0.45)] border border-white/50"
              style={{
                background:
                  "radial-gradient(circle at 80% 20%, #D2FAAD 0%, #82D943 58%, #5FB825 100%)",
              }}
            >
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-3xl sm:text-5xl leading-[0.98] tracking-[-0.035em] uppercase">
                  REAL GRAINS FIRST.
                </h3>
                <p className="font-body text-sm sm:text-base text-[#1E1210]/85 max-w-xl leading-relaxed">
                  Whole jowar takes centre stage—oven-baked for a light puff, backed by plain-English ingredient tables, zero palm oil, and full Legal Metrology transparency.
                </p>
              </div>

              {/* Continuous Frosted Ingredient Pill Marquee */}
              <div className="-mx-6 sm:-mx-8 overflow-hidden py-1">
                <div className="animate-snax-marquee items-center gap-2.5 px-4">
                  {[...GRAIN_PILLS, ...GRAIN_PILLS].map((pill, i) => (
                    <span
                      key={i}
                      className="px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md shadow-sm font-body font-semibold text-xs text-[#1E1210] whitespace-nowrap"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom 2-Column Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
              {/* Auto-Rotating Glossy Espresso Reasons Card */}
              <div
                className="rounded-[30px] text-[#FFF8F2] p-6 sm:p-7 flex flex-col justify-between min-h-[250px] shadow-[0_24px_54px_-18px_rgba(30,18,16,0.5)] border border-white/10"
                style={{
                  background:
                    "radial-gradient(circle at 90% 10%, rgba(130, 217, 67, 0.16) 0%, transparent 50%), linear-gradient(155deg, #2D1B18 0%, #160C0A 100%)",
                }}
              >
                <div className="flex items-start justify-between">
                  <span className="font-display font-extrabold text-5xl leading-none text-[#9CF05B]">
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
                          i === activeReason ? "w-7 bg-[#9CF05B]" : "w-3 bg-white/25"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2 mt-6">
                  <h4 className="font-display font-bold text-2xl tracking-tight text-[#FFF8F2]">
                    {reason.title}
                  </h4>
                  <p className="font-body text-sm text-[#FFF8F2]/80 leading-relaxed">
                    {reason.copy}
                  </p>
                </div>
              </div>

              {/* Our Story Human Lifestyle + CTA Card */}
              <Link
                href="/our-story"
                className="snax-btn relative rounded-[30px] overflow-hidden min-h-[250px] p-6 sm:p-7 flex flex-col justify-between group shadow-[0_24px_54px_-18px_rgba(30,18,16,0.35)]"
              >
                <Image
                  src="/images/editorial/people-sharing.jpg"
                  alt="Friends sharing baked Snaxwonders jowar puffs around a sunlit cafe table"
                  fill
                  sizes="(max-width: 1024px) 100vw, 28vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(24,13,11,0.18) 0%, rgba(24,13,11,0.84) 100%)",
                  }}
                />
                <span className="relative z-10 w-fit px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-[#1E1210] font-body font-semibold text-[11px] uppercase tracking-wider shadow-sm">
                  The Opa Story
                </span>
                <div className="relative z-10 flex items-end justify-between gap-3 text-[#FFF8F2]">
                  <div>
                    <p className="font-display font-extrabold text-2xl leading-tight">
                      Read Our Story
                    </p>
                    <p className="font-body text-xs text-[#FFF8F2]/80 mt-1">
                      Germany to India · Behind the Scenes
                    </p>
                  </div>
                  <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#9CF05B] to-[#6EC732] text-[#1E1210] flex items-center justify-center shrink-0 shadow-lg">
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
