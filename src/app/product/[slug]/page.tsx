"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  Plus,
  Minus,
  CheckCircle2,
  Flame,
  Wheat,
  Sparkles,
  Heart,
  Star,
} from "lucide-react";
import { PRODUCTS, FREE_SHIPPING_THRESHOLD, SAMPLE_REVIEWS } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { useCart } from "@/components/CartContext";

const PILLAR_ICONS = [Flame, Wheat, Sparkles, Heart];

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === params?.slug) ?? PRODUCTS[0];
  const { addItem } = useCart();

  const [unit, setUnit] = useState<"pouch" | "box">("pouch");
  const [subscribe, setSubscribe] = useState(false);
  const [qty, setQty] = useState(1);
  const [activePhoto, setActivePhoto] = useState(0);
  const [pincode, setPincode] = useState("");
  const [pincodeMsg, setPincodeMsg] = useState<string | null>(null);

  const basePrice = unit === "pouch" ? product.pouchPrice : product.boxPrice;
  const finalUnitPrice = subscribe ? Math.round(basePrice * 0.85) : basePrice;
  const lineTotal = finalUnitPrice * qty;

  const gallery = [
    { src: product.image, label: "Pack Hero" },
    { src: product.environmentImage, label: product.occasion },
    { src: "/images/editorial/craft-roast.jpg", label: "Oven-Baked Crunch" },
    { src: "/images/editorial/people-sharing.jpg", label: "Lifestyle" },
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
                  className="object-cover"
                />
                {/* Simple Non-White Founder's Pick Tag */}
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

            {/* Right: Clean Elevated Buy Box (Eyebrow removed, No Arrow, No Glow) */}
            <div className="lg:col-span-6 rounded-[32px] bg-white/95 shadow-[0_24px_56px_-18px_rgba(90,48,29,0.14)] p-6 sm:p-9 space-y-6">
              <div>
                <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.035em] text-[#1E1210]">
                  {product.name}
                </h1>
                <p className="font-body text-base text-[#5C4B44] mt-2 leading-relaxed">{product.tagline}</p>
              </div>

              {/* Price on the left */}
              <div className="flex items-baseline gap-3">
                <span className="font-display font-extrabold text-4xl text-[#1E1210]">₹{finalUnitPrice}</span>
                {subscribe && (
                  <span className="font-body text-sm text-[#5C4B44] line-through">₹{basePrice}</span>
                )}
                <span className="font-body text-xs text-[#5C4B44]">
                  {unit === "pouch"
                    ? `per ${product.weightGrams}g pouch`
                    : `per single-flavour box (${product.pouchesPerBox} pouches)`}
                </span>
              </div>

              {/* Format Selector (Color-Separated Soft Fills) */}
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
                    <div className="font-display font-bold text-base text-[#1E1210]">Single Pouch</div>
                    <div className="font-body text-xs text-[#5C4B44] mt-0.5">
                      ₹{product.pouchPrice} · {product.weightGrams}g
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
                      ₹{product.boxPrice} · {product.pouchesPerBox} pouches (1 flavour)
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

              {/* Pincode Serviceability Checker */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setPincodeMsg(
                    /^\d{6}$/.test(pincode.trim())
                      ? "Serviceable via Shiprocket · Est. 2–4 days · COD & UPI available"
                      : "Enter a valid 6-digit Indian pincode."
                  );
                }}
                className="pt-4 border-t border-[#1E1210]/10 space-y-2.5"
              >
                <label className="text-xs font-body font-semibold text-[#5C4B44]">
                  Check Delivery Pincode (Free shipping above ₹{FREE_SHIPPING_THRESHOLD})
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter 6-digit pincode"
                    className="flex-1 px-4 py-2.5 rounded-full bg-[#FFF7F0] text-sm text-[#1E1210] placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                  />
                  <button
                    type="submit"
                    className="snax-btn px-6 py-2.5 rounded-full bg-[#FFE9D6] text-[#1E1210] text-xs font-body font-semibold hover:bg-[#FFD8B8] cursor-pointer"
                  >
                    Check
                  </button>
                </div>
                {pincodeMsg && (
                  <p className="text-xs text-[#C84D09] font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    {pincodeMsg}
                  </p>
                )}
              </form>

              {/* Reassurance Strip */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#1E1210]/10 text-[11px] font-body font-medium text-[#5C4B44]">
                <span className="flex items-center gap-1.5"><Truck className="w-4 h-4 text-[#C84D09]" /> Shiprocket</span>
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#C84D09]" /> FSSAI Verified</span>
                <span className="flex items-center gap-1.5"><RotateCcw className="w-4 h-4 text-[#C84D09]" /> Easy Support</span>
              </div>
            </div>
          </div>

          {/* What's Inside (4 Horizontal Icon+Text Pillars with NO Boxes) + Separate Ingredients & Allergens Boxes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 rounded-[30px] bg-[#FFF2E6] p-6 sm:p-8 space-y-6">
              <h2 className="font-display font-extrabold text-3xl text-[#1E1210]">What&apos;s inside.</h2>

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

              <div className="divide-y divide-[#1E1210]/10">
                {product.nutrition.per100g.map((row) => (
                  <div key={row.label} className="flex justify-between py-3 text-sm">
                    <span className="font-body text-[#5C4B44]">{row.label} (per 100g)</span>
                    <span className="font-display font-bold text-[#1E1210]">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Separate Ingredients Box + Separate Allergens Box + FSSAI Box */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-[26px] bg-white p-6 sm:p-7 space-y-2 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)]">
                <h3 className="font-display font-bold text-xl text-[#1E1210]">Ingredients</h3>
                <p className="font-body text-sm text-[#5C4B44] leading-relaxed">
                  {product.nutrition.ingredients}
                </p>
              </div>

              <div className="rounded-[26px] bg-[#FFF2E6] p-6 sm:p-7 space-y-2">
                <h3 className="font-display font-bold text-xl text-[#1E1210]">Allergens &amp; Storage</h3>
                <p className="font-body text-sm text-[#5C4B44] leading-relaxed">
                  {product.nutrition.allergens} {product.nutrition.shelfLife}
                </p>
              </div>

              <div className="rounded-[26px] bg-white p-6 sm:p-7 space-y-2 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)]">
                <h3 className="font-display font-bold text-xl text-[#1E1210]">FSSAI &amp; Legal Metrology</h3>
                <p className="font-body text-sm text-[#5C4B44] leading-relaxed">
                  Manufactured &amp; packed by Opa A.H Food &amp; Beverage Pvt. Ltd., G.F., P No. 7/3 Kh No. 804, Plot No. 3, Vishwas Nagar, Shahdara, East Delhi-110032. 100% Vegetarian. Exact FSSAI licence number and batch MRP printed on every pack and GST invoice.
                </p>
              </div>
            </div>
          </div>

          {/* Customer & Early-Taster Reviews Section */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1E1210]">
                  Taster Reviews.
                </h2>
                <p className="font-body text-sm text-[#5C4B44] mt-1">
                  Honest notes from our pre-launch tasting rounds.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-[#C84D09]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C84D09]" />
                ))}
                <span className="font-display font-bold text-sm text-[#1E1210] ml-1.5">
                  Early Taster Favourite
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SAMPLE_REVIEWS.slice(0, 3).map((review) => (
                <article
                  key={review.tag}
                  className="rounded-[26px] bg-white p-6 shadow-[0_16px_38px_-16px_rgba(90,48,29,0.12)] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-1 text-[#C84D09]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#C84D09]" />
                      ))}
                    </div>
                    <p className="font-display font-bold text-lg leading-snug text-[#1E1210]">
                      {review.quote}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-body font-semibold uppercase tracking-wider text-[#5C4B44] pt-2 border-t border-[#1E1210]/10">
                    <span>{review.tag}</span>
                    <span>Early Taster</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Try Other Flavours (Zero Arrow) */}
          <div className="space-y-6">
            <h2 className="font-display font-extrabold text-3xl text-[#1E1210]">Try other flavours.</h2>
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
                      {o.line}
                    </p>
                    <h3 className="font-display font-bold text-xl mt-0.5">{o.name}</h3>
                    <p className="font-display font-extrabold text-lg text-[#1E1210] mt-1.5">
                      ₹{o.pouchPrice}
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
