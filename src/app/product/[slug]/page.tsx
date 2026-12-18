"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ShieldCheck, Truck, RotateCcw, Plus, Minus, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PRODUCTS, FREE_SHIPPING_THRESHOLD } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { useCart } from "@/components/CartContext";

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
  const [openAccordion, setOpenAccordion] = useState<number>(0);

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
    <div className="min-h-screen flex flex-col bg-[#FFE8D6] text-[#1E1210]">
      <Navbar />
      <main className="flex-1 bg-[#F6F6F6] py-10 lg:py-16 px-4 sm:px-8 lg:px-16">
        <div className="max-w-[1312px] mx-auto space-y-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs font-body text-[#5C4B44] flex items-center gap-2">
            <Link href="/" className="hover:text-[#1E1210]">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-[#1E1210]">Shop</Link>
            <span>/</span>
            <span className="font-semibold text-[#1E1210]">{product.name}</span>
          </nav>

          {/* Conventional High-Converting 2-Column Top */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div
                className="relative aspect-[4/4.3] rounded-[24px] border border-[#1E1210] overflow-hidden flex items-center justify-center"
                style={{ backgroundColor: product.theme.tint }}
              >
                <Image
                  src={gallery[activePhoto].src}
                  alt={`${product.name} — ${gallery[activePhoto].label}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
                {product.isFoundersPick && (
                  <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#82D943] border border-[#1E1210] font-body font-semibold text-xs">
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
                    className={`relative aspect-square rounded-xl overflow-hidden border transition-all cursor-pointer ${
                      activePhoto === i
                        ? "border-[#1E1210] ring-2 ring-[#1E1210]"
                        : "border-[#1E1210]/25 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image src={img.src} alt={img.label} fill sizes="120px" className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Conventional Buy Box */}
            <div className="lg:col-span-6 rounded-[24px] bg-white border border-[#1E1210] p-6 sm:p-8 space-y-6">
              <div>
                <p className="font-body font-semibold text-xs uppercase tracking-[1.3px] text-[#147A3B]">
                  {product.line} · 100% Vegetarian
                </p>
                <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.035em] text-[#1E1210] mt-1">
                  {product.name}
                </h1>
                <p className="font-body text-base text-[#5C4B44] mt-2">{product.tagline}</p>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="font-display font-bold text-4xl text-[#1E1210]">₹{finalUnitPrice}</span>
                {subscribe && (
                  <span className="font-body text-sm text-[#5C4B44] line-through">₹{basePrice}</span>
                )}
                <span className="font-body text-xs text-[#5C4B44]">
                  {unit === "pouch"
                    ? `per ${product.weightGrams}g pouch`
                    : `per single-flavour box (${product.pouchesPerBox} pouches)`}
                </span>
              </div>

              {/* Pouch vs Box Selector */}
              <div className="space-y-2">
                <p className="font-body font-semibold text-xs uppercase tracking-wider text-[#5C4B44]">
                  Select Format
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setUnit("pouch")}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      unit === "pouch"
                        ? "bg-[#FFE8D6] border-[#1E1210] ring-1 ring-[#1E1210]"
                        : "bg-[#F6F6F6] border-[#1E1210]/25"
                    }`}
                  >
                    <div className="font-display font-bold text-base">Single Pouch</div>
                    <div className="font-body text-xs text-[#5C4B44]">₹{product.pouchPrice} · {product.weightGrams}g</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit("box")}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      unit === "box"
                        ? "bg-[#FFE8D6] border-[#1E1210] ring-1 ring-[#1E1210]"
                        : "bg-[#F6F6F6] border-[#1E1210]/25"
                    }`}
                  >
                    <div className="font-display font-bold text-base">Whole Box</div>
                    <div className="font-body text-xs text-[#5C4B44]">
                      ₹{product.boxPrice} · {product.pouchesPerBox} pouches (1 flavour)
                    </div>
                  </button>
                </div>
              </div>

              {/* Subscribe Toggle */}
              <div className="flex items-center justify-between p-4 rounded-xl bg-[#FFF6EE] border border-[#1E1210]">
                <div>
                  <p className="font-display font-bold text-base">Subscribe Monthly &amp; Save 15%</p>
                  <p className="font-body text-xs text-[#5C4B44]">Auto-delivered monthly · Cancel anytime</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={subscribe}
                  onClick={() => setSubscribe((v) => !v)}
                  className={`w-12 h-7 rounded-full border border-[#1E1210] p-0.5 cursor-pointer transition-colors ${
                    subscribe ? "bg-[#82D943]" : "bg-white"
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-[#1E1210] transition-transform ${
                      subscribe ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* Qty + Primary Add to Cart */}
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center h-[54px] rounded-full border border-[#1E1210] bg-[#F6F6F6] px-2">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 flex items-center justify-center cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-display font-bold text-base">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-9 h-9 flex items-center justify-center cursor-pointer"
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
                  className="snax-btn flex-1 h-[54px] rounded-full bg-[#1E1210] text-[#FFF6EE] font-body font-semibold text-sm hover:bg-[#D91E2A] cursor-pointer"
                >
                  Add to Cart — ₹{lineTotal} →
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
                className="pt-4 border-t border-[#1E1210]/15 space-y-2"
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
                    className="flex-1 px-4 py-2.5 rounded-full border border-[#1E1210] text-sm"
                  />
                  <button
                    type="submit"
                    className="snax-btn px-5 py-2.5 rounded-full bg-[#FFE8D6] border border-[#1E1210] text-xs font-body font-semibold cursor-pointer"
                  >
                    Check
                  </button>
                </div>
                {pincodeMsg && (
                  <p className="text-xs text-[#147A3B] font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    {pincodeMsg}
                  </p>
                )}
              </form>

              {/* Reassurance Row */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#1E1210]/15 text-[11px] font-body font-medium text-[#5C4B44]">
                <span className="flex items-center gap-1.5"><Truck className="w-4 h-4 text-[#147A3B]" /> Shiprocket</span>
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#147A3B]" /> FSSAI Verified</span>
                <span className="flex items-center gap-1.5"><RotateCcw className="w-4 h-4 text-[#147A3B]" /> Easy Support</span>
              </div>
            </div>
          </div>

          {/* Nutrition Per 100g & Compliance Accordion (Mandatory per Sitemap) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 rounded-[24px] bg-[#FFF6EE] border border-[#1E1210] p-6 sm:p-8 space-y-5">
              <h2 className="font-display font-bold text-3xl text-[#1E1210]">What&apos;s inside.</h2>
              <div className="flex flex-wrap gap-2">
                {product.nutrition.pillars.map((pillar) => (
                  <span
                    key={pillar}
                    className="px-3 py-1 rounded-full bg-white border border-[#1E1210] font-body font-semibold text-xs"
                  >
                    {pillar}
                  </span>
                ))}
              </div>
              <div className="divide-y divide-[#1E1210]/15 border-y border-[#1E1210]/15">
                {product.nutrition.per100g.map((row) => (
                  <div key={row.label} className="flex justify-between py-3 text-sm">
                    <span className="font-body text-[#5C4B44]">{row.label} (per 100g)</span>
                    <span className="font-display font-bold text-[#1E1210]">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[24px] bg-white border border-[#1E1210] p-6 sm:p-8 space-y-4">
              <h2 className="font-display font-bold text-3xl text-[#1E1210]">
                Compliance &amp; Pack Details
              </h2>
              {[
                { title: "Full Ingredients", body: product.nutrition.ingredients },
                { title: "Allergens & Storage", body: `${product.nutrition.allergens} ${product.nutrition.shelfLife}` },
                {
                  title: "FSSAI & Legal Metrology",
                  body: "Manufactured & packed by Opa A.H Food & Beverage Pvt. Ltd., G.F., P No. 7/3 Kh No. 804, Plot No. 3, Vishwas Nagar, Shahdara, East Delhi-110032. 100% Vegetarian. Exact FSSAI licence number and batch MRP printed on every pack and GST invoice.",
                },
              ].map((item, idx) => (
                <div key={item.title} className="border-b border-[#1E1210]/20 pb-4 last:border-none">
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(openAccordion === idx ? -1 : idx)}
                    className="w-full flex items-center justify-between text-left font-display font-bold text-lg py-1 cursor-pointer"
                  >
                    <span>{item.title}</span>
                    <span>{openAccordion === idx ? "−" : "+"}</span>
                  </button>
                  {openAccordion === idx && (
                    <p className="font-body text-sm text-[#5C4B44] mt-2 leading-relaxed">
                      {item.body}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Complete Your Order */}
          <div className="space-y-6">
            <h2 className="font-display font-bold text-3xl text-[#1E1210]">Try other flavours.</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {others.map((o) => (
                <Link
                  key={o.id}
                  href={`/product/${o.slug}`}
                  className="snax-card rounded-[18px] bg-white border border-[#1E1210] p-4 flex items-center gap-4"
                >
                  <div
                    className="relative w-20 h-24 rounded-xl overflow-hidden shrink-0 border border-[#1E1210]/15"
                    style={{ backgroundColor: o.theme.tint }}
                  >
                    <Image src={o.image} alt={o.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-body font-semibold uppercase text-[#5C4B44]">{o.line}</p>
                    <h3 className="font-display font-bold text-lg">{o.name}</h3>
                    <p className="font-display font-bold text-sm mt-1">₹{o.pouchPrice}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 shrink-0" />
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
