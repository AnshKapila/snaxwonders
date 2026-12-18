"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CRAFT_STEPS } from "@/data/products";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CraftBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current;
        if (!track || !sectionRef.current) return;

        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 128);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${Math.max(1200, getScrollDistance() * 1.15)}`,
            pin: true,
            scrub: 0.65,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${Math.max(0.15, self.progress)})`;
              }
            },
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="craft"
      className="relative w-full min-h-[680px] lg:h-screen bg-[#190F0D] text-[#FFF8F2] overflow-hidden flex flex-col justify-between py-14 lg:py-16"
    >
      {/* Subtle Ambient Warm Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/3 w-[560px] h-[560px] rounded-full opacity-25 blur-3xl"
        style={{
          background: "radial-gradient(circle, #FF9436 0%, transparent 70%)",
        }}
      />

      {/* Top Editorial Header */}
      <div className="relative z-10 max-w-[1312px] w-full mx-auto px-4 sm:px-8 lg:px-16 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="font-display font-extrabold text-[40px] sm:text-[54px] lg:text-[64px] leading-[0.96] tracking-[-0.04em] text-[#FFF8F2]">
            From farm grain to baked crunch.
          </h2>
        </div>
        <p className="font-body text-sm sm:text-base text-[#FFF8F2]/75 max-w-md leading-relaxed">
          Inspired by international countryside farm traditions—scroll to see how whole jowar is gently oven-baked into a light puff with bold flavour.
        </p>
      </div>

      {/* Horizontal Image-Led Track (Vertical Scroll Moves Rightwards on Desktop; Swipeable on Mobile) */}
      <div className="relative z-10 w-full my-auto py-8 overflow-x-auto lg:overflow-visible no-scrollbar">
        <div
          ref={trackRef}
          className="flex gap-6 px-4 sm:px-8 lg:px-16 w-max items-stretch will-change-transform"
        >
          {CRAFT_STEPS.map((step) => (
            <article
              key={step.tag}
              className="group relative w-[86vw] sm:w-[560px] lg:w-[760px] h-[390px] sm:h-[430px] lg:h-[460px] rounded-[34px] overflow-hidden shrink-0 flex flex-col sm:flex-row items-center justify-between gap-6 p-7 sm:p-10 border border-white/15 shadow-[0_32px_70px_-20px_rgba(0,0,0,0.65)]"
            >
              {/* Full-Bleed Atmospheric Background Photo */}
              <Image
                src={step.image}
                alt={step.title}
                fill
                sizes="(max-width: 768px) 90vw, 760px"
                className="object-cover scale-105 transition-transform duration-700 group-hover:scale-110"
              />
              {/* Warm Cinematic Vignette */}
              <div
                className="absolute inset-0 z-0"
                style={{
                  background:
                    "linear-gradient(102deg, rgba(22,12,10,0.88) 0%, rgba(22,12,10,0.62) 55%, rgba(22,12,10,0.34) 100%)",
                }}
              />

              {/* Left Copy Overlay */}
              <div className="relative z-10 max-w-[380px] space-y-4">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#82D943]/20 border border-[#82D943]/55 backdrop-blur-md text-[#C2FA96] font-body font-semibold text-[11px] uppercase tracking-[0.12em]">
                  {step.tag}
                </span>
                <h3 className="font-display font-extrabold text-[28px] sm:text-[36px] leading-[1.04] tracking-[-0.03em] text-[#FFF8F2]">
                  {step.title}
                </h3>
                <p className="font-body text-sm sm:text-[15px] leading-relaxed text-[#FFF8F2]/85">
                  {step.desc}
                </p>
              </div>

              {/* Right Circular Focal Photo Medallion */}
              <div className="relative z-10 hidden sm:block w-[200px] lg:w-[236px] h-[200px] lg:h-[236px] rounded-full overflow-hidden shrink-0 border-[3px] border-white/80 shadow-[0_24px_52px_rgba(0,0,0,0.5),0_0_36px_rgba(130,217,67,0.22)] transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2">
                <Image
                  src={step.image}
                  alt={`${step.tag} close-up`}
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom Slim Horizontal Progress Line */}
      <div className="relative z-10 max-w-[1312px] w-full mx-auto px-4 sm:px-8 lg:px-16">
        <div className="w-full h-1 rounded-full bg-white/15 overflow-hidden">
          <div
            ref={progressRef}
            className="h-full w-full origin-left rounded-full"
            style={{
              transform: "scaleX(0.22)",
              background: "linear-gradient(90deg, #82D943 0%, #FFD26A 100%)",
              boxShadow: "0 0 12px rgba(130, 217, 67, 0.7)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
