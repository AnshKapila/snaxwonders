import React from "react";
import Link from "next/link";
import { Wheat, Flame, Sparkles } from "lucide-react";
import { WHY_JOWAR_BENEFITS } from "@/data/products";

const BENEFIT_ICONS = [Wheat, Flame, Sparkles];

export function WhyJowarBand() {
  return (
    <section
      id="why-jowar"
      className="w-full py-20 lg:py-24 px-4 sm:px-8 lg:px-16"
      style={{
        background:
          "radial-gradient(circle at 18% 20%, rgba(255, 214, 170, 0.4), transparent 48%), linear-gradient(180deg, #FFF8F2 0%, #FFEBD9 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
              Why Jowar
            </p>
            <h2 className="font-display font-extrabold text-[40px] sm:text-[54px] lg:text-[64px] leading-[0.98] tracking-[-0.04em] text-[#1E1210]">
              A familiar grain. A fresh snack moment.
            </h2>
          </div>
          <div className="max-w-md space-y-3">
            <p className="font-body text-sm sm:text-base text-[#5C4B44] leading-relaxed">
              Jowar, also known as sorghum, has long been part of Indian kitchens. We bring it to your snack break in a light, airy oven-baked puff with an exciting flavour in every bite.
            </p>
            <Link
              href="/why-jowar"
              className="inline-block font-body font-semibold text-sm text-[#1E1210] underline underline-offset-4 hover:text-[#C84D09]"
            >
              Read more about Why Jowar →
            </Link>
          </div>
        </div>

        {/* 3 Clean Stacked Cards: Icon Above + p1 Body Text Below */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {WHY_JOWAR_BENEFITS.map((b, idx) => {
            const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
            return (
              <div
                key={b.title}
                className="rounded-[26px] bg-white/95 px-6 py-8 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)] flex flex-col items-center text-center gap-3.5"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#FFF2E6] flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-[#C84D09]" strokeWidth={1.9} />
                </span>
                <p className="font-body font-medium text-base sm:text-lg text-[#1E1210] leading-snug">
                  {b.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
