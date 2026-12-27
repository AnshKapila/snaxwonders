"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CRAFT_STEPS } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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
          end: "+=240%",
          pin: true,
          scrub: true,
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
        {/* Story Hero — Content Master v2.0 Page 03 (Opa Axel Legacy) */}
        <section
          className="w-full pt-12 pb-16 px-4 sm:px-8 lg:px-16"
          style={{
            background:
              "radial-gradient(circle at 80% 18%, rgba(255, 190, 128, 0.42), transparent 46%), linear-gradient(180deg, #FFF8F2 0%, #FFE8D4 100%)",
          }}
        >
          <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
                A Family Legacy · A Fresh Beginning
              </p>
              <h1 className="font-display font-extrabold text-[42px] sm:text-[54px] xl:text-[64px] leading-[0.96] tracking-[-0.04em]">
                A familiar grain, a whole new possibility.
              </h1>
              <p className="font-body text-base text-[#5C4B44] leading-relaxed max-w-xl">
                Snaxwonders began with a simple question at Opa A.H. Food &amp; Beverage Pvt. Ltd.: what would make someone reach for jowar when they felt like opening a packet of chips? For founders <strong>Shiva Pawar and Shama Pawar</strong>, the answer began with taste. The snack had to be airy, crisp, easy to enjoy and worth coming back for.
              </p>
              <p className="font-body text-base text-[#5C4B44] leading-relaxed max-w-xl">
                Our company name carries a personal meaning. The initials <strong>A.H.</strong> honour <strong>Axel Haensel</strong>, remembered by the family as <strong>Opa Axel</strong>. Snaxwonders is a way to carry that family inspiration forward while building a snack brand with an identity of its own—starting from our initial market in East Delhi.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative h-[380px] sm:h-[460px] rounded-[32px] overflow-hidden shadow-[0_28px_60px_-20px_rgba(90,48,29,0.28)]">
                <Image
                  src="/images/editorial/opa-axel-2d.jpg"
                  alt="2D illustration of Opa Axel holding golden jowar grain stalks in front of countryside fields"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Meet Our Founders + Mission & Vision + Values (PDF Page 03) */}
        <section
          className="w-full py-16 lg:py-24 px-4 sm:px-8 lg:px-16"
          style={{
            background: "linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)",
          }}
        >
          <div className="max-w-[1312px] mx-auto space-y-10">
            <div className="rounded-[28px] bg-white p-7 sm:p-10 shadow-[0_18px_42px_-18px_rgba(90,48,29,0.14)] grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5">
                <div className="relative w-full aspect-[4/3] rounded-[22px] overflow-hidden shadow-lg">
                  <Image
                    src="/images/editorial/founders-couple.jpg"
                    alt="Shiva Pawar and Shama Pawar — Founders and Directors of Opa A.H. Food & Beverage Pvt. Ltd."
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-7 space-y-3">
                <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
                  Meet Our Founders
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1E1210]">
                  Shiva Pawar &amp; Shama Pawar
                </h2>
                <p className="font-body text-sm sm:text-base text-[#5C4B44] max-w-2xl leading-relaxed">
                  Founders and Directors, Opa A.H. Food &amp; Beverage Pvt. Ltd. Together, Shiva and Shama share an ambition to make familiar Indian grains appealing in fresh, flavourful snack formats.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-[28px] bg-white p-8 shadow-[0_18px_42px_-18px_rgba(90,48,29,0.14)] space-y-3">
                <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
                  Our Mission
                </p>
                <h3 className="font-display font-extrabold text-3xl text-[#1E1210]">
                  Everyday snacking, reimagined.
                </h3>
                <p className="font-body text-sm sm:text-base text-[#5C4B44] leading-relaxed">
                  To transform familiar Indian grains into delicious, accessible snacks through distinct flavours, enjoyable textures and convenient formats.
                </p>
              </div>

              <div className="rounded-[28px] bg-[#FFF2E6] p-8 space-y-3">
                <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
                  Our Vision
                </p>
                <h3 className="font-display font-extrabold text-3xl text-[#1E1210]">
                  Indian grains. Wider possibilities.
                </h3>
                <p className="font-body text-sm sm:text-base text-[#5C4B44] leading-relaxed">
                  To build a loved Indian millet-led snack brand, expanding through trusted partnerships and developing new ways to bring familiar grains into modern snacking.
                </p>
              </div>
            </div>

            {/* Our Values */}
            <div
              className="rounded-[28px] p-8 sm:p-10 text-[#FFF8F2] flex flex-col md:flex-row md:items-center justify-between gap-6"
              style={{ background: "linear-gradient(135deg, #2D1B18 0%, #173B2D 100%)" }}
            >
              <div className="space-y-2">
                <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#FFB86C]">
                  Our Values
                </p>
                <h3 className="font-display font-extrabold text-3xl sm:text-4xl">
                  Taste. Roots. Accessibility.
                </h3>
                <p className="font-body text-sm sm:text-base text-[#FFF8F2]/85 max-w-xl">
                  Start with taste, respect the grain that inspires us, and make the snack easy to discover and enjoy.
                </p>
              </div>
              <Link
                href="/shop"
                className="snax-btn px-7 py-3.5 rounded-full bg-white text-[#1E1210] font-body font-semibold text-sm shrink-0"
              >
                Explore Our Jowar Puffs
              </Link>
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
                      <span className="inline-block px-3.5 py-1 rounded-full bg-white/85 font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#9A3A08]">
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
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
