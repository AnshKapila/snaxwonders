import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SUBSCRIPTIONS_ENABLED } from "@/data/features";

export function Footer() {
  return (
    <footer className="w-full bg-[#1E1210] text-[#FFF8F2] pt-16 pb-8 px-4 sm:px-8 lg:px-16 overflow-hidden">
      <div className="max-w-[1312px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-4 space-y-2.5">
            <div className="flex items-center gap-3 mb-1">
              <Image
                src="/images/brand/ah-logo.png"
                alt="Opa A.H. Snaxwonders Logo"
                width={44}
                height={44}
                className="object-contain shrink-0"
              />
              <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#FFB86C]">
                देसी GRAIN. GLOBAL TASTE.
              </p>
            </div>
            <p className="font-display font-extrabold text-[30px] sm:text-[32px] leading-[1.06] tracking-[-0.025em] text-[#FFF8F2] max-w-[340px]">
              Wonder in
              <br />
              every crunch.
            </p>
            <p className="font-body text-xs text-[#FFF8F2]/70 pt-1 leading-relaxed">
              OPA A.H FOOD &amp; BEVERAGE PRIVATE LIMITED · Vishwas Nagar, Shahdara, East Delhi — 110032
              <br />
              FSSAI Lic. No. 13326003000420 · GSTIN 07AAFCO3727L1Z6
            </p>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#FFB86C]">
              PRODUCTS
            </p>
            <ul className="space-y-2 font-body text-[13px] text-[#FFF8F2]/85">
              <li><Link href="/shop" className="hover:text-[#FFB86C]">Shop All</Link></li>
              <li><Link href="/why-jowar" className="hover:text-[#FFB86C]">Why Jowar</Link></li>
              <li><Link href="/mix-and-match" className="hover:text-[#FFB86C]">Mix &amp; Match</Link></li>
              {SUBSCRIPTIONS_ENABLED && (
                <li><Link href="/subscribe" className="hover:text-[#FFB86C]">Subscribe</Link></li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#FFB86C]">
              SNAXWONDERS
            </p>
            <ul className="space-y-2 font-body text-[13px] text-[#FFF8F2]/85">
              <li><Link href="/our-story" className="hover:text-[#FFB86C]">Our Story</Link></li>
              <li><Link href="/wholesale" className="hover:text-[#FFB86C]">Partner With Us</Link></li>
              <li><Link href="/find-us" className="hover:text-[#FFB86C]">Find Snaxwonders</Link></li>
              <li><Link href="/contact" className="hover:text-[#FFB86C]">Contact Us</Link></li>
              <li><Link href="/faq" className="hover:text-[#FFB86C]">FAQs</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#FFB86C]">
              POLICIES &amp; LEGAL
            </p>
            <ul className="space-y-2 font-body text-[13px] text-[#FFF8F2]/85">
              <li><Link href="/privacy" className="hover:text-[#FFB86C]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#FFB86C]">Terms &amp; Conditions</Link></li>
              <li><Link href="/shipping" className="hover:text-[#FFB86C]">Shipping &amp; Delivery</Link></li>
              <li><Link href="/returns" className="hover:text-[#FFB86C]">Returns &amp; Refunds</Link></li>
            </ul>
          </div>
        </div>

        <div className="py-6 sm:py-8 border-b border-white/15 overflow-hidden text-center">
          <div className="font-display font-extrabold text-[12vw] xl:text-[184px] leading-[0.88] tracking-[-0.045em] text-[#FFF8F2] select-none whitespace-nowrap">
            SNAXWONDERS
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-body text-xs text-[#FFF8F2]/75">
          <span>© Snaxwonders · OPA A.H FOOD &amp; BEVERAGE PRIVATE LIMITED · CIN U10799DC2026PTC475054</span>
          <span>Refer to product packaging for verified ingredients, allergens, nutrition &amp; MRP.</span>
        </div>
      </div>
    </footer>
  );
}
