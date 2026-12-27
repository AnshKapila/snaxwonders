import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import { Wheat, Flame, Sparkles } from "lucide-react";
import { WHY_JOWAR_BENEFITS } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { CompareSnacksBand } from "@/components/sections/CompareSnacksBand";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Why Jowar Puffs? | Snaxwonders",
  description:
    "Explore how Snaxwonders reimagines a familiar Indian grain in a crisp, airy oven-baked snack format.",
};

const BENEFIT_ICONS = [Wheat, Flame, Sparkles];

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
          <div className="max-w-[1312px] mx-auto space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
                  Why Jowar · Indian Grain, Wonderful Crunch
                </p>
                <h1 className="font-display font-extrabold text-[42px] sm:text-[54px] xl:text-[64px] leading-[0.96] tracking-[-0.04em] max-w-3xl">
                  A grain you know, in a bite you&apos;ll discover.
                </h1>
                <p className="font-body text-base sm:text-lg text-[#5C4B44] max-w-2xl leading-relaxed">
                  Jowar, also known as sorghum, has long been used in Indian cooking. At Snaxwonders, we transform it into an airy oven-baked puff that carries our three distinctive seasonings.
                </p>
              </div>
              <div className="lg:col-span-6">
                <div className="relative w-full aspect-[4/3] rounded-[30px] overflow-hidden shadow-[0_24px_56px_-18px_rgba(90,48,29,0.24)]">
                  <Image
                    src="/images/editorial/jowar-field-2d.jpg"
                    alt="2D illustration of golden jowar grain stalks swaying in warm sunlight"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 3 Clean Icon + Title Pointers Only */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {WHY_JOWAR_BENEFITS.map((b, idx) => {
                const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
                return (
                  <div
                    key={b.title}
                    className="rounded-[26px] bg-white/95 p-7 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)] flex items-center gap-4"
                  >
                    <span className="w-12 h-12 rounded-2xl bg-[#FFF2E6] flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-[#C84D09]" strokeWidth={1.9} />
                    </span>
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#1E1210]">
                      {b.title}
                    </h2>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Real-Photography Comparison Section */}
        <CompareSnacksBand />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
