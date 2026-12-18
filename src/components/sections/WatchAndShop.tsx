"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS, ProductSku } from "@/data/products";
import { useCart } from "@/components/CartContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface WatchAndShopProps {
  onOpenNutrition: (product: ProductSku) => void;
}

export function WatchAndShop({ onOpenNutrition }: WatchAndShopProps) {
  const sectionRef = useRef<HTMLElement>(null);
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
            <h2 className="font-display font-extrabold text-[44px] sm:text-[58px] lg:text-[70px] leading-[0.98] tracking-[-0.04em] text-[#1E1210]">
              Watch &amp; Shop.
            </h2>
          </div>
          <p className="font-body text-base text-[#5C4B44] max-w-[440px] leading-relaxed">
            Three bold oven-baked Jowar Puff flavours. Light puff, big crunch—pick a pouch to try, or stock up by the box.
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
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                className="shop-card-reveal snax-card bg-white rounded-[28px] overflow-hidden flex flex-col"
              >
                {/* Radiant Studio Flavour Stage */}
                <Link
                  href={`/product/${sku.slug}`}
                  className="relative h-[285px] flex items-center justify-center overflow-hidden"
                  style={{ background: sku.theme.cardGradient }}
                >
                  <div className="snax-card-glare z-20" />
                  <div className="w-[220px] h-[220px] rounded-full bg-white/30 blur-xl absolute pointer-events-none" />

                  {sku.isFoundersPick && (
                    <span className="absolute top-3.5 left-3.5 z-10 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md shadow-sm font-body font-semibold text-[10px] text-[#1E1210]">
                      Founder&apos;s Pick
                    </span>
                  )}

                  <div className="snax-card-pouch relative z-10 w-[154px] h-[214px] rounded-2xl overflow-hidden">
                    <Image
                      src={sku.image}
                      alt={`Snaxwonders ${sku.name} ${sku.line}`}
                      fill
                      sizes="(max-width: 640px) 180px, 160px"
                      className="object-cover"
                    />
                  </div>
                </Link>

                {/* Seamless Elevated Clean White Bottom Bar */}
                <div className="bg-white p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-body font-semibold text-[10px] uppercase tracking-[0.12em] text-[#5C4B44]">
                        {sku.line}
                      </p>
                      <Link
                        href={`/product/${sku.slug}`}
                        className="font-display font-bold text-[22px] leading-tight tracking-[-0.02em] text-[#1E1210] hover:text-[#D91E2A] transition-colors mt-1 block"
                      >
                        {sku.name}
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenNutrition(sku)}
                      className="text-[11px] font-body font-semibold text-[#5C4B44] underline underline-offset-2 hover:text-[#1E1210] cursor-pointer shrink-0 pt-1"
                    >
                      Nutrition
                    </button>
                  </div>

                  {/* Price on LEFT + Color-Separated Soft Pouch / Box Toggle on RIGHT */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display font-extrabold text-[24px] text-[#1E1210]">
                        ₹{price}
                      </span>
                      <span className="font-body text-[11px] text-[#5C4B44]">
                        / {unit === "pouch" ? `${sku.weightGrams}g` : `${sku.pouchesPerBox} packs`}
                      </span>
                    </div>

                    <div className="inline-flex items-center p-1 rounded-full bg-[#FFF3E8]">
                      <button
                        type="button"
                        onClick={() => setUnit(sku.id, "pouch")}
                        className={`px-3 py-1 rounded-full font-body font-semibold text-[11px] transition-all cursor-pointer ${
                          unit === "pouch"
                            ? "bg-white text-[#1E1210] shadow-sm"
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
                            ? "bg-white text-[#1E1210] shadow-sm"
                            : "text-[#5C4B44] hover:text-[#1E1210]"
                        }`}
                      >
                        Box
                      </button>
                    </div>
                  </div>

                  {/* Elongated Full-Width Add to Cart Button */}
                  <button
                    type="button"
                    onClick={() =>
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
                      })
                    }
                    className="snax-btn w-full h-12 rounded-full bg-gradient-to-br from-[#2D1B18] to-[#150B09] text-[#FFF8F2] font-body font-semibold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
                  >
                    <span>Add to Cart — ₹{price}</span>
                    <ArrowUpRight className="w-4 h-4 snax-btn-icon-diag" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Primary CTA to Full Shop Page */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-7 border-t border-[#1E1210]/10">
          <p className="font-body text-sm text-[#5C4B44]">
            Want to browse the full baked Jowar range or pick the Complete 3-Flavour Tasting Pack?
          </p>
          <Link
            href="/shop"
            className="snax-btn inline-flex items-center justify-center gap-2.5 h-[54px] px-8 rounded-full bg-gradient-to-br from-[#2D1B18] to-[#150B09] text-[#FFF8F2] font-body font-semibold text-sm shadow-lg shrink-0"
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
