"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const PARTNER_REASONS = [
  {
    title: "Distinct range",
    desc: "Three recognisable flavour combinations built around jowar—Cream & Onion, Cheese & Herbs, and Tomato & Oregano.",
  },
  {
    title: "Accessible entry price",
    desc: "A compact 20 g · ₹15 launch pack designed for everyday snack discovery.",
  },
  {
    title: "Shared growth ambition",
    desc: "Connect directly with our team to discuss your territory and stocking needs as we expand from East Delhi.",
  },
];

export default function WholesalePage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        {/* Hero — Content Master v2.0 Page 09 */}
        <section
          className="w-full py-16 lg:py-22 px-4 sm:px-8 lg:px-16"
          style={{
            background:
              "radial-gradient(circle at 22% 20%, #FFE4BA 0%, #FFB86C 52%, #E87428 100%)",
          }}
        >
          <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#1E1210]/80">
                Partner With Snaxwonders · Retail &amp; Distribution
              </p>
              <h1 className="font-display font-extrabold text-[42px] sm:text-[54px] xl:text-[64px] leading-[0.96] tracking-[-0.04em]">
                Bring a fresh snack choice to your shelves.
              </h1>
              <p className="font-body text-base text-[#1E1210]/85 max-w-xl leading-relaxed">
                Snaxwonders brings together a familiar Indian grain, three distinctive flavours and an accessible launch pack. We welcome neighbourhood retailers, wholesalers and distributors who want to explore a business partnership as we begin our journey in East Delhi.
              </p>

              {/* 3 Stat Tiles (3 Flavours · 20 g · ₹15) */}
              <div className="grid grid-cols-3 gap-3 max-w-md pt-1">
                <div className="rounded-2xl bg-white/85 p-3.5">
                  <p className="font-display font-extrabold text-2xl text-[#1E1210]">3</p>
                  <p className="font-body text-xs text-[#5C4B44]">Flavours</p>
                </div>
                <div className="rounded-2xl bg-white/85 p-3.5">
                  <p className="font-display font-extrabold text-2xl text-[#1E1210]">20 g</p>
                  <p className="font-body text-xs text-[#5C4B44]">Launch pack</p>
                </div>
                <div className="rounded-2xl bg-white/85 p-3.5">
                  <p className="font-display font-extrabold text-2xl text-[#1E1210]">₹15</p>
                  <p className="font-body text-xs text-[#5C4B44]">Launch Pack</p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#enquiry-form"
                  className="snax-btn inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E]"
                >
                  Become a Trade Partner
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-[340px] sm:h-[420px] rounded-[32px] overflow-hidden shadow-[0_28px_60px_-20px_rgba(30,18,16,0.3)]">
                <Image
                  src="/images/editorial/east-delhi-kirana.jpg"
                  alt="Snaxwonders Jowar Puffs hanging strip display at an East Delhi retail shop"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Why Explore a Partnership? */}
        <section
          className="w-full py-16 lg:py-24 px-4 sm:px-8 lg:px-16"
          style={{
            background: "linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)",
          }}
        >
          <div className="max-w-[1312px] mx-auto space-y-10">
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.035em]">
              Why explore a partnership?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PARTNER_REASONS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[26px] bg-white shadow-[0_16px_38px_-16px_rgba(90,48,29,0.14)] p-7 space-y-2.5"
                >
                  <h3 className="font-display font-bold text-xl text-[#1E1210]">{item.title}</h3>
                  <p className="font-body text-sm text-[#5C4B44] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trade Enquiry Form */}
        <section
          id="enquiry-form"
          className="w-full py-16 lg:py-24 px-4 sm:px-8 lg:px-16"
          style={{
            background: "linear-gradient(180deg, #FFF3E8 0%, #FFE8D4 100%)",
          }}
        >
          <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display font-extrabold text-4xl tracking-[-0.035em]">
                Tell us about your business.
              </h2>
              <p className="font-body text-sm text-[#5C4B44] leading-relaxed">
                Share your market, business type and the outlets you serve. We can discuss supply possibilities and trade terms based on your requirements.
              </p>
              <div className="space-y-3">
                {PRODUCTS.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl p-3.5 bg-white shadow-[0_12px_28px_-14px_rgba(90,48,29,0.12)] flex items-center gap-3.5"
                  >
                    <div
                      className="relative w-12 h-16 rounded-xl overflow-hidden shrink-0"
                      style={{ background: p.theme.cardGradient }}
                    >
                      <Image src={p.image} alt={p.name} fill sizes="48px" className="object-cover" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-sm leading-tight">{p.name}</p>
                      <p className="font-body text-xs text-[#5C4B44]">
                        {p.weightGrams} g launch pack · ₹{p.pouchPrice}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[30px] bg-white shadow-[0_24px_56px_-18px_rgba(90,48,29,0.14)] p-6 sm:p-9">
              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#C84D09] mx-auto" />
                  <h3 className="font-display font-bold text-2xl">Trade Enquiry Submitted</h3>
                  <p className="font-body text-sm text-[#5C4B44] max-w-md mx-auto">
                    Thank you for your enquiry. Our team will review your details and contact you regarding the next steps.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <h3 className="font-display font-extrabold text-2xl">Trade Enquiry</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      type="text"
                      placeholder="Your Name & Business Name *"
                      className="px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                    />
                    <input
                      required
                      type="text"
                      placeholder="Phone or Email *"
                      className="px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                    />
                    <input
                      required
                      type="text"
                      placeholder="City & PIN Code *"
                      className="px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                    />
                    <select className="px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40">
                      <option>Retailer</option>
                      <option>Wholesaler</option>
                      <option>Distributor</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    placeholder="Areas & outlets served / estimated requirement (optional)"
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                  />
                  <textarea
                    rows={3}
                    placeholder="Message (optional)"
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                  />
                  <button
                    type="submit"
                    className="snax-btn w-full h-[54px] rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E] cursor-pointer"
                  >
                    Submit Trade Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
