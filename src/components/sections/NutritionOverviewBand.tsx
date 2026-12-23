"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Flame, ShieldCheck, Sparkles, Wheat } from "lucide-react";

interface LabFlavourStats {
  slug: string;
  name: string;
  accent: string;
  energyPack: string;
  energy100: string;
  protein100: string;
  proteinPack: string;
  fat100: string;
  fatPack: string;
  sugar100: string;
  sugarPack: string;
  fiber100: string;
  calcium100: string;
  sodium100: string;
}

const LAB_FLAVOURS: LabFlavourStats[] = [
  {
    slug: "cream-onion",
    name: "Cream & Onion",
    accent: "#147A3B",
    energyPack: "77.8 kcal",
    energy100: "389.06 kcal",
    protein100: "10.96 g",
    proteinPack: "2.19 g",
    fat100: "2.14 g",
    fatPack: "0.43 g",
    sugar100: "<1.0 g",
    sugarPack: "<0.2 g",
    fiber100: "5.94 g",
    calcium100: "312.5 mg",
    sodium100: "120 mg",
  },
  {
    slug: "cheese-herbs",
    name: "Cheese & Herbs",
    accent: "#C84D09",
    energyPack: "78.9 kcal",
    energy100: "394.58 kcal",
    protein100: "11.33 g",
    proteinPack: "2.27 g",
    fat100: "2.60 g",
    fatPack: "0.52 g",
    sugar100: "<1.0 g",
    sugarPack: "<0.2 g",
    fiber100: "6.14 g",
    calcium100: "317.5 mg",
    sodium100: "135 mg",
  },
  {
    slug: "tomato-oregano",
    name: "Tomato & Oregano",
    accent: "#D91E2A",
    energyPack: "80.4 kcal",
    energy100: "401.75 kcal",
    protein100: "11.44 g",
    proteinPack: "2.29 g",
    fat100: "2.95 g",
    fatPack: "0.59 g",
    sugar100: "<1.0 g",
    sugarPack: "<0.2 g",
    fiber100: "5.65 g",
    calcium100: "313.5 mg",
    sodium100: "127 mg",
  },
];

