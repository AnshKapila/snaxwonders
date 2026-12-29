import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Building2, Store, Truck } from "lucide-react";

const PARTNER_TYPES = [
  { label: "Neighbourhood Retailers", icon: Store },
  { label: "Wholesalers", icon: Building2 },
  { label: "Distributors", icon: Truck },
];

export function WholesaleBand() {
  return (
    <section
      id="wholesale"
      className="w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16"
      style={{
        background:
          "radial-gradient(circle at 22% 20%, #FFE4BA 0%, #FFB86C 52%, #E87428 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Copy & Trade Partner Details (Content Master v2.0 Page 02 & 09) */}
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/85 font-body font-semibold text-xs uppercase tracking-wider text-[#1E1210]">
            Partner With Us · East Delhi Launch
          </span>

          <h2 className="font-display font-extrabold text-[40px] sm:text-[54px] lg:text-[64px] leading-[0.98] tracking-[-0.04em] text-[#1E1210]">
            Let&apos;s grow together.
          </h2>

          <p className="font-body text-base text-[#1E1210]/85 leading-relaxed max-w-xl">
            We welcome neighbourhood retailers, wholesalers and distributors who want to bring Snaxwonders to more snack shelves. Starting in East Delhi, connect with us to explore a partnership around our 3 flavours and accessible 20 g · ₹15 launch pack.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            {PARTNER_TYPES.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/85 font-body font-semibold text-xs text-[#1E1210]"
              >
                <Icon className="w-4 h-4 text-[#C84D09]" />
                {label}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/wholesale"
              className="snax-btn inline-flex items-center justify-center h-[54px] px-8 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E]"
            >
              Become a Trade Partner
            </Link>
            <Link
              href="/find-us"
              className="snax-btn inline-flex items-center justify-center h-[54px] px-7 rounded-full bg-white/85 text-[#1E1210] font-body font-semibold text-sm hover:bg-white"
            >
              Ask About Availability
            </Link>
          </div>
        </div>

        {/* Right Editorial Display */}
        <div className="lg:col-span-6">
          <div className="group relative w-full h-[360px] sm:h-[440px] rounded-[32px] overflow-hidden shadow-[0_32px_68px_-20px_rgba(30,18,16,0.3)]">
            <Image
              src="/images/editorial/east-delhi-kirana.jpg"
              alt="Snaxwonders Jowar Puffs hanging strip display at an East Delhi retail shop"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 backdrop-blur-md p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display font-extrabold text-base text-[#1E1210]">
                  3 Flavours · 20 g Launch Pack · ₹15
                </p>
                <p className="font-body text-xs text-[#5C4B44]">
                  Initial launch market: East Delhi, India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
