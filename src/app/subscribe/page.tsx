"use client";

import React from "react";
import { notFound } from "next/navigation";
import { SUBSCRIPTIONS_ENABLED } from "@/data/features";
import { Check, X } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { SubscribeSection } from "@/components/sections/SubscribeSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const COMPARISON_ROWS = [
  { feature: "15%–20% automatic savings", once: false, sub: true },
  { feature: "Whole single-flavour boxes", once: true, sub: true },
  { feature: "Priority fresh-baked dispatch", once: false, sub: true },
  { feature: "Swap flavours before renewal", once: false, sub: true },
  { feature: "Pause, skip, or cancel anytime", once: false, sub: true },
];

export default function SubscribePage() {
  if (!SUBSCRIPTIONS_ENABLED) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        {/* Hero with Warm Sunlit Gradient (No Black Borders, Non-Green Primary) */}
        <section
          className="w-full pt-12 pb-16 px-4 sm:px-8 lg:px-16"
          style={{
            background:
              "radial-gradient(circle at 80% 15%, rgba(255, 184, 118, 0.45) 0%, transparent 48%), linear-gradient(180deg, #FFF7F0 0%, #FFE8D4 100%)",
          }}
        >
          <div className="max-w-[1312px] mx-auto space-y-6">
            <h1 className="font-display font-extrabold text-[48px] sm:text-[68px] leading-[0.95] tracking-[-0.04em] text-[#1E1210] max-w-3xl">
              Subscribe once. Crunch every month.
            </h1>
            <p className="font-body text-base sm:text-lg text-[#5C4B44] max-w-2xl leading-relaxed">
              Pick your box count and flavours—we bake fresh batches and ship them automatically to your doorstep until you pause or cancel.
            </p>

            {/* 3-Step Strip (Soft Color-Separated Surfaces, Zero Black Outlines) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {[
                { step: "01", title: "Choose your boxes", copy: "Select Starter (3), Regular (5), or Family Stock-Up (8) whole single-flavour boxes." },
                { step: "02", title: "Pick your schedule", copy: "Monthly delivery by default, or every 2 weeks for busy households and desks." },
                { step: "03", title: "Manage anytime", copy: "Swap flavours, skip a delivery, or cancel in two clicks—zero lock-in." },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-[26px] bg-white/85 backdrop-blur-md shadow-[0_18px_42px_-18px_rgba(90,48,29,0.14)] p-7 space-y-2.5"
                >
                  <span className="font-display font-extrabold text-3xl text-[#C84D09]">{s.step}</span>
                  <h2 className="font-display font-bold text-xl text-[#1E1210]">{s.title}</h2>
                  <p className="font-body text-sm text-[#5C4B44] leading-relaxed">{s.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Plan Cards */}
        <SubscribeSection />

        {/* Side-by-Side Comparison (Borderless Elevated Table) */}
        <section
          className="w-full py-16 lg:py-24 px-4 sm:px-8 lg:px-16"
          style={{
            background: "linear-gradient(180deg, #FFF3E8 0%, #FFE7D3 100%)",
          }}
        >
          <div className="max-w-[960px] mx-auto space-y-8">
            <div className="text-center space-y-2">
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.035em]">
                One-Time vs. Subscription
              </h2>
              <p className="font-body text-sm text-[#5C4B44]">
                Clear numbers, zero hidden clauses.
              </p>
            </div>

            <div className="rounded-[30px] bg-white shadow-[0_24px_56px_-18px_rgba(90,48,29,0.16)] overflow-hidden">
              <div
                className="grid grid-cols-12 text-[#FFF8F2] px-6 py-5 font-display font-bold text-sm"
                style={{
                  background: "linear-gradient(135deg, #2D1B18 0%, #4A2314 100%)",
                }}
              >
                <div className="col-span-6">Benefit</div>
                <div className="col-span-3 text-center">One-Time</div>
                <div className="col-span-3 text-center text-[#FFB86C]">Subscribe</div>
              </div>
              {COMPARISON_ROWS.map((row, idx) => (
                <div
                  key={row.feature}
                  className={`grid grid-cols-12 items-center px-6 py-4 text-sm ${
                    idx % 2 === 1 ? "bg-[#FFF9F4]" : "bg-white"
                  }`}
                >
                  <div className="col-span-6 font-body font-medium text-[#1E1210]">{row.feature}</div>
                  <div className="col-span-3 flex justify-center">
                    {row.once ? (
                      <Check className="w-5 h-5 text-[#C84D09]" />
                    ) : (
                      <X className="w-5 h-5 text-[#5C4B44]/40" />
                    )}
                  </div>
                  <div className="col-span-3 flex justify-center">
                    <Check className="w-5 h-5 text-[#C84D09]" strokeWidth={2.5} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqSection />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
