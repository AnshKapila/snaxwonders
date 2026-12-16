"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SnaxLogo } from "@/components/SnaxLogo";
import { useCart } from "@/components/CartContext";

const NAV_LINKS = [
  { label: "Shop", href: "#watch-and-shop" },
  { label: "Subscribe", href: "#mix-and-match" },
  { label: "Our Story", href: "#craft-and-founders" },
  { label: "Wholesale", href: "#wholesale" },
];

export function Navbar() {
  const { totalCount, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="w-full h-9 bg-[#1E1210] text-[#FFF6EE] flex items-center justify-center px-4">
        <p className="font-body font-semibold text-xs tracking-[0.25px] text-center">
          Free delivery above ₹499 &nbsp;·&nbsp; COD available
        </p>
      </div>

      {/* Sticky Floating Pill Navbar */}
      <header className="sticky top-0 z-40 px-4 sm:px-8 lg:px-16 py-3.5 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto max-w-[1312px] mx-auto bg-[#FFF6EE]/95 backdrop-blur-md border border-[#1E1210] rounded-full flex items-center justify-between transition-all duration-300 ${
            scrolled ? "px-4 sm:px-6 py-2 shadow-lg" : "px-5 sm:px-8 py-3"
          }`}
        >
          {/* Left Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body font-semibold text-[13px] text-[#1E1210] hover:text-[#D91E2A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden w-10 h-10 rounded-full border border-[#1E1210] flex items-center justify-center text-[#1E1210] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Centered Brand Logo Slot */}
          <a href="#top" aria-label="Snaxwonders Home" className="shrink-0">
            <SnaxLogo compact={scrolled} />
          </a>

          {/* Right CART Pill with Lime Count Badge */}
          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-3 bg-[#1E1210] text-[#FFF6EE] pl-5 pr-2 py-2 rounded-full font-body font-semibold text-sm hover:bg-[#D91E2A] transition-colors cursor-pointer"
          >
            <span>CART</span>
            <span className="w-7 h-7 rounded-full bg-[#82D943] text-[#1E1210] font-display font-bold text-[13px] flex items-center justify-center">
              {totalCount}
            </span>
          </button>
        </nav>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="pointer-events-auto lg:hidden max-w-[1312px] mx-auto mt-2 bg-[#FFF6EE] border border-[#1E1210] rounded-3xl p-5 flex flex-col gap-3 shadow-xl">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display font-bold text-lg text-[#1E1210] py-1.5 border-b border-[#1E1210]/10 last:border-none"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
