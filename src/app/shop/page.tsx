"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS, FIXED_COMBO } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { useCart } from "@/components/CartContext";

type FilterTab = "All" | "Jowar Puffs" | "Combos";

export default function ShopPage() {
  const { addItem } = useCart();
  const [filter, setFilter] = useState<FilterTab>("All");
  const [units, setUnits] = useState<Record<string, "pouch" | "box">>(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, "pouch"]))
  );

  const visibleProducts =
    filter === "All"
      ? PRODUCTS
      : filter === "Combos"
      ? []
      : PRODUCTS.filter((p) => p.line === filter);

  const showCombo = filter === "All" || filter === "Combos";

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        {/* Editorial Banner Hero (Outline-Free v3.0) */}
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
            {/* Soft Color-Separated Filter Bar (No Black Outlines) */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1E1210]/10">
              <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-[#FFE9D6]/70">
                {(["All", "Jowar Puffs", "Combos"] as FilterTab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-5 py-2.5 rounded-full text-xs font-body font-semibold transition-all cursor-pointer ${
                      filter === tab
                        ? "bg-white text-[#1E1210] shadow-sm"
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
                return (
                  <article
                    key={sku.id}
                    className="snax-card bg-white rounded-[28px] overflow-hidden flex flex-col"
                  >
                    <Link
                      href={`/product/${sku.slug}`}
                      className="relative h-[270px] flex items-center justify-center overflow-hidden"
                      style={{ background: sku.theme.cardGradient }}
                    >
                      <div className="w-[210px] h-[210px] rounded-full bg-white/30 blur-xl absolute pointer-events-none" />
                      {sku.isFoundersPick && (
                        <span className="absolute top-3.5 left-3.5 z-10 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md shadow-sm font-body font-semibold text-[10px] text-[#1E1210]">
                          Founder&apos;s Pick
                        </span>
                      )}
                      <div className="snax-card-pouch relative z-10 w-[150px] h-[208px] rounded-2xl overflow-hidden">
                        <Image
                          src={sku.image}
                          alt={sku.name}
                          fill
                          sizes="160px"
                          className="object-cover"
                        />
                      </div>
                    </Link>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-white">
                      <div>
                        <p className="font-body font-semibold text-[10px] uppercase tracking-[0.12em] text-[#5C4B44]">
                          {sku.line}
                        </p>
                        <Link
                          href={`/product/${sku.slug}`}
                          className="font-display font-bold text-xl text-[#1E1210] hover:text-[#D91E2A] mt-1 block"
                        >
                          {sku.name}
                        </Link>
                      </div>

                      {/* Price on LEFT + Soft Toggle on RIGHT */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-extrabold text-[22px] text-[#1E1210]">
                          ₹{price}
                        </span>
                        <div className="inline-flex p-1 rounded-full bg-[#FFF3E8]">
                          <button
                            type="button"
                            onClick={() => setUnits((p) => ({ ...p, [sku.id]: "pouch" }))}
                            className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                              unit === "pouch"
                                ? "bg-white text-[#1E1210] shadow-sm"
                                : "text-[#5C4B44]"
                            }`}
                          >
                            Pouch
                          </button>
                          <button
                            type="button"
                            onClick={() => setUnits((p) => ({ ...p, [sku.id]: "box" }))}
                            className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                              unit === "box"
                                ? "bg-white text-[#1E1210] shadow-sm"
                                : "text-[#5C4B44]"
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
                          })
                        }
                        className="snax-btn w-full h-11 rounded-full bg-gradient-to-br from-[#2D1B18] to-[#150B09] text-[#FFF8F2] font-body font-semibold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer"
                      >
                        <span>Add to Cart — ₹{price}</span>
                        <ArrowUpRight className="w-4 h-4 snax-btn-icon-diag" />
                      </button>
                    </div>
                  </article>
                );
              })}

              {/* Fixed Combo Pack Card */}
              {showCombo && (
                <article className="snax-card bg-white rounded-[28px] overflow-hidden flex flex-col">
                  <div
                    className="relative h-[270px] flex items-center justify-center overflow-hidden"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 40%, #FFF3E2 0%, #FFD4AE 65%, #F2A86B 100%)",
                    }}
                  >
                    <span className="absolute top-3.5 left-3.5 z-10 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow-sm text-[#D91E2A] font-body font-semibold text-[10px]">
                      Tasting Pack
                    </span>
                    <div className="snax-card-pouch relative z-10 w-[156px] h-[208px] rounded-2xl overflow-hidden">
                      <Image
                        src={FIXED_COMBO.image}
                        alt={FIXED_COMBO.name}
                        fill
                        sizes="160px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-white">
                    <div>
                      <p className="font-body font-semibold text-[10px] uppercase tracking-[0.12em] text-[#D91E2A]">
                        ALL 3 FLAVOURS
                      </p>
                      <h2 className="font-display font-bold text-xl text-[#1E1210] mt-1 leading-tight">
                        {FIXED_COMBO.name}
                      </h2>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="font-display font-extrabold text-[22px] text-[#1E1210]">
                        ₹{FIXED_COMBO.price}
                      </span>
                      <span className="text-xs text-[#5C4B44] line-through">
                        ₹{FIXED_COMBO.compareAt}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          key: FIXED_COMBO.id,
                          id: FIXED_COMBO.id,
                          name: FIXED_COMBO.name,
                          unit: "combo",
                          unitPrice: FIXED_COMBO.price,
                          image: FIXED_COMBO.image,
                          subtitle: "Fixed 3-flavour tasting pack",
                        })
                      }
                      className="snax-btn w-full h-11 rounded-full bg-gradient-to-br from-[#D91E2A] to-[#A6101B] text-[#FFF8F2] text-xs font-body font-semibold flex items-center justify-center gap-2 shadow-md cursor-pointer"
                    >
                      <span>Add Tasting Pack — ₹{FIXED_COMBO.price}</span>
                      <ArrowUpRight className="w-4 h-4 snax-btn-icon-diag" />
                    </button>
                  </div>
                </article>
              )}
            </div>

            {/* Bottom Cross-Sell Gradient Banners (No Solid Flat Blocks, No Green Primary) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
              <div
                className="rounded-[30px] text-[#FFF8F2] p-8 flex flex-col justify-between gap-5 shadow-[0_24px_54px_-18px_rgba(217,30,42,0.4)]"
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
                  className="snax-btn w-fit px-7 py-3.5 rounded-full bg-white text-[#1E1210] font-body font-semibold text-xs uppercase tracking-wider shadow-lg"
                >
                  Open Mix &amp; Match →
                </Link>
              </div>

              <div
                className="rounded-[30px] text-[#FFF8F2] p-8 flex flex-col justify-between gap-5 shadow-[0_24px_54px_-18px_rgba(90,40,18,0.45)]"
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
                  className="snax-btn w-fit px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FF9A3C] to-[#FF7A21] text-[#1E1210] font-body font-semibold text-xs uppercase tracking-wider shadow-lg"
                >
                  Explore Subscriptions →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
