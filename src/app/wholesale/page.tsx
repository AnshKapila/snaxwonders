"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Building2, Coffee, Hotel, Store, Gift, CheckCircle2 } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const BUYERS = [
  { title: "Cafes & Coffee Bars", icon: Coffee, desc: "Clean counter grab-and-go baked pouches paired with coffee or cold drinks." },
  { title: "Hotels & Hospitality", icon: Hotel, desc: "Minibar-ready oven-baked puffs with international farm-inspired packaging." },
  { title: "Office Pantries", icon: Building2, desc: "Monthly recurring pantry boxes for modern teams in Delhi/NCR." },
  { title: "Retail & Supermarkets", icon: Store, desc: "High-visibility stand-up pouches with strong repeat appeal." },
  { title: "Corporate & Event Gifting", icon: Gift, desc: "Curated gifting hampers built from whole single-flavour boxes." },
];

export default function WholesalePage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFE8D6] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="w-full bg-[#82D943] border-b border-[#1E1210] py-14 lg:py-20 px-4 sm:px-8 lg:px-16">
          <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF6EE] border border-[#1E1210] font-body font-semibold text-xs uppercase tracking-wider">
                Wholesale, Corporate &amp; Events
              </span>
              <h1 className="font-display font-bold text-[44px] sm:text-[62px] leading-[0.95] tracking-[-0.04em]">
                Healthier snacks for your cafe, hotel, or office.
              </h1>
              <p className="font-body text-base text-[#1E1210]/90 max-w-xl leading-relaxed">
                Direct-from-Delhi whole-box supply with automated GST invoicing, flexible starter MOQs, and tasting samples for Delhi/NCR and pan-India partners.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#enquiry-form"
                  className="snax-btn px-7 py-3.5 rounded-full bg-[#1E1210] text-[#FFF6EE] font-body font-semibold text-sm hover:bg-[#D91E2A]"
                >
                  Request Wholesale Pricing →
                </a>
                <a
                  href="https://wa.me/919958878351?text=Hi%20Snaxwonders%2C%20we%20want%20to%20request%20a%20wholesale%20sample%20box."
                  target="_blank"
                  rel="noreferrer"
                  className="snax-btn px-7 py-3.5 rounded-full bg-[#FFF6EE] border border-[#1E1210] text-[#1E1210] font-body font-semibold text-sm"
                >
                  WhatsApp Direct
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-[340px] sm:h-[420px] rounded-[28px] overflow-hidden border border-[#1E1210] shadow-xl">
                <Image
                  src="/images/editorial/wholesale-cafe.jpg"
                  alt="Snaxwonders wholesale cafe and pantry display"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Who We Serve */}
        <section className="w-full bg-[#FFF6EE] py-16 lg:py-24 px-4 sm:px-8 lg:px-16">
          <div className="max-w-[1312px] mx-auto space-y-10">
            <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.035em]">
              Who we supply.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {BUYERS.map(({ title, icon: Icon, desc }) => (
                <div
                  key={title}
                  className="rounded-2xl bg-white border border-[#1E1210] p-5 space-y-3 hover:-translate-y-1 transition-transform"
                >
                  <span className="w-11 h-11 rounded-xl bg-[#FFE8D6] border border-[#1E1210] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#147A3B]" />
                  </span>
                  <h3 className="font-display font-bold text-lg leading-tight">{title}</h3>
                  <p className="font-body text-xs text-[#5C4B44] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Range & Formats + Enquiry Form */}
        <section id="enquiry-form" className="w-full bg-[#F6F6F6] py-16 lg:py-24 px-4 sm:px-8 lg:px-16 border-t border-[#1E1210]/15">
          <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display font-bold text-4xl tracking-[-0.035em]">
                3 Launch Flavours. Whole-Box Supply.
              </h2>
              <p className="font-body text-sm text-[#5C4B44] leading-relaxed">
                Every wholesale carton is packed by single flavour for shelf longevity and crispness. GSTIN billing and Delhi/NCR priority dispatch included.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {PRODUCTS.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl p-3 border border-[#1E1210] bg-white flex items-center gap-3"
                  >
                    <div className="relative w-12 h-16 rounded-md overflow-hidden shrink-0">
                      <Image src={p.image} alt={p.name} fill sizes="48px" className="object-cover" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-sm leading-tight">{p.name}</p>
                      <p className="font-body text-[11px] text-[#5C4B44]">{p.line}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[24px] bg-white border border-[#1E1210] p-6 sm:p-8">
              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#147A3B] mx-auto" />
                  <h3 className="font-display font-bold text-2xl">Enquiry Received!</h3>
                  <p className="font-body text-sm text-[#5C4B44] max-w-md mx-auto">
                    Thank you! Shiva &amp; Shama&apos;s wholesale team at Opa A.H will reach out within 24 hours with pricing and sample box options.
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
                  <h3 className="font-display font-bold text-2xl">Request Pricing or a Sample Box</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      type="text"
                      placeholder="Business / Company Name"
                      className="px-4 py-3 rounded-xl border border-[#1E1210] text-sm"
                    />
                    <select className="px-4 py-3 rounded-xl border border-[#1E1210] text-sm bg-white">
                      <option>Cafe / Restaurant</option>
                      <option>Hotel / Hospitality</option>
                      <option>Office Pantry</option>
                      <option>Retail Store / Supermarket</option>
                      <option>Corporate / Event Gifting</option>
                    </select>
                    <input
                      required
                      type="text"
                      placeholder="City (e.g. Delhi / Gurugram / Noida)"
                      className="px-4 py-3 rounded-xl border border-[#1E1210] text-sm"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="WhatsApp / Phone Number"
                      className="px-4 py-3 rounded-xl border border-[#1E1210] text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Estimated monthly box volume (optional)"
                    className="w-full px-4 py-3 rounded-xl border border-[#1E1210] text-sm"
                  />
                  <textarea
                    rows={3}
                    placeholder="Tell us if you'd like a tasting sample box or custom corporate gifting quantities..."
                    className="w-full px-4 py-3 rounded-xl border border-[#1E1210] text-sm"
                  />
                  <button
                    type="submit"
                    className="snax-btn w-full h-[54px] rounded-full bg-[#1E1210] text-[#FFF6EE] font-body font-semibold text-sm hover:bg-[#D91E2A] cursor-pointer"
                  >
                    Submit Wholesale Enquiry →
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
