"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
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
      // Pinned #1 on Home — Desktop scroll scrub across all 4 flavours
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
      className="relative w-full min-h-[655px] lg:h-screen flex flex-col justify-between overflow-hidden transition-colors duration-500 px-4 sm:px-8 lg:px-16 py-10 lg:py-12"
      style={{
        background: current.theme.spotlight,
        color: current.theme.ink,
      }}
    >
      {/* Top Rule & Section Index */}
      <div className="max-w-[1312px] w-full mx-auto relative z-20">
        <div className="flex items-center justify-between text-xs font-body font-semibold uppercase tracking-[1.25px]">
          <span>{current.index} / 04 — FLAVOUR SPOTLIGHT</span>
          <span>THE {current.line.toUpperCase()} SERIES</span>
        </div>
        <div
          className="w-full h-[1px] mt-4"
          style={{ backgroundColor: current.theme.ink, opacity: 0.85 }}
        />
      </div>

      {/* Giant Watermark Behind Pouch */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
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
          <span className="inline-flex items-center px-5 py-1.5 rounded-full bg-[#FFF6EE] text-[#1E1210] border border-[#1E1210] font-body font-semibold text-[11px] uppercase tracking-[0.8px]">
            {current.occasion}
          </span>
          <h2 className="font-display font-bold text-[44px] sm:text-[60px] xl:text-[72px] leading-[0.95] tracking-[-0.04em]">
            {current.name}
          </h2>
          <p className="font-body text-sm sm:text-base max-w-[290px] leading-relaxed opacity-90">
            {current.tagline}
          </p>
        </div>

        {/* Center: Actual Pouch (CSS 3D Tilt) */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center relative">
          <div
            key={current.id}
            className="relative w-[220px] sm:w-[275px] lg:w-[307px] h-[310px] sm:h-[390px] lg:h-[434px] rounded-2xl overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-[1.03]"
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
            className="w-[240px] sm:w-[310px] h-6 rounded-full bg-[#1E1210]/25 -mt-2 pointer-events-none"
            style={{ filter: "blur(8px)" }}
          />
        </div>

        {/* Right: Ways to Eat It + Nutrition Modal + Add to Cart */}
        <div className="lg:col-span-4 flex flex-col items-start lg:items-end">
          <div className="w-full max-w-[295px] space-y-4">
            <div
              className="w-full h-[1px]"
              style={{ backgroundColor: current.theme.ink, opacity: 0.85 }}
            />
            <p className="font-body font-semibold text-[11px] uppercase tracking-[1.3px]">
              WAYS TO EAT IT
            </p>
            <ul className="space-y-1.5 font-body text-[13px] leading-relaxed">
              <li>
                <strong className="font-display mr-1.5">01</strong>
                {current.waysToEat[0]}
              </li>
              <li>
                <strong className="font-display mr-1.5">02</strong>
                {current.waysToEat[1]}
              </li>
            </ul>

            <div className="flex flex-col gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenNutrition(current)}
                className="w-full h-[44px] rounded-full bg-[#1E1210] text-[#FFF6EE] font-body font-semibold text-[13px] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span aria-hidden="true">ⓘ</span> Nutrition &amp; FSSAI
              </button>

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
                className="w-full h-[50px] rounded-full bg-[#FFF6EE] text-[#1E1210] border border-[#1E1210] font-body font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#1E1210] hover:text-[#FFF6EE] transition-colors cursor-pointer"
              >
                <span>Add to Cart — ₹{current.pouchPrice}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Dots & Flavour Jump Controls */}
      <div className="max-w-[1312px] w-full mx-auto relative z-20 flex flex-wrap items-center justify-center gap-3 pt-4">
        {PRODUCTS.map((sku, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={sku.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ${sku.name}`}
              className={`px-3.5 py-1.5 rounded-full text-xs font-display font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                active
                  ? "bg-[#1E1210] text-[#FFF6EE] border-[#1E1210]"
                  : isLightInk
                  ? "bg-transparent text-[#FFF6EE] border-[#FFF6EE]/60 hover:border-[#FFF6EE]"
                  : "bg-transparent text-[#1E1210] border-[#1E1210]/50 hover:border-[#1E1210]"
              }`}
            >
              {sku.index} · {sku.name.split(" ")[0]}
            </button>
          );
        })}
      </div>
    </section>
  );
}
