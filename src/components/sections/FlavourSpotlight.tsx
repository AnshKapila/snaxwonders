"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Info } from "lucide-react";
import { PRODUCTS, ProductSku } from "@/data/products";
import { useCart } from "@/components/CartContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface FlavourSpotlightProps {
  onOpenNutrition: (product: ProductSku) => void;
}

export function FlavourSpotlight({ onOpenNutrition }: FlavourSpotlightProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { addItem } = useCart();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=240%",
          pin: true,
          scrub: 0.4,
          onUpdate: (self) => {
            const idx = Math.min(PRODUCTS.length - 1, Math.floor(self.progress * PRODUCTS.length));
            setActiveIndex((prev) => (prev !== idx ? idx : prev));
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const current = PRODUCTS[activeIndex];
  const isLightInk = current.theme.ink === "#FFF6EE";

  return (
    <section
      id="flavour-spotlight"
      ref={sectionRef}
      className="relative w-full min-h-[680px] lg:h-screen flex flex-col justify-between overflow-hidden px-4 sm:px-8 lg:px-16 py-10 lg:py-12"
      style={{ color: current.theme.ink }}
    >
      {/* Full-Screen Environment Background Image + Flavour Color Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {PRODUCTS.map((sku, idx) => (
          <div
            key={sku.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={sku.environmentImage}
              alt={`${sku.name} ${sku.occasion} scene`}
              fill
              sizes="100vw"
              className="object-cover object-center scale-105"
            />
          </div>
        ))}
        {/* Rich Flavour Color Overlay */}
        <div
          className="absolute inset-0 transition-colors duration-500"
          style={{
            backgroundColor: current.theme.overlayBg,
            backdropFilter: "saturate(1.15)",
          }}
        />
      </div>

      {/* Top Clean Header (No section number) */}
      <div className="max-w-[1312px] w-full mx-auto relative z-20 flex items-center justify-between text-xs font-body font-semibold uppercase tracking-[1.25px]">
        <span>FLAVOUR SPOTLIGHT</span>
        <span>THE {current.line.toUpperCase()} SERIES</span>
      </div>

      {/* Giant Watermark Behind Pouch */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
      >
        <span
          className="font-display font-bold text-[88px] sm:text-[140px] lg:text-[174px] leading-none tracking-[-0.055em] uppercase whitespace-nowrap transition-all duration-500"
          style={{ color: current.theme.ink, opacity: 0.14 }}
        >
          {current.name}
        </span>
      </div>

      {/* Main 3-Column Stage */}
      <div className="max-w-[1312px] w-full mx-auto relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-8">
        {/* Left: Occasion + Title + Tagline */}
        <div className="lg:col-span-4 flex flex-col items-start space-y-4">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md text-[#1E1210] border border-white/90 shadow-md font-body font-semibold text-[11px] uppercase tracking-[0.8px]">
            {current.occasion}
          </span>
          <h2 className="font-display font-extrabold text-[44px] sm:text-[60px] xl:text-[72px] leading-[0.95] tracking-[-0.04em]">
            {current.name}
          </h2>
          <p className="font-body text-sm sm:text-base max-w-[300px] leading-relaxed opacity-95">
            {current.tagline}
          </p>
        </div>

        {/* Center: Actual Pouch with Studio Spotlight Halo */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center relative">
          <div
            className="absolute w-[310px] h-[310px] rounded-full pointer-events-none blur-2xl opacity-55"
            style={{
              background: "radial-gradient(circle, rgba(255,255,255,0.9) 0%, transparent 70%)",
            }}
          />
          <div
            key={current.id}
            className="snax-tab-active relative w-[220px] sm:w-[275px] lg:w-[307px] h-[310px] sm:h-[390px] lg:h-[434px] rounded-2xl overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.45)] hover:scale-[1.04] transition-transform duration-500"
            style={{ transform: "rotate(3deg)" }}
          >
            <Image
              src={current.image}
              alt={`Snaxwonders ${current.name} ${current.line}`}
              fill
              sizes="(max-width: 768px) 240px, 310px"
              className="object-cover"
            />
          </div>
          <div
            className="w-[240px] sm:w-[310px] h-6 rounded-full bg-[#1E1210]/30 -mt-2 pointer-events-none"
            style={{ filter: "blur(8px)" }}
          />
        </div>

        {/* Right: Ways to Eat It (NO line above) + Primary Add to Cart + Tertiary Nutrition */}
        <div className="lg:col-span-4 flex flex-col items-start lg:items-end">
          <div className="w-full max-w-[295px] space-y-4">
            <p className="font-body font-semibold text-[11px] uppercase tracking-[1.3px] opacity-90">
              WAYS TO EAT IT
            </p>
            <ul className="space-y-2 font-body text-[14px] leading-relaxed">
              <li>
                <strong className="font-display mr-1.5">•</strong>
                {current.waysToEat[0]}
              </li>
              <li>
                <strong className="font-display mr-1.5">•</strong>
                {current.waysToEat[1]}
              </li>
            </ul>

            <div className="flex flex-col items-start gap-3 pt-3">
              {/* Primary Style Add to Cart Button */}
              <button
                type="button"
                onClick={() =>
                  addItem({
                    key: `${current.id}-pouch`,
                    id: current.id,
                    name: current.name,
                    unit: "pouch",
                    unitPrice: current.pouchPrice,
                    image: current.image,
                  })
                }
                className="snax-btn w-full h-[54px] rounded-full bg-gradient-to-br from-[#2B1A17] to-[#140A08] text-[#FFF8F2] font-body font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.5)] hover:from-white hover:to-[#FFF8F2] hover:text-[#1E1210] cursor-pointer"
              >
                <span>Add to Cart — ₹{current.pouchPrice}</span>
                <ArrowUpRight className="w-4 h-4 snax-btn-icon-diag" />
              </button>

              {/* Tertiary Small Nutrition & FSSAI Button */}
              <button
                type="button"
                onClick={() => onOpenNutrition(current)}
                className="inline-flex items-center gap-1.5 text-xs font-body font-semibold underline underline-offset-4 opacity-90 hover:opacity-100 active:scale-95 transition-all cursor-pointer py-1"
              >
                <Info className="w-3.5 h-3.5" />
                <span>Nutrition &amp; FSSAI details</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Flavour Switcher with Tactile Pop & Active Indicator */}
      <div className="max-w-[1312px] w-full mx-auto relative z-20 flex flex-wrap items-center justify-center gap-2.5 pt-4">
        {PRODUCTS.map((sku, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={sku.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={active}
              aria-label={`Show ${sku.name}`}
              className={`group inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-display font-bold uppercase tracking-wider backdrop-blur-md transition-all duration-300 active:scale-90 cursor-pointer ${
                active
                  ? "snax-tab-active bg-[#1E1210] text-[#FFF8F2] shadow-[0_10px_24px_-6px_rgba(0,0,0,0.45)] scale-105"
                  : isLightInk
                  ? "bg-white/15 text-[#FFF8F2] border border-white/30 hover:bg-white/25 hover:-translate-y-0.5"
                  : "bg-white/55 text-[#1E1210] border border-white/80 hover:bg-white/80 hover:-translate-y-0.5"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full transition-transform duration-300 ${
                  active ? "scale-125 bg-[#82D943]" : "scale-75 bg-current opacity-60"
                }`}
              />
              <span>
                {idx + 1} · {sku.name.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
