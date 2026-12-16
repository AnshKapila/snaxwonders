import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-[#1E1210] text-[#FFF6EE] pt-16 pb-8 px-4 sm:px-8 lg:px-16 overflow-hidden">
      <div className="max-w-[1312px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#70534D]">
          <div className="lg:col-span-5 space-y-2.5">
            <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#82D943]">
              EAT HEALTHY &amp; STAY HEALTHY
            </p>
            <p className="font-display font-bold text-[30px] sm:text-[32px] leading-[1.06] tracking-[-0.025em] text-[#FFF6EE] max-w-[365px]">
              A little lighter.
              <br />A lot crunchier.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#82D943]">
              SNACKS
            </p>
            <ul className="space-y-2 font-body text-[13px] text-[#FFF6EE]/90">
              <li><Link href="/shop" className="hover:text-[#82D943]">Shop all</Link></li>
              <li><Link href="/mix-and-match" className="hover:text-[#82D943]">Mix &amp; Match</Link></li>
              <li><Link href="/subscribe" className="hover:text-[#82D943]">Subscribe &amp; Save</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#82D943]">
              SNAXWONDERS
            </p>
            <ul className="space-y-2 font-body text-[13px] text-[#FFF6EE]/90">
              <li><Link href="/our-story" className="hover:text-[#82D943]">Our Story</Link></li>
              <li><Link href="/wholesale" className="hover:text-[#82D943]">Wholesale</Link></li>
              <li><Link href="/#faq" className="hover:text-[#82D943]">FAQs</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#82D943]">
              TRUST &amp; SUPPORT
            </p>
            <ul className="space-y-2 font-body text-[13px] text-[#FFF6EE]/90">
              <li><Link href="/#faq" className="hover:text-[#82D943]">Delivery &amp; returns</Link></li>
              <li><Link href="/our-story" className="hover:text-[#82D943]">Nutrition &amp; FSSAI</Link></li>
              <li>
                <a
                  href="https://wa.me/919958878351"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#82D943]"
                >
                  WhatsApp Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="py-6 sm:py-8 border-b border-[#70534D] overflow-hidden text-center">
          <div className="font-display font-bold text-[12vw] xl:text-[184px] leading-[0.88] tracking-[-0.045em] text-[#FFF6EE] select-none whitespace-nowrap">
            SNAXWONDERS
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-body text-xs text-[#FFF6EE]/80">
          <span>© Snaxwonders · Opa A.H Food &amp; Beverage Pvt. Ltd. · Delhi-110032</span>
          <span>FSSAI licence details: see product packaging.</span>
        </div>
      </div>
    </footer>
  );
}
