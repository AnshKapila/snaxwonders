"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SnaxLogo } from "@/components/SnaxLogo";
import { useCart } from "@/components/CartContext";

const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Why Jowar", href: "/why-jowar" },
  { label: "Our Story", href: "/our-story" },
  { label: "Partner With Us", href: "/wholesale" },
  { label: "Find Us", href: "/find-us" },
];

export function Navbar() {
  const { totalCount, openCart } = useCart();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [passedHero, setPassedHero] = useState(!isHome);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      if (!isHome) {
        setPassedHero(true);
        return;
      }
      const heroEl = document.getElementById("top");
      const pinContainer =
        heroEl?.parentElement?.classList.contains("pin-spacer")
          ? heroEl.parentElement
          : heroEl;
      if (pinContainer) {
        setPassedHero(pinContainer.getBoundingClientRect().bottom <= 72);
      } else {
        setPassedHero(window.scrollY > window.innerHeight * 2);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  const isTransparent = isHome && !passedHero && !mobileOpen;

  return (
    <>
      {/* Top Announcement Bar (shown on subpages; omitted on Home so Hero starts flush at y=0) */}
      {!isHome && (
        <div className="w-full h-9 bg-[#1E1210] text-[#FFF8F2] flex items-center justify-center px-4">
          <p className="font-body font-semibold text-xs tracking-[0.25px] text-center">
            Free delivery above ₹499 &nbsp;·&nbsp; COD available
          </p>
        </div>
      )}

      {/* Top-Attached Full-Width Navbar — Transparent throughout Hero, solid after Hero finishes */}
      <header
        className={`${
          isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
        } z-50 w-full transition-all duration-300 ${
          isTransparent
            ? "bg-transparent border-b border-transparent py-4"
            : scrolled
            ? "bg-[#FFF8F2]/95 backdrop-blur-md border-b border-[#1E1210]/10 py-2.5"
            : "bg-[#FFF8F2]/95 backdrop-blur-md border-b border-[#1E1210]/10 py-3.5"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="max-w-[1312px] mx-auto px-4 sm:px-8 lg:px-16 flex items-center justify-between gap-4"
        >
          {/* Leftmost: Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden w-9 h-9 rounded-full bg-[#FFF0E2] flex items-center justify-center text-[#1E1210] cursor-pointer active:scale-95 transition-transform"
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
                      ? "text-[#C84D09] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#C84D09]"
                      : "text-[#1E1210] hover:text-[#C84D09]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Rightmost: Clean CART Button (Zero Glow) */}
          <button
            type="button"
            onClick={openCart}
            className="snax-btn inline-flex items-center gap-3 bg-[#1E1210] text-[#FFF8F2] pl-5 pr-2 py-2 rounded-full font-body font-semibold text-sm hover:bg-[#3A231E] cursor-pointer"
          >
            <span>CART</span>
            <span className="w-7 h-7 rounded-full bg-[#FFE4C4] text-[#1E1210] font-display font-bold text-[13px] flex items-center justify-center">
              {totalCount}
            </span>
          </button>
        </nav>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="lg:hidden w-full bg-[#FFF8F2] border-t border-[#1E1210]/10 mt-2.5 px-6 py-4 flex flex-col gap-3">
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
              className="font-display font-bold text-lg text-[#C84D09] py-1.5"
            >
              Mix &amp; Match Builder
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
