"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SnaxLogo } from "@/components/SnaxLogo";
import { useCart } from "@/components/CartContext";

const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Subscribe", href: "/subscribe" },
  { label: "Our Story", href: "/our-story" },
  { label: "Wholesale", href: "/wholesale" },
];

export function Navbar() {
  const { totalCount, openCart } = useCart();
  const pathname = usePathname();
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

      {/* Sticky Floating Pill Navbar: Logo Left | Links Center | Cart Right */}
      <header className="sticky top-0 z-40 px-4 sm:px-8 lg:px-16 py-3.5 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto max-w-[1312px] mx-auto snax-glass rounded-full flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? "px-4 sm:px-6 py-2 shadow-xl" : "px-5 sm:px-8 py-3"
          }`}
        >
          {/* Leftmost: Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden w-9 h-9 rounded-full bg-white/70 border border-white/90 shadow-sm flex items-center justify-center text-[#1E1210] cursor-pointer active:scale-95 transition-transform"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <Link href="/" aria-label="Snaxwonders Home" className="shrink-0">
              <SnaxLogo compact={scrolled} />
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`font-body font-semibold text-[13px] transition-colors relative py-1 ${
                    isActive
                      ? "text-[#D91E2A] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#D91E2A]"
                      : "text-[#1E1210] hover:text-[#D91E2A]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Rightmost: Glossy CART Pill with Glowing Lime Count Badge */}
          <button
            type="button"
            onClick={openCart}
            className="snax-btn inline-flex items-center gap-3 bg-gradient-to-br from-[#2B1A17] to-[#160C0A] text-[#FFF8F2] pl-5 pr-2 py-2 rounded-full font-body font-semibold text-sm shadow-lg cursor-pointer"
          >
            <span>CART</span>
            <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#9CF05B] to-[#6EC732] text-[#1E1210] font-display font-bold text-[13px] flex items-center justify-center shadow-[0_0_12px_rgba(130,217,67,0.65)]">
              {totalCount}
            </span>
          </button>
        </nav>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="pointer-events-auto lg:hidden max-w-[1312px] mx-auto mt-2 snax-glass rounded-3xl p-5 flex flex-col gap-3 shadow-2xl">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="font-display font-bold text-lg text-[#1E1210] py-1.5 border-b border-[#1E1210]/10"
            >
              Home
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display font-bold text-lg text-[#1E1210] py-1.5 border-b border-[#1E1210]/10 last:border-none"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/mix-and-match"
              onClick={() => setMobileOpen(false)}
              className="font-display font-bold text-lg text-[#D91E2A] py-1.5"
            >
              Mix &amp; Match Builder
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
