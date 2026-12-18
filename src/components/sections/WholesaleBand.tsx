import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, Coffee, Hotel, Store, Gift } from "lucide-react";

const AUDIENCES = [
  { label: "Cafes", icon: Coffee },
  { label: "Hotels", icon: Hotel },
  { label: "Office Pantries", icon: Building2 },
  { label: "Retail Shelves", icon: Store },
  { label: "Corporate Gifting", icon: Gift },
];

export function WholesaleBand() {
  return (
    <section
      id="wholesale"
      className="w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16"
      style={{
        background:
          "radial-gradient(circle at 22% 20%, #C7F89B 0%, #82D943 55%, #55B31C 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Copy & B2B Details */}
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/95 shadow-sm font-body font-semibold text-xs uppercase tracking-wider text-[#1E1210]">
            Wholesale, Corporate &amp; Events
          </span>

          <h2 className="font-display font-extrabold text-[44px] sm:text-[56px] lg:text-[64px] leading-[0.96] tracking-[-0.04em] text-[#1E1210]">
            Good crunch travels everywhere.
          </h2>

          <p className="font-body text-base text-[#1E1210]/85 leading-relaxed max-w-xl">
            Stocking healthier oven-baked snacks for your cafe counter, hotel minibars, office pantry, or corporate gifting hampers? We deliver fresh whole-box batches directly from Delhi with GST invoicing and flexible MOQs.
          </p>

          {/* 5 Frosted Audience Chips */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            {AUDIENCES.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/80 backdrop-blur-md border border-white/95 shadow-sm font-body font-semibold text-xs text-[#1E1210]"
              >
                <Icon className="w-4 h-4 text-[#147A3B]" />
                {label}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/wholesale"
              className="snax-btn inline-flex items-center justify-center gap-2.5 h-[56px] px-8 rounded-full bg-gradient-to-br from-[#2D1B18] to-[#150B09] text-[#FFF8F2] font-body font-semibold text-sm shadow-xl"
            >
              <span>Wholesale &amp; Bulk Enquiries</span>
              <ArrowUpRight className="w-5 h-5 snax-btn-icon-diag" />
            </Link>
            <a
              href="https://wa.me/919958878351?text=Hi%20Snaxwonders%2C%20I%27m%20interested%20in%20a%20wholesale%20or%20corporate%20order."
              target="_blank"
              rel="noreferrer"
              className="snax-btn inline-flex items-center justify-center h-[56px] px-7 rounded-full bg-white/80 backdrop-blur-md border border-white/95 text-[#1E1210] font-body font-semibold text-sm shadow-md hover:bg-white"
            >
              WhatsApp B2B Desk
            </a>
          </div>
        </div>

        {/* Right Editorial Cafe / Pantry Photography */}
        <div className="lg:col-span-6">
          <div className="group relative w-full h-[360px] sm:h-[440px] rounded-[32px] overflow-hidden shadow-[0_32px_68px_-20px_rgba(30,18,16,0.35)] ring-1 ring-white/50">
            <Image
              src="/images/editorial/wholesale-cafe.jpg"
              alt="Snaxwonders snack pouches displayed in wooden crates at a sunlit cafe counter"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display font-extrabold text-base text-[#1E1210]">
                  Delhi / NCR Same-Week Dispatch
                </p>
                <p className="font-body text-xs text-[#5C4B44]">
                  Sample tasting boxes available for cafes, offices &amp; retailers.
                </p>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#1A8F47] to-[#0E5A2B] text-[#FFF8F2] font-body font-semibold text-[11px] shadow-sm">
                GST Ready
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
