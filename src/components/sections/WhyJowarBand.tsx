import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Wheat, Flame, Sparkles } from "lucide-react";
import { WHY_JOWAR_BENEFITS } from "@/data/products";

const BENEFIT_ICONS = [Wheat, Flame, Sparkles];

export function WhyJowarBand() {
  return (
    <section
      id="why-jowar"
      className="relative w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16 overflow-hidden bg-[#FFF4EA]"
    >
      {/* 2D Jowar Field Background Image */}
      <Image
        src="/images/editorial/jowar-field-2d.jpg"
        alt="Golden jowar grain stalks swaying in warm sunlight"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Soft Warm Readability Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,248,240,0.86) 0%, rgba(255,240,224,0.78) 50%, rgba(255,235,217,0.90) 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1312px] mx-auto space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#9A3A08]">
              Why Jowar
            </p>
            <h2 className="font-display font-extrabold text-[40px] sm:text-[54px] lg:text-[64px] leading-[0.98] tracking-[-0.04em] text-[#1E1210]">
              A familiar grain. A fresh snack moment.
            </h2>
          </div>
          <div className="max-w-md space-y-4">
            <p className="font-body text-sm sm:text-base text-[#3D2B24] leading-relaxed">
              Jowar, also known as sorghum, has long been part of Indian kitchens. We bring it to your snack break in a light, airy baked puff with an exciting flavour in every bite.
            </p>
            <Link
              href="/why-jowar"
              className="snax-btn inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full border border-[#1E1210]/40 bg-white/75 backdrop-blur-sm text-[#1E1210] font-body font-semibold text-sm hover:bg-[#1E1210] hover:text-[#FFF8F2] hover:border-[#1E1210]"
            >
              <span>Read more about Why Jowar</span>
              <span aria-hidden="true">→</span>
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
                className="rounded-[26px] bg-white/92 backdrop-blur-sm px-6 py-8 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.16)] flex flex-col items-center text-center gap-3.5"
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
