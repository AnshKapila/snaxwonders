import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FORMAT_COMPARISON } from "@/data/products";

export function CompareSnacksBand() {
  return (
    <section
      id="compare-snacks"
      className="w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16"
      style={{
        background: "linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
              Format &amp; Crunch
            </p>
            <h2 className="font-display font-extrabold text-[38px] sm:text-[52px] lg:text-[60px] leading-[0.98] tracking-[-0.04em] text-[#1E1210] mt-1">
              What makes Snaxwonders different?
            </h2>
          </div>
          <Link
            href="/shop"
            className="font-body font-semibold text-sm text-[#1E1210] underline underline-offset-4 hover:text-[#C84D09] shrink-0"
          >
            Choose Your Flavour →
          </Link>
        </div>

        {/* 3 Real-Photography Background Comparison Cards (Potato Chips · Corn Puffs · Namkeen Mixes) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FORMAT_COMPARISON.map((item) => (
            <article
              key={item.ifYouEnjoy}
              className="group relative h-[360px] sm:h-[400px] rounded-[30px] overflow-hidden flex flex-col justify-between p-7 text-[#FFF8F2] shadow-[0_24px_54px_-18px_rgba(30,18,16,0.28)]"
            >
              <Image
                src={item.image}
                alt={item.ifYouEnjoy}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 z-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(22,12,10,0.45) 0%, rgba(22,12,10,0.35) 35%, rgba(22,12,10,0.90) 100%)",
                }}
              />

              <span className="relative z-10 w-fit px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-[#FFF8F2] font-body font-semibold text-[11px] uppercase tracking-[0.12em]">
                If you enjoy…
              </span>

              <div className="relative z-10 space-y-2.5">
                <h3 className="font-display font-extrabold text-3xl leading-tight">
                  {item.ifYouEnjoy}
                </h3>
                <p className="font-body text-sm text-[#FFF8F2]/90 leading-relaxed">
                  {item.discover}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="font-body text-xs text-[#5C4B44]">
          The comparison describes format, grain and flavour, not nutritional superiority.
        </p>
      </div>
    </section>
  );
}
