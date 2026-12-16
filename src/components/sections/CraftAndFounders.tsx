"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Flame, Sparkles, PackageCheck, Truck, Camera } from "lucide-react";
import { CRAFT_STEPS } from "@/data/products";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEP_ICONS = [Flame, Sparkles, PackageCheck, Truck];

export function CraftAndFounders() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Pinned #2 on Home — Smooth vertical-to-horizontal scroll choreography on desktop
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current;
        if (!track) return;

        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 128);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${Math.max(900, getScrollDistance() * 1.15)}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="craft-and-founders"
      ref={sectionRef}
      className="w-full bg-[#FFF6EE] py-16 lg:py-0 lg:min-h-screen flex items-center overflow-hidden border-t border-[#1E1210]/15"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-16">
        {/* Horizontal Track on Desktop / Clean Vertical Stack on Mobile */}
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-12 lg:w-max"
        >
          {/* Intro + 4 Process Steps Panel */}
          <div className="w-full lg:w-[740px] shrink-0">
            <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#1E1210]">
              03 / BEHIND THE SCENES
            </p>
            <h2 className="font-display font-bold text-[42px] sm:text-[56px] lg:text-[65px] leading-[0.98] tracking-[-0.04em] text-[#1E1210] mt-3">
              From grain to great crunch.
            </h2>
            <p className="font-body text-base text-[#1E1210] mt-4">
              Made in Delhi, in four simple steps. Inspired by Opa&apos;s respect for honest food.
            </p>

            <div className="w-full h-[1px] bg-[#1E1210] my-8" />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {CRAFT_STEPS.map((step, i) => {
                const Icon = STEP_ICONS[i];
                return (
                  <div key={step.num} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span
                        className="w-14 h-14 rounded-xl border border-[#1E1210] flex items-center justify-center"
                        style={{ backgroundColor: step.accent }}
                      >
                        <Icon className="w-6 h-6 text-[#1E1210]" strokeWidth={1.75} />
                      </span>
                      <span className="font-body font-semibold text-xs tracking-[1.35px] text-[#1E1210]">
                        {step.num}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-[23px] leading-tight text-[#1E1210]">
                        {step.title}
                      </h3>
                      <p className="font-body text-xs text-[#1E1210] mt-1">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="w-full h-[1px] bg-[#1E1210] mt-8" />
          </div>

          {/* Craft Detail Cards (Revealed Horizontally on Desktop Scroll) */}
          <div className="hidden lg:flex items-stretch gap-5 shrink-0">
            {CRAFT_STEPS.map((step) => (
              <div
                key={`detail-${step.num}`}
                className="w-[300px] rounded-[24px] bg-[#F6F6F6] border border-[#1E1210] p-6 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-4xl text-[#1E1210]">
                    {step.num}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#FFE8D6] border border-[#1E1210] text-[10px] font-body font-semibold uppercase tracking-wider">
                    Delhi Facility
                  </span>
                </div>
                <div className="mt-10 space-y-2">
                  <h3 className="font-display font-bold text-2xl text-[#1E1210]">{step.title}</h3>
                  <p className="font-body text-sm text-[#5C4B44] leading-relaxed">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Founders' Note Card (Matches Figma #FFE8D6 24px Card) */}
          <div className="w-full lg:w-[540px] shrink-0 rounded-[24px] bg-[#FFE8D6] border border-[#1E1210] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#1E1210]">
                A NOTE FROM THE FOUNDERS
              </p>
              <h3 className="font-display font-bold text-[34px] sm:text-[43px] leading-[1.08] tracking-[-0.03em] text-[#1E1210] mt-1.5">
                Why we made this.
              </h3>
              <div className="w-full h-[1px] bg-[#1E1210] my-4" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start my-2">
              {/* Real Founder Photo Slot */}
              <div className="sm:col-span-5 h-[200px] rounded-xl bg-[#FFF6EE] border border-dashed border-[#1E1210] flex flex-col items-center justify-center gap-2 text-center p-4">
                <Camera className="w-7 h-7 text-[#1E1210]" strokeWidth={1.6} />
                <span className="font-body font-semibold text-[10px] uppercase tracking-[0.9px] text-[#1E1210]">
                  Real Founder Photo
                </span>
                <span className="font-body text-[10px] text-[#5C4B44]">
                  Shiva &amp; Shama Pawar
                </span>
              </div>

              {/* Note & Signature */}
              <div className="sm:col-span-7 flex flex-col justify-between h-full space-y-5">
                <p className="font-body text-[14px] sm:text-[15px] leading-[1.6] text-[#1E1210]">
                  We wanted a snack that felt right at home next to a cup of chai—inspired by Opa&apos;s belief in honest everyday food. So we started with Indian jowar and oats, roasted them for crunch, and made flavours we reach for ourselves.
                </p>
                <div>
                  <div className="w-48 h-[1px] bg-[#1E1210]" />
                  <p className="font-body font-semibold text-[11px] uppercase tracking-[1.35px] text-[#1E1210] mt-2">
                    SHIVA &amp; SHAMA PAWAR · OPA A.H
                  </p>
                </div>
              </div>
            </div>

            {/* FSSAI Compliance Cue */}
            <div className="pt-4 mt-4 border-t border-[#1E1210] flex flex-wrap items-center gap-3">
              <span className="px-4 py-1.5 rounded-full bg-[#82D943] border border-[#1E1210] font-body font-semibold text-[11px] text-[#1E1210]">
                FSSAI
              </span>
              <span className="font-body text-xs text-[#1E1210]">
                Certified food compliance &amp; full Legal Metrology on every pack.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
