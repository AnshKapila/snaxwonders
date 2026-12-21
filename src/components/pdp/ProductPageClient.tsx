"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type {
  PdpProduct,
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
  product: PdpProduct;
}

export function ProductPageClient({ product }: ProductPageClientProps) {
  const { addItem } = useCart();
  const pageRef = useRef<HTMLDivElement>(null);
  const buyBoxRef = useRef<HTMLDivElement>(null);

  // Default purchase type to One-time purchase per spec
  const [unit, setUnit] = useState<"pouch" | "box">("pouch");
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

  const handleAddToCart = () => {
    const basePrice = unit === "pouch" ? product.pouchPrice.value : product.boxPrice.value;
    const discountPct = product.subscriptionDiscountPct.value;
    const isSub = purchaseType === "subscribe";
    const finalPrice = isSub
      ? Math.max(1, Math.round(basePrice * (1 - discountPct / 100)))
      : basePrice;

    addItem({
      key: `${product.id}-${unit}-${isSub ? `sub-${frequency}` : "once"}`,
      id: product.id,
      name: product.name,
      unit: product.line === "combo" ? "combo" : unit,
      unitPrice: finalPrice,
      baseUnitPrice: basePrice,
      discountPct,
      quantity: qty,
      image: product.media[0]?.src ?? "/images/products/cream-onion.png",
      isSubscription: isSub,
      frequency: isSub ? frequency : undefined,
      subtitle:
        unit === "pouch"
          ? `${product.netQuantity.value} pack`
          : `Box (${product.boxSizeN.value} × ${product.netQuantity.value})`,
    });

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

            <div className="lg:col-span-6">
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
