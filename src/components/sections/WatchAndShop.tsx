"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Eye } from "lucide-react";
import { PRODUCTS, ProductSku } from "@/data/products";
import { useCart } from "@/components/CartContext";
import { PuffConfettiBurst } from "@/components/PuffConfettiBurst";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface WatchAndShopProps {
  onOpenNutrition: (product: ProductSku) => void;
}

export function WatchAndShop({ onOpenNutrition }: WatchAndShopProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const { addItem } = useCart();
  const [units, setUnits] = useState<Record<string, "pouch" | "box">>(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, "pouch"]))
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".shop-card-reveal", {
          y: 36,
          opacity: 0,
          duration: 0.72,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const setUnit = (id: string, unit: "pouch" | "box") => {
    setUnits((prev) => ({ ...prev, [id]: unit }));
  };

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.innerWidth < 1024) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 12;
    const rotX = (0.5 - py) * 10;
    card.style.transform = `perspective(950px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    card.style.setProperty("--mx", `${px * 100}%`);
    card.style.setProperty("--my", `${py * 100}%`);
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <section
      ref={sectionRef}
      id="watch-and-shop"
      className="w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16"
      style={{
        background: "linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-[#1E1210]/10">
          <div>
            <h2 className="font-display font-extrabold text-[40px] sm:text-[54px] lg:text-[64px] leading-[0.98] tracking-[-0.04em] text-[#1E1210]">
              Three flavours. Find your kind of crunch.
            </h2>
          </div>
          <p className="font-body text-base text-[#5C4B44] max-w-[440px] leading-relaxed">
            From creamy and familiar to cheesy and herby or bright and tangy—there&apos;s a 20 g · ₹15 Snaxwonders flavour for your mood.
          </p>
        </div>

        {/* 3-Column Dimensional 3D Tilt Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-10">
          {PRODUCTS.map((sku) => {
            const unit = units[sku.id] ?? "pouch";
            const price = unit === "pouch" ? sku.pouchPrice : sku.boxPrice;

            return (
              <article
                key={sku.id}
                onClick={() => router.push(`/product/${sku.slug}`)}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                className="shop-card-reveal snax-card bg-white rounded-[28px] overflow-hidden flex flex-col cursor-pointer"
              >
                {/* Radiant Studio Flavour Stage */}
                <div
                  className="relative h-[285px] flex items-center justify-center overflow-hidden"
                  style={{ background: sku.theme.cardGradient }}
                >
                  {/* Cursor Hover Glow BEHIND the packet (z-[5] < pouch z-10) */}
                  <div className="snax-card-glare z-[5]" />
                  <div className="w-[220px] h-[220px] rounded-full bg-white/30 blur-xl absolute pointer-events-none z-[4]" />

                  {/* Real Jowar & Puff Radial Confetti Burst BEHIND packet (z-[6]) */}
                  <PuffConfettiBurst />

                  {/* Simple Non-White Founder's Pick Tag */}
                  {sku.isFoundersPick && (
                    <span className="absolute top-4 left-4 z-30 px-3 py-1 rounded-md bg-[#1E1210]/85 text-[#FFF8F2] font-body font-semibold text-[10px] tracking-wide uppercase">
                      Founder&apos;s Pick
                    </span>
                  )}

                  {/* Top-Right Hover-Expanding Eye Nutrition Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenNutrition(sku);
                    }}
                    aria-label={`View nutrition for ${sku.name}`}
                    className="group/eye absolute top-4 right-4 z-30 h-9 px-2.5 rounded-full bg-[#1E1210]/80 text-[#FFF8F2] flex items-center gap-0 hover:gap-2 hover:px-3.5 transition-all duration-300 cursor-pointer"
                  >
                    <Eye className="w-4 h-4 shrink-0" />
                    <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover/eye:max-w-[90px] transition-all duration-300 font-body font-semibold text-[11px]">
                      Nutrition
                    </span>
                  </button>

                  <div className="snax-card-pouch relative z-10 w-[176px] h-[232px]">
                    <Image
                      src={sku.image}
                      alt={`Snaxwonders ${sku.name} ${sku.line}`}
                      fill
                      sizes="(max-width: 640px) 190px, 180px"
                      className="object-contain"
                    />
                  </div>

                  {/* Subscribe & Save Chip */}
                  <span className="absolute bottom-3 left-3.5 z-30 px-2.5 py-1 rounded-full bg-white/90 text-[#147A3B] font-body font-semibold text-[10px]">
                    Subscribe &amp; save 15%
                  </span>
                </div>

                {/* Seamless Elevated Clean White Bottom Bar */}
                <div className="bg-white p-5 flex-1 flex flex-col justify-between gap-4">
                  {/* Top Row: Flavour Name (Left) + Pouch/Box Toggle (Right, replacing Nutrition) */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-body font-semibold text-[10px] uppercase tracking-[0.12em] text-[#5C4B44]">
                        {sku.line}
                      </p>
                      <h3 className="font-display font-bold text-[22px] leading-tight tracking-[-0.02em] text-[#1E1210] mt-1">
                        {sku.name}
                      </h3>
                    </div>

                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center p-1 rounded-full bg-[#FFF3E8] shrink-0"
                    >
                      <button
                        type="button"
                        onClick={() => setUnit(sku.id, "pouch")}
                        className={`px-3 py-1 rounded-full font-body font-semibold text-[11px] transition-all cursor-pointer ${
                          unit === "pouch"
                            ? "bg-white text-[#1E1210]"
                            : "text-[#5C4B44] hover:text-[#1E1210]"
                        }`}
                      >
                        Pouch
                      </button>
                      <button
                        type="button"
                        onClick={() => setUnit(sku.id, "box")}
                        className={`px-3 py-1 rounded-full font-body font-semibold text-[11px] transition-all cursor-pointer ${
                          unit === "box"
                            ? "bg-white text-[#1E1210]"
                            : "text-[#5C4B44] hover:text-[#1E1210]"
                        }`}
                      >
                        Box
                      </button>
                    </div>
                  </div>

                  {/* Price cleanly on the left */}
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display font-extrabold text-[24px] text-[#1E1210]">
                      ₹{price}
                    </span>
                    <span className="font-body text-[11px] text-[#5C4B44]">
                      / {unit === "pouch" ? `${sku.weightGrams}g` : `${sku.pouchesPerBox} packs`}
                    </span>
                  </div>

                  {/* Elongated Full-Width Add to Cart Button (No Price, No Arrow, No Glow) */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      addItem({
                        key: `${sku.id}-${unit}`,
                        id: sku.id,
                        name: sku.name,
                        unit,
                        unitPrice: price,
                        image: sku.image,
                        subtitle:
                          unit === "box"
                            ? `Single-flavour box (${sku.pouchesPerBox} pouches)`
                            : `Single pouch (${sku.weightGrams}g)`,
                      });
                    }}
                    className="snax-btn w-full h-12 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm flex items-center justify-center hover:bg-[#3A231E] cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Primary CTA to Full Shop Page (Zero Glow) */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-7 border-t border-[#1E1210]/10">
          <p className="font-body text-sm text-[#5C4B44]">
            Want to browse the full baked Jowar range or pick the Complete 3-Flavour Tasting Pack?
          </p>
          <Link
            href="/shop"
            className="snax-btn inline-flex items-center justify-center gap-2.5 h-[54px] px-8 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E] shrink-0"
          >
            <span>Explore Full Shop</span>
            <span aria-hidden="true" className="snax-btn-icon inline-block">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
