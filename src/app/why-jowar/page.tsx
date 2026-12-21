import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { WHY_JOWAR_BENEFITS, FORMAT_COMPARISON } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Why Jowar Puffs? | Snaxwonders",
  description:
    "Explore how Snaxwonders reimagines a familiar Indian grain in a crisp, airy oven-baked snack format.",
};

export default function WhyJowarPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section
          className="w-full py-16 lg:py-24 px-4 sm:px-8 lg:px-16"
          style={{
            background:
              "radial-gradient(circle at 80% 20%, rgba(255, 196, 140, 0.45), transparent 48%), linear-gradient(180deg, #FFF8F2 0%, #FFE8D4 100%)",
          }}
        >
          <div className="max-w-[1312px] mx-auto space-y-5">
            <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
              Why Jowar · Indian Grain, Wonderful Crunch
            </p>
            <h1 className="font-display font-extrabold text-[42px] sm:text-[54px] xl:text-[64px] leading-[0.96] tracking-[-0.04em] max-w-3xl">
              A grain you know, in a bite you&apos;ll discover.
            </h1>
            <p className="font-body text-base sm:text-lg text-[#5C4B44] max-w-2xl leading-relaxed">
              Jowar, also known as sorghum, has long been used in Indian cooking. At Snaxwonders, we transform it into an airy oven-baked puff that carries our three distinctive seasonings. The result is a ready-to-enjoy snack with a crisp bite and a flavour for different cravings.
            </p>
          </div>
        </section>

        {/* 6 Benefit Cards */}
        <section
          className="w-full py-16 lg:py-24 px-4 sm:px-8 lg:px-16"
          style={{ background: "linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)" }}
        >
          <div className="max-w-[1312px] mx-auto space-y-14">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_JOWAR_BENEFITS.map((b) => (
                <div
                  key={b.title}
                  className="rounded-[26px] bg-white p-7 shadow-[0_16px_38px_-16px_rgba(90,48,29,0.14)] space-y-2.5"
                >
                  <h2 className="font-display font-bold text-2xl text-[#1E1210]">{b.title}</h2>
                  <p className="font-body text-sm text-[#5C4B44] leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>

            {/* Format Comparison Table */}
            <div className="space-y-6">
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.035em]">
                What makes Snaxwonders different?
              </h2>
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
                    className={`grid grid-cols-12 px-6 py-5 text-sm gap-4 ${
                      idx % 2 === 1 ? "bg-[#FFF9F4]" : "bg-white"
                    }`}
                  >
                    <div className="col-span-4 font-display font-bold text-base text-[#1E1210]">
                      {row.ifYouEnjoy}
                    </div>
                    <div className="col-span-8 font-body text-[#5C4B44] leading-relaxed">
                      {row.discover}
                    </div>
                  </div>
                ))}
                <div className="px-6 py-3.5 bg-[#FFF4EA] text-xs font-body text-[#5C4B44]">
                  The comparison describes format, grain and flavour, not nutritional superiority.
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/shop"
                  className="snax-btn inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E]"
                >
                  Choose Your Flavour
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