export function NutritionOverviewBand() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = LAB_FLAVOURS[selectedIdx];

  return (
    <section
      id="nutrition-overview"
      className="w-full py-20 lg:py-26 px-4 sm:px-8 lg:px-16"
      style={{
        background:
          "radial-gradient(circle at 86% 18%, rgba(255, 206, 152, 0.42), transparent 44%), linear-gradient(180deg, #FFEBD9 0%, #FFF7EF 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto space-y-10">
        {/* Header + Flavour Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#147A3B]">
              Lab-Tested Nutrition · Real Numbers
            </p>
            <h2 className="font-display font-extrabold text-[38px] sm:text-[52px] lg:text-[60px] leading-[0.98] tracking-[-0.04em] text-[#1E1210]">
              Under 1% sugar. Under 3% fat. Over 11% protein.
            </h2>
            <p className="font-body text-sm sm:text-base text-[#5C4B44] leading-relaxed max-w-xl">
              Because our jowar puffs are oven-baked—not deep-fried—every 20 g pack delivers crisp, bold crunch at under 81 kcal with virtually no sugar or trans fat.
            </p>
          </div>

          {/* Interactive Flavour Selector */}
          <div
            role="tablist"
            aria-label="Select flavour nutrition facts"
            className="flex flex-wrap items-center gap-2 bg-white/85 p-1.5 rounded-full self-start lg:self-end shadow-sm"
          >
            {LAB_FLAVOURS.map((flav, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={flav.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIdx(idx)}
                  className={`px-4 py-2 rounded-full font-body font-semibold text-xs transition-all cursor-pointer ${
                    active
                      ? "bg-[#1E1210] text-[#FFF8F2]"
                      : "text-[#5C4B44] hover:text-[#1E1210]"
                  }`}
                >
                  {flav.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Headline Lab-Tested Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-[26px] bg-white p-6 sm:p-7 shadow-[0_18px_40px_-18px_rgba(90,48,29,0.14)] space-y-2">
            <span className="inline-flex w-10 h-10 rounded-xl bg-[#E6F4DB] items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#147A3B]" />
            </span>
            <p className="font-body font-semibold text-xs uppercase tracking-[0.12em] text-[#5C4B44] pt-1">
              Total Sugar
            </p>
            <p className="font-display font-extrabold text-4xl text-[#1E1210] tracking-[-0.03em]">
              &lt;1%
            </p>
            <p className="font-body text-xs text-[#5C4B44]">
              {current.sugar100} per 100 g · <strong>{current.sugarPack}</strong> per 20 g pack
            </p>
          </div>

          <div className="rounded-[26px] bg-white p-6 sm:p-7 shadow-[0_18px_40px_-18px_rgba(90,48,29,0.14)] space-y-2">
            <span className="inline-flex w-10 h-10 rounded-xl bg-[#FFF0E2] items-center justify-center">
              <Flame className="w-5 h-5 text-[#C84D09]" />
            </span>
            <p className="font-body font-semibold text-xs uppercase tracking-[0.12em] text-[#5C4B44] pt-1">
              Total Fat
            </p>
            <p className="font-display font-extrabold text-4xl text-[#1E1210] tracking-[-0.03em]">
              {current.fat100}
            </p>
            <p className="font-body text-xs text-[#5C4B44]">
              per 100 g · just <strong>{current.fatPack}</strong> per 20 g pack
            </p>
          </div>

          <div className="rounded-[26px] bg-white p-6 sm:p-7 shadow-[0_18px_40px_-18px_rgba(90,48,29,0.14)] space-y-2">
            <span className="inline-flex w-10 h-10 rounded-xl bg-[#FFF0E2] items-center justify-center">
              <Wheat className="w-5 h-5 text-[#C84D09]" />
            </span>
            <p className="font-body font-semibold text-xs uppercase tracking-[0.12em] text-[#5C4B44] pt-1">
              Protein
            </p>
            <p className="font-display font-extrabold text-4xl text-[#1E1210] tracking-[-0.03em]">
              {current.protein100}
            </p>
            <p className="font-body text-xs text-[#5C4B44]">
              per 100 g · <strong>{current.proteinPack}</strong> per 20 g pack
            </p>
          </div>

          <div className="rounded-[26px] bg-[#1E1210] text-[#FFF8F2] p-6 sm:p-7 shadow-[0_20px_44px_-18px_rgba(30,18,16,0.32)] space-y-2">
            <span className="inline-flex w-10 h-10 rounded-xl bg-white/10 items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#FFB86C]" />
            </span>
            <p className="font-body font-semibold text-xs uppercase tracking-[0.12em] text-[#FFB86C] pt-1">
              Calories / Pack
            </p>
            <p className="font-display font-extrabold text-4xl text-[#FFF8F2] tracking-[-0.03em]">
              {current.energyPack}
            </p>
            <p className="font-body text-xs text-[#FFF8F2]/75">
              per 20 g launch pack ({current.energy100} / 100 g)
            </p>
          </div>
        </div>

        {/* Supporting Micronutrients & Clean-Label Strip + Direct PDP Link */}
        <div className="rounded-[26px] bg-white/95 px-6 py-5 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.1)] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 flex-1">
            <div>
              <p className="font-body text-[11px] uppercase tracking-wider text-[#5C4B44]">
                Dietary Fiber
              </p>
              <p className="font-display font-bold text-lg text-[#1E1210]">
                {current.fiber100} <span className="font-body font-normal text-xs text-[#5C4B44]">/ 100g</span>
              </p>
            </div>
            <div>
              <p className="font-body text-[11px] uppercase tracking-wider text-[#5C4B44]">
                Calcium
              </p>
              <p className="font-display font-bold text-lg text-[#1E1210]">
                {current.calcium100} <span className="font-body font-normal text-xs text-[#5C4B44]">/ 100g</span>
              </p>
            </div>
            <div>
              <p className="font-body text-[11px] uppercase tracking-wider text-[#5C4B44]">
                Sodium
              </p>
              <p className="font-display font-bold text-lg text-[#1E1210]">
                {current.sodium100} <span className="font-body font-normal text-xs text-[#5C4B44]">/ 100g</span>
              </p>
            </div>
            <div>
              <p className="font-body text-[11px] uppercase tracking-wider text-[#5C4B44]">
                Trans Fat &amp; Cholesterol
              </p>
              <p className="font-display font-bold text-lg text-[#147A3B]">
                0 g <span className="font-body font-normal text-xs text-[#5C4B44]">(BLQ)</span>
              </p>
            </div>
          </div>

          <Link
            href={`/product/${current.slug}`}
            className="snax-btn inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-xs hover:bg-[#3A231E] shrink-0"
          >
            <span>Full {current.name} Nutrition</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
