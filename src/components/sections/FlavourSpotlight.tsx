"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
          <Link href={`/product/${current.slug}`} className="group inline-block">
            <h2 className="font-display font-extrabold text-[44px] sm:text-[60px] xl:text-[72px] leading-[0.95] tracking-[-0.04em] group-hover:underline underline-offset-4 decoration-2">
              {current.name}
            </h2>
          </Link>
          <p className="font-body text-sm sm:text-base max-w-[300px] leading-relaxed opacity-95">
            {current.tagline}
          </p>
        </div>

        {/* Center: Transparent Cutout Pouch (Links Directly to Product Page; Stationary Ground Shadow) */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center relative">
          <div
            className="absolute w-[300px] h-[300px] rounded-full pointer-events-none blur-2xl opacity-45"
            style={{
              background: "radial-gradient(circle, rgba(255,255,255,0.85) 0%, transparent 70%)",
            }}
          />
          <Link
            key={current.id}
            href={`/product/${current.slug}`}
            aria-label={`View ${current.name} product details`}
            className="relative z-10 block w-[230px] sm:w-[290px] lg:w-[320px] h-[320px] sm:h-[400px] lg:h-[440px] will-change-transform transition-transform duration-500 ease-out hover:-translate-y-2 hover:scale-[1.03] cursor-pointer"
          >
            <Image
              src={current.image}
              alt={`Snaxwonders ${current.name} ${current.line}`}
              fill
              sizes="(max-width: 768px) 260px, 340px"
              className="object-contain select-none pointer-events-none"
              style={{ filter: "drop-shadow(0 20px 24px rgba(30, 18, 16, 0.28))" }}
            />
          </Link>
          {/* Stationary Ground Shadow (Separated from hover transform so it never jitters) */}
          <div
            aria-hidden="true"
            className="w-[210px] sm:w-[260px] h-5 rounded-full bg-[#1E1210]/30 -mt-3 pointer-events-none"
            style={{ filter: "blur(9px)" }}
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
                className="snax-btn w-full h-[54px] rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm flex items-center justify-center gap-2 hover:bg-white hover:text-[#1E1210] cursor-pointer"
              >
                <span>Add to Cart — ₹{current.pouchPrice}</span>
                <ArrowUpRight className="w-4 h-4 snax-btn-icon-diag" />
              </button>

              {/* Direct Link to Product Page + Tertiary Nutrition Modal */}
              <div className="w-full flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <Link
                  href={`/product/${current.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-body font-semibold underline underline-offset-4 opacity-95 hover:opacity-100 py-1"
                >
                  <span>View full product</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => onOpenNutrition(current)}
                  className="inline-flex items-center gap-1.5 text-xs font-body font-semibold underline underline-offset-4 opacity-90 hover:opacity-100 active:scale-95 transition-all cursor-pointer py-1"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>Nutrition &amp; FSSAI</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Flavour Switcher (Green dots removed) */}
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
              className={`group inline-flex items-center px-5 py-2.5 rounded-full text-xs font-display font-bold uppercase tracking-wider backdrop-blur-md transition-all duration-300 active:scale-95 cursor-pointer ${
                active
                  ? "bg-[#1E1210] text-[#FFF8F2] scale-105"
                  : isLightInk
                  ? "bg-white/15 text-[#FFF8F2] border border-white/30 hover:bg-white/25 hover:-translate-y-0.5"
                  : "bg-white/55 text-[#1E1210] border border-white/80 hover:bg-white/80 hover:-translate-y-0.5"
              }`}
            >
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
