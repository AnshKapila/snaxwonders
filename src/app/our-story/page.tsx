"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { CRAFT_STEPS } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const OPA_RULES = [
  {
    title: "Real whole grain, never fillers",
    copy: "Start with clean whole jowar inspired by international countryside farm standards—never refined shortcuts disguised under loud flavours.",
  },
  {
    title: "Bake for a light puff",
    copy: "Gentle oven baking delivers big crunch and bold flavour without the heavy oil aftertaste of fried snacks.",
  },
  {
    title: "Print the truth up front",
    copy: "Every ingredient, allergen, and FSSAI certification stays readable in plain English.",
  },
];

export default function OurStoryPage() {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = CRAFT_STEPS[activeStep];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFE8D6] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        {/* Story Hero */}
        <section className="w-full bg-[#FFE8D6] pt-10 pb-16 px-4 sm:px-8 lg:px-16">
          <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md shadow-sm font-body font-semibold text-xs uppercase tracking-wider">
                Founded by Shiva Pawar &amp; Shama Pawar · International Farm Ethos
              </span>
              <h1 className="font-display font-extrabold text-[46px] sm:text-[66px] leading-[0.95] tracking-[-0.04em]">
                The Opa story behind every pouch.
              </h1>
              <p className="font-body text-base text-[#5C4B44] leading-relaxed max-w-xl">
                Founded and owned by Shiva Pawar and Shama Pawar under Opa A.H Food &amp; Beverage Pvt. Ltd., Snaxwonders began with a lesson from a grandfather figure (“Opa”) in Germany: respect everyday farm-to-table food, and it elevates your quality of life. That international countryside ethos guides every oven-baked Jowar Puff we make—light puff, big crunch, bold flavour.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative h-[380px] sm:h-[460px] rounded-[28px] overflow-hidden border border-[#1E1210] shadow-xl">
                <Image
                  src="/images/editorial/founders-kitchen.jpg"
                  alt="Snaxwonders founders Shiva and Shama Pawar in the tasting kitchen"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Opa's Rules */}
        <section className="w-full bg-[#FFF6EE] py-16 lg:py-24 px-4 sm:px-8 lg:px-16 border-y border-[#1E1210]/15">
          <div className="max-w-[1312px] mx-auto space-y-10">
            <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.035em]">
              Opa&apos;s Rules.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {OPA_RULES.map((rule, i) => (
                <div
                  key={rule.title}
                  className="rounded-[24px] bg-[#FFE8D6] border border-[#1E1210] p-7 space-y-3"
                >
                  <span className="font-display font-bold text-3xl text-[#147A3B]">0{i + 1}</span>
                  <h3 className="font-display font-bold text-2xl">{rule.title}</h3>
                  <p className="font-body text-sm text-[#5C4B44] leading-relaxed">{rule.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Behind-the-Scenes "How It's Made" State Switcher (BlendBar-inspired) */}
        <section className="w-full bg-[#F6F6F6] py-16 lg:py-24 px-4 sm:px-8 lg:px-16">
          <div className="max-w-[1312px] mx-auto space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.035em]">
                  Behind the Scenes: How It&apos;s Made.
                </h2>
                <p className="font-body text-sm text-[#5C4B44] mt-2">
                  Click through each stage of our oven-baking and freshness-sealing process.
                </p>
              </div>
              <div className="flex gap-2">
                {CRAFT_STEPS.map((s, idx) => (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`snax-btn px-4 py-2 rounded-full text-xs font-display font-bold border border-[#1E1210] cursor-pointer ${
                      activeStep === idx
                        ? "bg-[#1E1210] text-[#FFF6EE]"
                        : "bg-white text-[#1E1210]"
                    }`}
                  >
                    {s.num} · {s.title}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="rounded-[28px] border border-[#1E1210] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-colors duration-500"
              style={{ backgroundColor: currentStep.accent }}
            >
              <div className="lg:col-span-6 space-y-4">
                <span className="font-display font-bold text-7xl sm:text-8xl leading-none opacity-25">
                  {currentStep.num}
                </span>
                <h3 className="font-display font-bold text-3xl sm:text-4xl text-[#1E1210]">
                  {currentStep.title}
                </h3>
                <p className="font-body text-base text-[#1E1210]/90 leading-relaxed max-w-md">
                  {currentStep.desc}
                </p>
              </div>
              <div className="lg:col-span-6">
                <div className="relative h-[300px] sm:h-[360px] rounded-[20px] overflow-hidden border border-[#1E1210]">
                  <Image
                    src={currentStep.image}
                    alt={currentStep.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Compliance & CTAs */}
        <section className="w-full bg-[#1E1210] text-[#FFF6EE] py-16 px-4 sm:px-8 lg:px-16">
          <div className="max-w-[1312px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-[#82D943] text-xs font-body font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" /> FSSAI Certified · Country of Origin: India
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl">
                Ready to taste the crunch?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="snax-btn px-7 py-3.5 rounded-full bg-[#82D943] text-[#1E1210] font-body font-semibold text-sm"
              >
                Shop All Flavours →
              </Link>
              <Link
                href="/wholesale"
                className="snax-btn px-7 py-3.5 rounded-full border border-[#FFF6EE] text-[#FFF6EE] font-body font-semibold text-sm hover:bg-[#FFF6EE] hover:text-[#1E1210]"
              >
                Wholesale &amp; B2B
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
