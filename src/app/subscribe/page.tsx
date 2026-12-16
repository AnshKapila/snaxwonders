"use client";

import React from "react";
import { Check, X } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { SubscribeSection } from "@/components/sections/SubscribeSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const COMPARISON_ROWS = [
  { feature: "15%–20% automatic savings", once: false, sub: true },
  { feature: "Whole single-flavour boxes", once: true, sub: true },
  { feature: "Priority fresh-roast dispatch", once: false, sub: true },
  { feature: "Swap flavours before renewal", once: false, sub: true },
  { feature: "Pause, skip, or cancel anytime", once: false, sub: true },
];

export default function SubscribePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFE8D6] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="w-full bg-[#FFE8D6] pt-10 pb-14 px-4 sm:px-8 lg:px-16">
          <div className="max-w-[1312px] mx-auto space-y-6">
            <h1 className="font-display font-bold text-[48px] sm:text-[68px] leading-[0.95] tracking-[-0.04em] text-[#1E1210] max-w-3xl">
              Subscribe once. Crunch every month.
            </h1>
            <p className="font-body text-base sm:text-lg text-[#5C4B44] max-w-2xl leading-relaxed">
              Pick your box count and flavours—we roast fresh batches and ship them automatically to your doorstep until you pause or cancel.
            </p>

            {/* 3-Step Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
              {[
                { step: "01", title: "Choose your boxes", copy: "Select Starter (3), Regular (5), or Family Stock-Up (8) whole single-flavour boxes." },
                { step: "02", title: "Pick your schedule", copy: "Monthly delivery by default, or every 2 weeks for busy households and desks." },
                { step: "03", title: "Manage anytime", copy: "Swap flavours, skip a delivery, or cancel in two clicks—zero lock-in." },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl bg-[#FFF6EE] border border-[#1E1210] p-6 space-y-2"
                >
                  <span className="font-display font-bold text-3xl text-[#147A3B]">{s.step}</span>
                  <h2 className="font-display font-bold text-xl">{s.title}</h2>
                  <p className="font-body text-sm text-[#5C4B44]">{s.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Plan Cards */}
        <SubscribeSection />

        {/* Side-by-Side Comparison */}
        <section className="w-full bg-[#FFE8D6] py-16 lg:py-24 px-4 sm:px-8 lg:px-16 border-t border-[#1E1210]/15">
          <div className="max-w-[960px] mx-auto space-y-8">
            <div className="text-center space-y-2">
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.035em]">
                One-Time vs. Subscription
              </h2>
              <p className="font-body text-sm text-[#5C4B44]">
                Clear numbers, zero hidden clauses.
              </p>
            </div>

            <div className="rounded-[24px] bg-white border border-[#1E1210] overflow-hidden">
              <div className="grid grid-cols-12 bg-[#1E1210] text-[#FFF6EE] px-6 py-4 font-display font-bold text-sm">
                <div className="col-span-6">Benefit</div>
                <div className="col-span-3 text-center">One-Time</div>
                <div className="col-span-3 text-center text-[#82D943]">Subscribe</div>
              </div>
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-12 items-center px-6 py-4 border-b border-[#1E1210]/15 last:border-none text-sm"
                >
                  <div className="col-span-6 font-body font-medium">{row.feature}</div>
                  <div className="col-span-3 flex justify-center">
                    {row.once ? (
                      <Check className="w-5 h-5 text-[#147A3B]" />
                    ) : (
                      <X className="w-5 h-5 text-[#5C4B44]/45" />
                    )}
                  </div>
                  <div className="col-span-3 flex justify-center">
                    <Check className="w-5 h-5 text-[#147A3B]" strokeWidth={2.5} />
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
