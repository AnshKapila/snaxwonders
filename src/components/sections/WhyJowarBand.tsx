import React from "react";
import Link from "next/link";
import { WHY_JOWAR_BENEFITS, FORMAT_COMPARISON } from "@/data/products";

export function WhyJowarBand() {
  return (
    <section
      id="why-jowar"
      className="w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16"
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

        {/* 6 Clean Benefit Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_JOWAR_BENEFITS.map((b) => (
            <div
              key={b.title}
              className="rounded-[24px] bg-white/90 p-6 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)] space-y-2"
            >
              <h3 className="font-display font-bold text-xl text-[#1E1210]">{b.title}</h3>
              <p className="font-body text-sm text-[#5C4B44] leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* What Makes Snaxwonders Different? Format Comparison */}
        <div className="rounded-[28px] bg-white shadow-[0_20px_48px_-18px_rgba(90,48,29,0.14)] overflow-hidden">
          <div
            className="grid grid-cols-12 px-6 py-4 text-[#FFF8F2] font-display font-bold text-sm"
            style={{ background: "linear-gradient(135deg, #2D1B18 0%, #4A2314 100%)" }}
          >
            <div className="col-span-4">If you enjoy…</div>
            <div className="col-span-8">Discover Snaxwonders for…</div>
          </div>
          {FORMAT_COMPARISON.map((row, idx) => (
            <div
              key={row.ifYouEnjoy}
              className={`grid grid-cols-12 px-6 py-4 text-sm gap-4 ${
                idx % 2 === 1 ? "bg-[#FFF9F4]" : "bg-white"
              }`}
            >
              <div className="col-span-4 font-display font-bold text-[#1E1210]">
                {row.ifYouEnjoy}
              </div>
              <div className="col-span-8 font-body text-[#5C4B44]">{row.discover}</div>
            </div>
          ))}
          <div className="px-6 py-3 bg-[#FFF4EA] text-xs font-body text-[#5C4B44]">
            The comparison describes format, grain and flavour, not nutritional superiority.
          </div>
        </div>
      </div>
    </section>
  );
}
