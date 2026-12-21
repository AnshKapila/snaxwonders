"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ShieldCheck,
  Plus,
  Minus,
  Flame,
  Wheat,
  Sparkles,
  Tag,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { useCart } from "@/components/CartContext";

const PILLAR_ICONS = [Wheat, Flame, Sparkles, Tag];

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === params?.slug) ?? PRODUCTS[0];
  const { addItem } = useCart();

  const [unit, setUnit] = useState<"pouch" | "box">("pouch");
  const [subscribe, setSubscribe] = useState(false);
  const [qty, setQty] = useState(1);
  const [activePhoto, setActivePhoto] = useState(0);

  const basePrice = unit === "pouch" ? product.pouchPrice : product.boxPrice;
  const finalUnitPrice = subscribe ? Math.round(basePrice * 0.85) : basePrice;
  const lineTotal = finalUnitPrice * qty;

  const gallery = [
    { src: product.image, label: "Pack Hero" },
    { src: product.environmentImage, label: product.subtitle },
    { src: "/images/editorial/craft-roast.jpg", label: "Oven-Baked Crunch" },
    { src: "/images/editorial/people-sharing.jpg", label: "Snack Break" },
  ];

  const others = PRODUCTS.filter((p) => p.id !== product.id);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />
      <main
        className="flex-1 py-10 lg:py-16 px-4 sm:px-8 lg:px-16"
        style={{
          background:
            "radial-gradient(circle at 82% 8%, rgba(255, 200, 145, 0.35), transparent 42%), linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)",
        }}
      >
        <div className="max-w-[1312px] mx-auto space-y-16">
          {/* Clean Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs font-body text-[#5C4B44] flex items-center gap-2">
            <Link href="/" className="hover:text-[#1E1210]">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-[#1E1210]">Shop</Link>
            <span>/</span>
            <span className="font-semibold text-[#1E1210]">{product.name}</span>
          </nav>

          {/* 2-Column Studio Gallery + Clean Buy Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Studio-Lit Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div
                className="relative aspect-[4/4.3] rounded-[32px] overflow-hidden flex items-center justify-center shadow-[0_28px_60px_-20px_rgba(90,48,29,0.22)]"
                style={{ background: product.theme.cardGradient }}
              >
                <Image
                  src={gallery[activePhoto].src}
                  alt={`${product.name} — ${gallery[activePhoto].label}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className={activePhoto === 0 ? "object-contain p-8" : "object-cover"}
                />
                {product.isFoundersPick && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#1E1210]/85 text-[#FFF8F2] font-body font-semibold text-[11px] uppercase tracking-wide">
                    Founder&apos;s Pick
                  </span>
                )}
              </div>

              <div className="grid grid-cols-4 gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={img.label}
                    type="button"
                    onClick={() => setActivePhoto(i)}
                    className={`relative aspect-square rounded-2xl overflow-hidden transition-all cursor-pointer ${
                      activePhoto === i
                        ? "ring-2 ring-[#FF7A21] scale-[1.02]"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image src={img.src} alt={img.label} fill sizes="120px" className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Content Master v2.0 Taste-First Buy Box */}
            <div className="lg:col-span-6 rounded-[32px] bg-white/95 shadow-[0_24px_56px_-18px_rgba(90,48,29,0.14)] p-6 sm:p-9 space-y-6">
              <div>
                <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.02] tracking-[-0.035em] text-[#1E1210]">
                  {product.heroHeading}
                </h1>
                <p className="font-body text-sm sm:text-base text-[#5C4B44] mt-3 leading-relaxed">
                  {product.heroDescription}
                </p>
              </div>

              {/* Price on the left (20 g launch pack | ₹15 launch MRP) */}
              <div className="flex items-baseline gap-3">
                <span className="font-display font-extrabold text-4xl text-[#1E1210]">₹{finalUnitPrice}</span>
                {subscribe && (
                  <span className="font-body text-sm text-[#5C4B44] line-through">₹{basePrice}</span>
                )}
                <span className="font-body text-xs text-[#5C4B44]">
                  {unit === "pouch"
                    ? `${product.weightGrams} g launch pack · MRP`
                    : `single-flavour box (${product.pouchesPerBox} × ${product.weightGrams} g packs)`}
                </span>
              </div>

              {/* Format Selector */}
              <div className="space-y-2.5">
                <p className="font-body font-semibold text-xs uppercase tracking-wider text-[#5C4B44]">
                  Select Format
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setUnit("pouch")}
                    className={`p-4 rounded-2xl text-left transition-all cursor-pointer ${
                      unit === "pouch"
                        ? "bg-[#FFEBD9] ring-2 ring-[#FF7A21]/60"
                        : "bg-[#FFF7F0] hover:bg-[#FFF0E2]"
                    }`}
                  >
                    <div className="font-display font-bold text-base text-[#1E1210]">Launch Pack</div>
                    <div className="font-body text-xs text-[#5C4B44] mt-0.5">
                      ₹{product.pouchPrice} MRP · {product.weightGrams} g
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit("box")}
                    className={`p-4 rounded-2xl text-left transition-all cursor-pointer ${
                      unit === "box"
                        ? "bg-[#FFEBD9] ring-2 ring-[#FF7A21]/60"
                        : "bg-[#FFF7F0] hover:bg-[#FFF0E2]"
                    }`}
                  >
                    <div className="font-display font-bold text-base text-[#1E1210]">Whole Box</div>
                    <div className="font-body text-xs text-[#5C4B44] mt-0.5">
                      ₹{product.boxPrice} · {product.pouchesPerBox} packs (1 flavour)
                    </div>
                  </button>
                </div>
              </div>

              {/* Subscribe & Save 15% Gradient Card */}
              <div
                className="flex items-center justify-between p-4 sm:p-5 rounded-2xl transition-all"
                style={{
                  background: subscribe
                    ? "linear-gradient(135deg, #FFE6CE 0%, #FFD0A8 100%)"
                    : "linear-gradient(135deg, #FFF7F0 0%, #FFEDE0 100%)",
                }}
              >
                <div>
                  <p className="font-display font-bold text-base text-[#1E1210]">
                    Subscribe Monthly &amp; Save 15%
                  </p>
                  <p className="font-body text-xs text-[#5C4B44]">
                    Freshly baked batches auto-delivered · Cancel anytime
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={subscribe}
                  onClick={() => setSubscribe((v) => !v)}
                  className={`w-12 h-7 rounded-full p-1 cursor-pointer transition-colors ${
                    subscribe ? "bg-[#D91E2A]" : "bg-[#1E1210]/15"
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                      subscribe ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* Qty + Elongated Add to Cart (No Arrow, No Glow) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="inline-flex items-center justify-between h-[54px] rounded-full bg-[#FFF4EA] px-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 rounded-full hover:bg-white flex items-center justify-center cursor-pointer transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-9 text-center font-display font-extrabold text-base">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-9 h-9 rounded-full hover:bg-white flex items-center justify-center cursor-pointer transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      key: `${product.id}-${unit}-${subscribe ? "sub" : "once"}`,
                      id: product.id,
                      name: product.name,
                      unit,
                      unitPrice: finalUnitPrice,
                      quantity: qty,
                      image: product.image,
                      isSubscription: subscribe,
                    })
                  }
                  className="snax-btn flex-1 h-[54px] rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E] cursor-pointer"
                >
                  Add to Cart — ₹{lineTotal}
                </button>
              </div>

              {/* Ask About Availability Link (East Delhi Launch) */}
              <div className="pt-3 border-t border-[#1E1210]/10 flex flex-wrap items-center justify-between gap-3 text-xs font-body text-[#5C4B44]">
                <span>Launching across East Delhi shelves.</span>
                <Link
                  href="/find-us"
                  className="font-semibold text-[#1E1210] underline underline-offset-4 hover:text-[#C84D09]"
                >
                  Ask About Availability
                </Link>
              </div>
            </div>
          </div>

          {/* Get to Know the Flavour (3-Column Sensory Strip from PDF Pages 05–07) */}
          <div className="space-y-6">
            <h2 className="font-display font-extrabold text-3xl text-[#1E1210]">
              Get to know the flavour.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-[24px] bg-white p-6 space-y-1.5 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)]">
                <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#C84D09]">
                  Flavour profile
                </p>
                <p className="font-display font-bold text-xl text-[#1E1210]">
                  {product.sensory.profile}
                </p>
              </div>
              <div className="rounded-[24px] bg-white p-6 space-y-1.5 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)]">
                <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#C84D09]">
                  Finish
                </p>
                <p className="font-display font-bold text-xl text-[#1E1210]">
                  {product.sensory.finish}
                </p>
              </div>
              <div className="rounded-[24px] bg-white p-6 space-y-1.5 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)]">
                <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#C84D09]">
                  Texture
                </p>
                <p className="font-display font-bold text-xl text-[#1E1210]">
                  {product.sensory.texture}
                </p>
              </div>
            </div>

            {/* Pick Your Mood Strip */}
            <div className="rounded-[26px] bg-[#FFF2E6] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#C84D09]">
                  Pick your mood
                </p>
                <h3 className="font-display font-extrabold text-2xl text-[#1E1210]">
                  A little wonder in your snack break.
                </h3>
                <p className="font-body text-sm text-[#5C4B44]">{product.moodLine}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.moodTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full bg-white font-body font-semibold text-xs text-[#1E1210]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Know What's In Your Pack (4 Horizontal Icon+Text Pillars, Separate Ingredients & Allergens Boxes) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 rounded-[30px] bg-[#FFF2E6] p-6 sm:p-8 space-y-6">
              <h2 className="font-display font-extrabold text-3xl text-[#1E1210]">
                Know what&apos;s in your pack.
              </h2>

              {/* 4 Horizontal Icon + Text Items (Zero Boxes) */}
              <div className="grid grid-cols-4 gap-2 py-3 border-y border-[#1E1210]/10">
                {product.nutrition.pillars.slice(0, 4).map((pillar, i) => {
                  const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length];
                  return (
                    <div key={pillar} className="flex flex-col items-center text-center gap-1.5 px-1">
                      <Icon className="w-5 h-5 text-[#C84D09]" strokeWidth={1.8} />
                      <span className="font-display font-bold text-[11px] sm:text-xs leading-tight text-[#1E1210]">
                        {pillar}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-start gap-2.5 text-sm font-body text-[#5C4B44] leading-relaxed">
                <ShieldCheck className="w-5 h-5 text-[#C84D09] shrink-0 mt-0.5" />
                <p>{product.nutrition.packNote}</p>
              </div>
            </div>

            {/* Separate Ingredients Box + Separate Allergens Box */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-[26px] bg-white p-6 sm:p-7 space-y-2 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)]">
                <h3 className="font-display font-bold text-xl text-[#1E1210]">Ingredients</h3>
                <p className="font-body text-sm text-[#5C4B44] leading-relaxed">
                  {product.nutrition.ingredientsNote}
                </p>
              </div>

              <div className="rounded-[26px] bg-[#FFF2E6] p-6 sm:p-7 space-y-2">
                <h3 className="font-display font-bold text-xl text-[#1E1210]">Allergens &amp; Storage</h3>
                <p className="font-body text-sm text-[#5C4B44] leading-relaxed">
                  {product.nutrition.allergensNote}
                </p>
              </div>

              <div className="rounded-[26px] bg-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)]">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#1E1210]">
                    Tried {product.name}? Share your feedback.
                  </h3>
                  <p className="font-body text-xs text-[#5C4B44] mt-0.5">
                    We publish only verified customer reviews. Tell our founders what you thought.
                  </p>
                </div>
                <Link
                  href="/find-us#feedback"
                  className="snax-btn px-6 py-3 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-xs shrink-0"
                >
                  Share Feedback
                </Link>
              </div>
            </div>
          </div>

          {/* Explore Other Flavours */}
          <div className="space-y-6">
            <h2 className="font-display font-extrabold text-3xl text-[#1E1210]">Explore other flavours.</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {others.map((o) => (
                <Link
                  key={o.id}
                  href={`/product/${o.slug}`}
                  className="snax-card rounded-[26px] bg-white p-5 flex items-center gap-5"
                >
                  <div
                    className="relative w-24 h-28 rounded-2xl overflow-hidden shrink-0"
                    style={{ background: o.theme.cardGradient }}
                  >
                    <Image src={o.image} alt={o.name} fill sizes="96px" className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-body font-semibold uppercase tracking-wider text-[#5C4B44]">
                      {o.subtitle}
                    </p>
                    <h3 className="font-display font-bold text-xl mt-0.5">{o.name}</h3>
                    <p className="font-display font-extrabold text-lg text-[#1E1210] mt-1.5">
                      ₹{o.pouchPrice} · {o.weightGrams} g
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
