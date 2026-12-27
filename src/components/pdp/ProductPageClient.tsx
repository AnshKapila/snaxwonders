"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Star, Wheat, Flame, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { LivePdpProduct } from "@/lib/woo/overlay";
import type {
  PurchaseType,
  SubscriptionFrequency,
} from "@/data/pdp-catalog";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { useCart } from "@/components/CartContext";
import { ProductGallery } from "@/components/pdp/ProductGallery";
import { ProductBuyBox } from "@/components/pdp/ProductBuyBox";
import { StickyMobileBar } from "@/components/pdp/StickyMobileBar";
import { ProductContentSections } from "@/components/pdp/ProductContentSections";
import { trackEvent } from "@/lib/analytics";

gsap.registerPlugin(ScrollTrigger);

interface ProductPageClientProps {
  product: LivePdpProduct;
}

export function ProductPageClient({ product }: ProductPageClientProps) {
  const { addItems } = useCart();
  const pageRef = useRef<HTMLDivElement>(null);
  const buyBoxRef = useRef<HTMLDivElement>(null);

  // Default purchase type to One-time purchase per spec
  const [unit, setUnit] = useState<"pouch" | "box">(
    !product.stock.pouch && product.stock.box ? "box" : "pouch"
  );
  const [purchaseType, setPurchaseType] = useState<PurchaseType>("one-time");
  const [frequency, setFrequency] = useState<SubscriptionFrequency>("monthly");
  const [qty, setQty] = useState(1);

  // Fire view_item analytics once on mount
  useEffect(() => {
    trackEvent("view_item", {
      item_id: product.id,
      item_name: product.name,
      item_category: product.lineLabel,
      price: product.pouchPrice.value,
    });
  }, [product.id, product.name, product.lineLabel, product.pouchPrice.value]);

  // Motion system: cubic-bezier(0.22, 1, 0.36, 1), 24px fade-up, transform & opacity only, reduced-motion safe
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".pdp-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleUnitChange = (nextUnit: "pouch" | "box") => {
    setUnit(nextUnit);
    trackEvent("select_unit", {
      item_id: product.id,
      item_name: product.name,
      unit: nextUnit,
      price: nextUnit === "pouch" ? product.pouchPrice.value : product.boxPrice.value,
    });
  };

  const handlePurchaseTypeChange = (nextPt: PurchaseType) => {
    setPurchaseType(nextPt);
    trackEvent("select_purchase_type", {
      item_id: product.id,
      item_name: product.name,
      purchase_type: nextPt,
      frequency: nextPt === "subscribe" ? frequency : undefined,
    });
  };

  const handleAddToCart = async () => {
    const basePrice = unit === "pouch" ? product.pouchPrice.value : product.boxPrice.value;
    const discountPct = product.subscriptionDiscountPct.value;
    const isSub = purchaseType === "subscribe";
    const finalPrice = isSub
      ? Math.max(1, Math.round(basePrice * (1 - discountPct / 100)))
      : basePrice;

    const added = await addItems([{ id: product.id, unit, quantity: qty }], product.name);
    if (!added) return;

    trackEvent("add_to_cart", {
      item_id: product.id,
      item_name: product.name,
      item_category: product.lineLabel,
      unit: product.line === "combo" ? "combo" : unit,
      purchase_type: purchaseType,
      frequency: isSub ? frequency : undefined,
      price: finalPrice,
      quantity: qty,
    });
  };

  const hasReviews = product.reviews.length > 0;
  const avgRating = hasReviews
    ? (product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length).toFixed(1)
    : null;

  const calciumStat = product.nutritionHighlights.find((h) => h.label === "Calcium");
  const fatStat = product.nutritionHighlights.find((h) => h.label === "Total Fat");
  const fiberStat = product.nutritionHighlights.find((h) => h.label === "Dietary Fiber");
  const proteinStat = product.nutritionHighlights.find((h) => h.label === "Protein");

  const compactUpperStats = [
    calciumStat ? { ...calciumStat, displayLabel: "Calcium" } : null,
    fatStat ? { ...fatStat, displayLabel: "Low Fat" } : null,
    fiberStat ? { ...fiberStat, displayLabel: "Fiber" } : null,
    proteinStat ? { ...proteinStat, displayLabel: "Protein" } : null,
  ].filter(
    (s): s is { label: string; displayLabel: string; value: string; sub: string } => Boolean(s)
  );

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />

      <main
        className="flex-1 pt-8 pb-24 lg:py-14 px-4 sm:px-8 lg:px-16"
        style={{
          background:
            "radial-gradient(circle at 82% 6%, rgba(255, 200, 145, 0.34), transparent 40%), linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)",
        }}
      >
        <div className="max-w-[1312px] mx-auto space-y-12 lg:space-y-16">
          {/* 1. Breadcrumb, H1 (real text), one-line descriptor, star summary (real reviews only), Founder's Pick */}
          <header className="space-y-4">
            <nav aria-label="Breadcrumb" className="text-xs font-body text-[#5C4B44] flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-[#1E1210]">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/shop" className="hover:text-[#1E1210]">Shop</Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#1E1210]">{product.name}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
                {product.lineLabel}
              </span>
              {product.founderPick && (
                <span className="px-2.5 py-0.5 rounded-md bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-[10px] uppercase tracking-wider">
                  Founder&apos;s Pick
                </span>
              )}
              {hasReviews && avgRating && (
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-1.5 text-xs font-body font-semibold text-[#1E1210] hover:underline"
                >
                  <Star className="w-3.5 h-3.5 fill-[#F5A623] text-[#F5A623]" />
                  <span>{avgRating}</span>
                  <span className="text-[#5C4B44] font-normal">({product.reviews.length})</span>
                </a>
              )}
            </div>

            <h1 className="font-display font-extrabold text-[38px] sm:text-[52px] xl:text-[60px] leading-[1.0] tracking-[-0.035em] text-[#1E1210]">
              {product.name}
            </h1>
            <p className="font-body text-sm sm:text-base text-[#5C4B44] max-w-2xl leading-relaxed">
              {product.tagline}
            </p>
          </header>

          {/* 2. Gallery + 3. Buy Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-6">
              <ProductGallery
                items={product.media}
                productName={product.name}
                cardGradient={product.flavourColour.cardGradient}
                founderPick={product.founderPick}
              />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <ProductBuyBox
                product={product}
                unit={unit}
                purchaseType={purchaseType}
                frequency={frequency}
                qty={qty}
                onUnitChange={handleUnitChange}
                onPurchaseTypeChange={handlePurchaseTypeChange}
                onFrequencyChange={setFrequency}
                onQtyChange={setQty}
                onAddToCart={handleAddToCart}
                buyBoxRef={buyBoxRef}
              />

              {/* Integrated Nutrition & Benefits Card — Aligns Desktop Height with Gallery */}
              <div
                aria-label="Key nutritional highlights and pack facts"
                className="rounded-[24px] bg-white/95 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)] overflow-hidden"
              >
                <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-[#1E1210]/8">
                  {compactUpperStats.map((stat) => (
                    <div
                      key={stat.displayLabel}
                      className="px-3 py-3.5 flex flex-col items-center justify-center text-center gap-0.5"
                    >
                      <p className="font-body font-semibold text-[10px] uppercase tracking-[0.08em] text-[#5C4B44]">
                        {stat.displayLabel}
                      </p>
                      <p className="font-display font-extrabold text-lg sm:text-xl text-[#1E1210] tracking-[-0.02em] leading-tight">
                        {stat.value}
                      </p>
                      <p className="font-body text-[10px] text-[#147A3B] font-medium">
                        {stat.sub}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="bg-[#FFF8F2] border-t border-[#1E1210]/8 px-4 py-2.5 flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-1.5 text-[11px] font-body text-[#1E1210]">
                  {product.vegetarianMark && (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#147A3B]">
                      <span
                        aria-hidden="true"
                        className="w-3.5 h-3.5 rounded-[3px] border border-[#147A3B] flex items-center justify-center"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#147A3B]" />
                      </span>
                      100% Veg
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Wheat className="w-3.5 h-3.5 text-[#C84D09]" />
                    {product.line === "oats" ? "Whole Grain Oats" : "Made with Jowar"}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Flame className="w-3.5 h-3.5 text-[#C84D09]" />
                    Oven-Baked
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-[#C84D09]" />
                    Airy &amp; Crispy
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 5–16. All Content Sections */}
          <ProductContentSections product={product} />
        </div>
      </main>

      {/* 4. Sticky Add-to-Cart Bar on Mobile */}
      <StickyMobileBar
        product={product}
        unit={unit}
        purchaseType={purchaseType}
        qty={qty}
        targetRef={buyBoxRef}
        onAddToCart={handleAddToCart}
      />

      <Footer />
      <CartDrawer />
    </div>
  );
}
