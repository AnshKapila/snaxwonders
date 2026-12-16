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

type FilterTab = "All" | "Jowar Puffs" | "Oats Puffs" | "Combos";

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
    <div className="min-h-screen flex flex-col bg-[#FFE8D6] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        {/* Editorial Banner Hero */}
        <section className="relative w-full h-[280px] sm:h-[340px] flex items-end overflow-hidden border-b border-[#1E1210]">
          <Image
            src="/images/editorial/people-sharing.jpg"
            alt="Snaxwonders roasted snacks"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(30,18,16,0.25) 0%, rgba(30,18,16,0.82) 100%)",
            }}
          />
          <div className="relative z-10 max-w-[1312px] w-full mx-auto px-4 sm:px-8 lg:px-16 pb-10 text-[#FFF6EE]">
            <h1 className="font-display font-bold text-[44px] sm:text-[64px] leading-[0.95] tracking-[-0.04em]">
              The Snack Shop.
            </h1>
            <p className="font-body text-sm sm:text-base text-[#FFF6EE]/90 mt-2 max-w-xl">
              Roasted Jowar Puffs, heart-shaped Oats Puffs, and whole-box bundles—delivered fresh from Delhi.
            </p>
          </div>
        </section>

        {/* Filter Bar + Catalog Grid */}
        <section className="w-full bg-[#F6F6F6] py-12 lg:py-16 px-4 sm:px-8 lg:px-16">
          <div className="max-w-[1312px] mx-auto space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#1E1210]">
              <div className="flex flex-wrap gap-2">
                {(["All", "Jowar Puffs", "Oats Puffs", "Combos"] as FilterTab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`snax-btn px-5 py-2.5 rounded-full text-xs font-body font-semibold border border-[#1E1210] cursor-pointer ${
                      filter === tab
                        ? "bg-[#1E1210] text-[#FFF6EE]"
                        : "bg-white text-[#1E1210] hover:bg-[#FFE8D6]"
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
                    className="snax-card bg-white border border-[#1E1210] rounded-[18px] overflow-hidden flex flex-col"
                  >
                    <Link
                      href={`/product/${sku.slug}`}
                      className="relative h-[280px] flex items-center justify-center overflow-hidden"
                      style={{ backgroundColor: sku.theme.tint }}
                    >
                      <div className="w-[200px] h-[200px] rounded-full bg-white/40 absolute" />
                      {sku.isFoundersPick && (
                        <span className="absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded-full bg-[#82D943] border border-[#1E1210] font-body font-semibold text-[10px]">
                          Founder&apos;s Pick
                        </span>
                      )}
                      <div className="snax-card-pouch relative z-10 w-[150px] h-[210px] rounded-lg overflow-hidden shadow-lg">
                        <Image
                          src={sku.image}
                          alt={sku.name}
                          fill
                          sizes="160px"
                          className="object-cover"
                        />
                      </div>
                    </Link>

                    <div className="border-t border-[#1E1210] p-4 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <p className="font-body font-semibold text-[10px] uppercase tracking-wider text-[#5C4B44]">
                          {sku.line}
                        </p>
                        <Link
                          href={`/product/${sku.slug}`}
                          className="font-display font-bold text-xl text-[#1E1210] hover:text-[#D91E2A] mt-1 block"
                        >
                          {sku.name}
                        </Link>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex p-[2px] rounded-full bg-[#F6F6F6] border border-[#1E1210]">
                          <button
                            type="button"
                            onClick={() => setUnits((p) => ({ ...p, [sku.id]: "pouch" }))}
                            className={`px-3 py-1 rounded-full text-[10px] font-semibold cursor-pointer ${
                              unit === "pouch" ? "bg-[#1E1210] text-white" : "text-[#1E1210]"
                            }`}
                          >
                            Pouch
                          </button>
                          <button
                            type="button"
                            onClick={() => setUnits((p) => ({ ...p, [sku.id]: "box" }))}
                            className={`px-3 py-1 rounded-full text-[10px] font-semibold cursor-pointer ${
                              unit === "box" ? "bg-[#1E1210] text-white" : "text-[#1E1210]"
                            }`}
                          >
                            Box
                          </button>
                        </div>

                        <span className="font-display font-bold text-lg">₹{price}</span>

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
                          aria-label={`Add ${sku.name}`}
                          className="snax-card-arrow w-10 h-10 rounded-lg bg-[#1E1210] text-white flex items-center justify-center cursor-pointer"
                        >
                          <ArrowUpRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* Fixed Combo Pack Card */}
              {showCombo && (
                <article className="snax-card bg-white border border-[#1E1210] rounded-[18px] overflow-hidden flex flex-col">
                  <div className="relative h-[280px] bg-[#FFE8D6] flex items-center justify-center overflow-hidden">
                    <span className="absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded-full bg-[#D91E2A] text-[#FFF6EE] border border-[#1E1210] font-body font-semibold text-[10px]">
                      Fixed Combo Pack
                    </span>
                    <div className="snax-card-pouch relative z-10 w-[160px] h-[210px] rounded-lg overflow-hidden shadow-lg">
                      <Image
                        src={FIXED_COMBO.image}
                        alt={FIXED_COMBO.name}
                        fill
                        sizes="160px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="border-t border-[#1E1210] p-4 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="font-body font-semibold text-[10px] uppercase tracking-wider text-[#D91E2A]">
                        ALL 4 FLAVOURS
                      </p>
                      <h2 className="font-display font-bold text-xl text-[#1E1210] mt-1 leading-tight">
                        {FIXED_COMBO.name}
                      </h2>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display font-bold text-xl">₹{FIXED_COMBO.price}</span>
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
                            subtitle: "Fixed 4-flavour combo pack",
                          })
                        }
                        className="snax-btn px-4 py-2 rounded-full bg-[#1E1210] text-[#FFF6EE] text-xs font-body font-semibold hover:bg-[#D91E2A] cursor-pointer"
                      >
                        Add Combo +
                      </button>
                    </div>
                  </div>
                </article>
              )}
            </div>

            {/* Bottom Cross-Sell Banners */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
              <div className="rounded-[24px] bg-[#D91E2A] text-[#FFF6EE] border border-[#1E1210] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-3xl">Build a Custom 4-Box Bundle</h3>
                  <p className="font-body text-sm text-[#FFF6EE]/85 mt-1.5">
                    Pick any 4 whole single-flavour boxes together and unlock free shipping.
                  </p>
                </div>
                <Link
                  href="/mix-and-match"
                  className="snax-btn w-fit px-6 py-3 rounded-full bg-[#82D943] text-[#1E1210] font-body font-semibold text-xs uppercase tracking-wider"
                >
                  Open Mix &amp; Match →
                </Link>
              </div>

              <div className="rounded-[24px] bg-[#1E1210] text-[#FFF6EE] border border-[#1E1210] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-3xl">Subscribe &amp; Save 15%</h3>
                  <p className="font-body text-sm text-[#FFF6EE]/80 mt-1.5">
                    Put your favourite roasted puffs on monthly autopilot. Pause or cancel anytime.
                  </p>
                </div>
                <Link
                  href="/subscribe"
                  className="snax-btn w-fit px-6 py-3 rounded-full bg-[#FFF6EE] text-[#1E1210] font-body font-semibold text-xs uppercase tracking-wider"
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
