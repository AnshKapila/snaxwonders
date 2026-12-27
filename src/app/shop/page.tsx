"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye } from "lucide-react";
import { PRODUCTS, FIXED_COMBO, ProductSku } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { NutritionModal } from "@/components/NutritionModal";
import { PuffConfettiBurst } from "@/components/PuffConfettiBurst";
import { useCart } from "@/components/CartContext";
import { useCombo, useProducts } from "@/components/CatalogContext";
import { SUBSCRIPTIONS_ENABLED } from "@/data/features";

type FilterTab = "All" | "Jowar Puffs" | "Combos";

export default function ShopPage() {
  const router = useRouter();
  const { addItems } = useCart();
  const products = useProducts();
  const combo = useCombo();
  const [filter, setFilter] = useState<FilterTab>("All");
  const [nutritionProduct, setNutritionProduct] = useState<ProductSku | null>(null);
  const [units, setUnits] = useState<Record<string, "pouch" | "box">>(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, "pouch"]))
  );

  const visibleProducts =
    filter === "All"
      ? products
      : filter === "Combos"
      ? []
      : products.filter((p) => p.line === filter);

  const showCombo = filter === "All" || filter === "Combos";

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        {/* Editorial Banner Hero */}
        <section className="relative w-full h-[290px] sm:h-[360px] flex items-end overflow-hidden">
          <Image
            src="/images/editorial/people-sharing.jpg"
            alt="Snaxwonders baked jowar snacks"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(24,13,11,0.22) 0%, rgba(24,13,11,0.84) 100%)",
            }}
          />
          <div className="relative z-10 max-w-[1312px] w-full mx-auto px-4 sm:px-8 lg:px-16 pb-10 text-[#FFF8F2]">
            <h1 className="font-display font-extrabold text-[44px] sm:text-[64px] leading-[0.95] tracking-[-0.04em]">
              The Snack Shop.
            </h1>
            <p className="font-body text-sm sm:text-base text-[#FFF8F2]/85 mt-2 max-w-xl">
              Oven-baked Jowar Puffs and whole-box bundles—light puff, big crunch, bold flavour.
            </p>
          </div>
        </section>

        {/* Filter Bar + Catalog Grid */}
        <section
          className="w-full py-14 lg:py-20 px-4 sm:px-8 lg:px-16"
          style={{
            background: "linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)",
          }}
        >
          <div className="max-w-[1312px] mx-auto space-y-10">
            {/* Soft Color-Separated Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1E1210]/10">
              <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-[#FFE9D6]/70">
                {(["All", "Jowar Puffs", "Combos"] as FilterTab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-5 py-2.5 rounded-full text-xs font-body font-semibold transition-all cursor-pointer ${
                      filter === tab
                        ? "bg-white text-[#1E1210]"
                        : "text-[#5C4B44] hover:text-[#1E1210]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <span className="font-body text-xs font-semibold uppercase tracking-wider text-[#5C4B44]">
                {visibleProducts.length + (showCombo ? 1 : 0)} Products
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {visibleProducts.map((sku) => {
                const unit = units[sku.id] ?? "pouch";
                const price = unit === "pouch" ? sku.pouchPrice : sku.boxPrice;
                const inStock = sku.stock[unit];
                return (
                  <article
                    key={sku.id}
                    onClick={() => router.push(`/product/${sku.slug}`)}
                    className="snax-card bg-white rounded-[28px] overflow-hidden flex flex-col cursor-pointer"
                  >
                    <div
                      className="relative h-[270px] flex items-center justify-center overflow-hidden"
                      style={{ background: sku.theme.cardGradient }}
                    >
                      <div className="snax-card-glare z-[5]" />
                      <div className="w-[210px] h-[210px] rounded-full bg-white/30 blur-xl absolute pointer-events-none z-[4]" />
                      <PuffConfettiBurst flavourId={sku.id} />
                      {sku.isFoundersPick && (
                        <span className="absolute top-3.5 left-3.5 z-20 px-3 py-1 rounded-md bg-[#1E1210]/85 text-[#FFF8F2] font-body font-semibold text-[10px] uppercase tracking-wide">
                          Founder&apos;s Pick
                        </span>
                      )}

                      {/* Top-Right Hover-Expanding Eye Nutrition Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setNutritionProduct(sku);
                        }}
                        aria-label={`View nutrition for ${sku.name}`}
                        className="group/eye absolute top-3.5 right-3.5 z-20 h-9 px-2.5 rounded-full bg-[#1E1210]/80 text-[#FFF8F2] flex items-center gap-0 hover:gap-2 hover:px-3.5 transition-all duration-300 cursor-pointer"
                      >
                        <Eye className="w-4 h-4 shrink-0" />
                        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover/eye:max-w-[90px] transition-all duration-300 font-body font-semibold text-[11px]">
                          Nutrition
                        </span>
                      </button>

                      <div className="snax-card-pouch relative z-10 w-[172px] h-[226px]">
                        <Image
                          src={sku.image}
                          alt={sku.name}
                          fill
                          sizes="180px"
                          className="object-contain"
                        />
                      </div>

                      {SUBSCRIPTIONS_ENABLED && (
                        <span className="absolute bottom-3 left-3.5 z-20 px-2.5 py-1 rounded-full bg-white/90 text-[#147A3B] font-body font-semibold text-[10px]">
                          Subscribe &amp; save 15%
                        </span>
                      )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-white">
                      {/* Title Left + Pouch/Box Toggle Right */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-body font-semibold text-[10px] uppercase tracking-[0.12em] text-[#5C4B44]">
                            {sku.line}
                          </p>
                          <h2 className="font-display font-bold text-xl text-[#1E1210] mt-1 leading-tight">
                            {sku.name}
                          </h2>
                        </div>

                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex p-1 rounded-full bg-[#FFF3E8] shrink-0"
                        >
                          <button
                            type="button"
                            onClick={() => setUnits((p) => ({ ...p, [sku.id]: "pouch" }))}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all cursor-pointer ${
                              unit === "pouch"
                                ? "bg-white text-[#1E1210]"
                                : "text-[#5C4B44]"
                            }`}
                          >
                            Pouch
                          </button>
                          <button
                            type="button"
                            onClick={() => setUnits((p) => ({ ...p, [sku.id]: "box" }))}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all cursor-pointer ${
                              unit === "box"
                                ? "bg-white text-[#1E1210]"
                                : "text-[#5C4B44]"
                            }`}
                          >
                            Box
                          </button>
                        </div>
                      </div>

                      {/* Price on LEFT */}
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display font-extrabold text-[22px] text-[#1E1210]">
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
                          void addItems([{ id: sku.id, unit }], sku.name);
                        }}
                        disabled={!inStock}
                        className="snax-btn w-full h-11 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-xs flex items-center justify-center hover:bg-[#3A231E] cursor-pointer disabled:opacity-45 disabled:pointer-events-none"
                      >
                        {inStock ? "Add to Cart" : "Sold Out"}
                      </button>
                    </div>
                  </article>
                );
              })}

              {/* Fixed Combo Pack Card */}
              {showCombo && (
                <article
                  onClick={() => router.push(`/product/${FIXED_COMBO.slug}`)}
                  className="snax-card bg-white rounded-[28px] overflow-hidden flex flex-col cursor-pointer"
                >
                  <div
                    className="relative h-[270px] flex items-center justify-center overflow-hidden"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 40%, #FFF3E2 0%, #FFD4AE 65%, #F2A86B 100%)",
                    }}
                  >
                    <span className="absolute top-3.5 left-3.5 z-20 px-3 py-1 rounded-md bg-[#1E1210]/85 text-[#FFF8F2] font-body font-semibold text-[10px] uppercase tracking-wide">
                      Tasting Pack
                    </span>
                    <div className="snax-card-pouch relative z-10 w-[236px] h-[226px] flex items-center justify-center">
                      {/* Left: Tomato & Oregano */}
                      <div className="absolute left-0 top-6 w-[112px] h-[158px] -rotate-[13deg] drop-shadow-[0_14px_18px_rgba(30,18,16,0.28)]">
                        <Image
                          src="/images/products/tomato-oregano.png"
                          alt="Tomato & Oregano Jowar Puffs"
                          fill
                          sizes="120px"
                          className="object-contain"
                        />
                      </div>
                      {/* Right: Cheese & Herbs */}
                      <div className="absolute right-0 top-6 w-[112px] h-[158px] rotate-[13deg] drop-shadow-[0_14px_18px_rgba(30,18,16,0.28)]">
                        <Image
                          src="/images/products/cheese-herbs.png"
                          alt="Cheese & Herbs Jowar Puffs"
                          fill
                          sizes="120px"
                          className="object-contain"
                        />
                      </div>
                      {/* Center Front: Cream & Onion */}
                      <div className="relative z-10 w-[132px] h-[186px] drop-shadow-[0_18px_22px_rgba(30,18,16,0.34)]">
                        <Image
                          src="/images/products/cream-onion.png"
                          alt="Cream & Onion Jowar Puffs"
                          fill
                          sizes="140px"
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-white">
                    <div>
                      <p className="font-body font-semibold text-[10px] uppercase tracking-[0.12em] text-[#C84D09]">
                        ALL 3 FLAVOURS
                      </p>
                      <h2 className="font-display font-bold text-xl text-[#1E1210] mt-1 leading-tight">
                        {FIXED_COMBO.name}
                      </h2>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="font-display font-extrabold text-[22px] text-[#1E1210]">
                        ₹{combo.price}
                      </span>
                      {FIXED_COMBO.compareAt > combo.price && (
                        <span className="text-xs text-[#5C4B44] line-through">
                          ₹{FIXED_COMBO.compareAt}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        void addItems([{ id: FIXED_COMBO.id, unit: "pouch" }], FIXED_COMBO.name);
                      }}
                      disabled={!combo.inStock}
                      className="snax-btn w-full h-11 rounded-full bg-[#1E1210] text-[#FFF8F2] text-xs font-body font-semibold flex items-center justify-center hover:bg-[#3A231E] cursor-pointer disabled:opacity-45 disabled:pointer-events-none"
                    >
                      {combo.inStock ? "Add to Cart" : "Sold Out"}
                    </button>
                  </div>
                </article>
              )}
            </div>

            {/* Bottom Cross-Sell Gradient Banners (Zero Button Glows) */}
            <div className={`grid grid-cols-1 gap-6 pt-8 ${SUBSCRIPTIONS_ENABLED ? "md:grid-cols-2" : ""}`}>
              <div
                className="rounded-[30px] text-[#FFF8F2] p-8 flex flex-col justify-between gap-5"
                style={{
                  background:
                    "radial-gradient(circle at 85% 15%, #FF8E53 0%, #D91E2A 55%, #9B0D16 100%)",
                }}
              >
                <div>
                  <h3 className="font-display font-extrabold text-3xl">Build a Custom 4-Box Bundle</h3>
                  <p className="font-body text-sm text-[#FFF8F2]/85 mt-1.5 leading-relaxed">
                    Pick any 4 whole single-flavour boxes together and unlock free shipping.
                  </p>
                </div>
                <Link
                  href="/mix-and-match"
                  className="snax-btn w-fit px-7 py-3.5 rounded-full bg-white text-[#1E1210] font-body font-semibold text-xs uppercase tracking-wider"
                >
                  Open Mix &amp; Match
                </Link>
              </div>

              {SUBSCRIPTIONS_ENABLED && (
                <div
                  className="rounded-[30px] text-[#FFF8F2] p-8 flex flex-col justify-between gap-5"
                  style={{
                    background:
                      "radial-gradient(circle at 85% 20%, rgba(255, 160, 72, 0.38) 0%, transparent 55%), linear-gradient(135deg, #3D2016 0%, #1E1210 60%, #4A2314 100%)",
                  }}
                >
                  <div>
                    <h3 className="font-display font-extrabold text-3xl">Subscribe &amp; Save 15%</h3>
                    <p className="font-body text-sm text-[#FFF8F2]/85 mt-1.5 leading-relaxed">
                      Put your favourite oven-baked puffs on monthly autopilot. Pause or cancel anytime.
                    </p>
                  </div>
                  <Link
                    href="/subscribe"
                    className="snax-btn w-fit px-7 py-3.5 rounded-full bg-[#FFB86C] text-[#1E1210] font-body font-semibold text-xs uppercase tracking-wider"
                  >
                    Explore Subscriptions
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
      <NutritionModal product={nutritionProduct} onClose={() => setNutritionProduct(null)} />
    </div>
  );
}
