"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ShieldCheck } from "lucide-react";
import { CRAFT_STEPS } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

const STEP_GRADIENTS = [
  "linear-gradient(140deg, #FFF5E8 0%, #FFE2C4 100%)",
  "linear-gradient(140deg, #FFEBD6 0%, #FFCFA1 100%)",
  "linear-gradient(140deg, #FFF2EA 0%, #FFD6C8 100%)",
  "linear-gradient(140deg, #FFF6EB 0%, #FFE4B8 100%)",
];

export default function OurStoryPage() {
  const cubeSectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: cubeSectionRef.current,
          start: "top top",
          end: "+=280%",
          pin: true,
          scrub: 0.4,
          onUpdate: (self) => {
            const idx = Math.min(CRAFT_STEPS.length - 1, Math.floor(self.progress * CRAFT_STEPS.length));
            setActiveStep((prev) => (prev !== idx ? idx : prev));
          },
        });
      });
    },
    { scope: cubeSectionRef }
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        {/* Story Hero (Outline-Free v3.0, International Farm Ethos + Founders) */}
        <section
          className="w-full pt-12 pb-16 px-4 sm:px-8 lg:px-16"
          style={{
            background:
              "radial-gradient(circle at 80% 18%, rgba(255, 190, 128, 0.42), transparent 46%), linear-gradient(180deg, #FFF8F2 0%, #FFE8D4 100%)",
          }}
        >
          <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-md shadow-sm font-body font-semibold text-xs uppercase tracking-wider text-[#9A3A08]">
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
              <div className="relative h-[380px] sm:h-[460px] rounded-[32px] overflow-hidden shadow-[0_28px_60px_-20px_rgba(90,48,29,0.28)]">
                <Image
                  src="/images/editorial/founders-kitchen.jpg"
                  alt="Golden international countryside grain farm inspiring Shiva and Shama Pawar"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Opa's Rules (Color-Separated Soft Tonal Cards, Zero Black Strokes) */}
        <section
          className="w-full py-16 lg:py-24 px-4 sm:px-8 lg:px-16"
          style={{
            background: "linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)",
          }}
        >
          <div className="max-w-[1312px] mx-auto space-y-10">
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.035em]">
              Opa&apos;s Rules.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {OPA_RULES.map((rule, i) => (
                <div
                  key={rule.title}
                  className="rounded-[28px] bg-white shadow-[0_18px_42px_-18px_rgba(90,48,29,0.14)] p-8 space-y-3"
                >
                  <span className="font-display font-extrabold text-3xl text-[#C84D09]">0{i + 1}</span>
                  <h3 className="font-display font-bold text-2xl">{rule.title}</h3>
                  <p className="font-body text-sm text-[#5C4B44] leading-relaxed">{rule.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pinned Self-Scrolling 3D Cube / Flip "Behind the Scenes: How It's Made" */}
        <section
          ref={cubeSectionRef}
          className="relative w-full min-h-[700px] lg:h-screen flex flex-col justify-center py-16 px-4 sm:px-8 lg:px-16 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, rgba(255, 184, 118, 0.35), transparent 50%), linear-gradient(180deg, #FFF4EA 0%, #FFE6D0 100%)",
          }}
        >
          <div className="max-w-[1312px] w-full mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
                  Scroll to Flip Through Every Stage
                </p>
                <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.035em] mt-1">
                  Behind the Scenes: How It&apos;s Made.
                </h2>
              </div>

              {/* Clean Progress Indicators (Clickable Fallback for Mobile / Quick Jump) */}
              <div className="flex items-center gap-2">
                {CRAFT_STEPS.map((s, idx) => (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    aria-label={`Jump to ${s.tag}`}
                    className={`h-2.5 rounded-full transition-all duration-400 cursor-pointer ${
                      activeStep === idx
                        ? "w-10 bg-[#C84D09]"
                        : "w-2.5 bg-[#1E1210]/20 hover:bg-[#1E1210]/40"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 3D Perspective Cube-Flip Stage */}
            <div
              className="relative w-full h-[500px] sm:h-[460px] lg:h-[440px]"
              style={{ perspective: "1400px" }}
            >
              {CRAFT_STEPS.map((step, idx) => {
                const isActive = idx === activeStep;
                const isBefore = idx < activeStep;
                const rotateX = isActive ? 0 : isBefore ? 78 : -78;
                const translateY = isActive ? 0 : isBefore ? -48 : 48;
                const scale = isActive ? 1 : 0.92;

                return (
                  <article
                    key={step.num}
                    aria-hidden={!isActive}
                    className="absolute inset-0 rounded-[34px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_32px_70px_-22px_rgba(90,48,29,0.22)] transition-all duration-700"
                    style={{
                      background: STEP_GRADIENTS[idx % STEP_GRADIENTS.length],
                      transform: `translateY(${translateY}px) rotateX(${rotateX}deg) scale(${scale})`,
                      opacity: isActive ? 1 : 0,
                      pointerEvents: isActive ? "auto" : "none",
                      transformStyle: "preserve-3d",
                      transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <div className="lg:col-span-6 space-y-4">
                      <span className="inline-block px-3.5 py-1 rounded-full bg-white/80 font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#9A3A08]">
                        {step.num} · {step.tag}
                      </span>
                      <h3 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.02] tracking-[-0.03em] text-[#1E1210]">
                        {step.title}
                      </h3>
                      <p className="font-body text-sm sm:text-base text-[#5C4B44] leading-relaxed max-w-md">
                        {step.desc}
                      </p>
                    </div>
                    <div className="lg:col-span-6">
                      <div className="relative h-[200px] sm:h-[260px] lg:h-[340px] rounded-[24px] overflow-hidden shadow-xl">
                        <Image
                          src={step.image}
                          alt={step.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 45vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Compliance & CTAs (Warm Espresso-Terracotta Gradient, Non-Green Primary) */}
        <section
          className="w-full text-[#FFF8F2] py-16 px-4 sm:px-8 lg:px-16"
          style={{
            background: "linear-gradient(135deg, #2D1B18 0%, #160C0A 60%, #4A2314 100%)",
          }}
        >
          <div className="max-w-[1312px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-[#FFB86C] text-xs font-body font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" /> FSSAI Certified · Opa A.H Food &amp; Beverage Pvt. Ltd.
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl">
                Ready to taste the baked crunch?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="snax-btn px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FF9A3C] to-[#FF7A21] text-[#1E1210] font-body font-semibold text-sm shadow-lg"
              >
                Shop All Flavours →
              </Link>
              <Link
                href="/wholesale"
                className="snax-btn px-7 py-3.5 rounded-full bg-white/12 backdrop-blur-md text-[#FFF8F2] font-body font-semibold text-sm hover:bg-white hover:text-[#1E1210]"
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
