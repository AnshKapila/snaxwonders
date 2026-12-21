"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FOUNDER_REASONS } from "@/data/products";

const STORY_SLIDES = [
  {
    id: "founders",
    eyebrow: "Shiva Pawar & Shama Pawar · Founders",
    title: "Honouring Opa Axel.",
    copy: "Our company name carries a personal meaning. The initials A.H. in Opa A.H. Food & Beverage Pvt. Ltd. honour Axel Haensel, remembered by the family as Opa Axel. Snaxwonders began with one simple question: what would make people choose jowar when they crave a crunchy snack?",
    image: "/images/editorial/people-sharing.jpg",
    imageAlt: "Two co-founders sharing a warm moment together",
    footerLeft: "Opa A.H. Food & Beverage Pvt. Ltd.",
    footerRight: "East Delhi, India",
    bg: "linear-gradient(155deg, #2D1B18 0%, #173B2D 100%)",
    dark: true,
  },
  {
    id: "mission",
    eyebrow: "Our Mission",
    title: "Everyday snacking, reimagined.",
    copy: "To transform familiar Indian grains into delicious, accessible oven-baked snacks through distinct flavours, enjoyable airy textures, and convenient 20 g launch packs.",
    image: "/images/editorial/craft-jowar.jpg",
    imageAlt: "Golden whole jowar stalks in sunlight",
    footerLeft: "Taste. Roots. Accessibility.",
    footerRight: "3 Launch Flavours",
    bg: "radial-gradient(circle at 80% 20%, #FFF0D4 0%, #F7CF96 60%, #E5A55D 100%)",
    dark: false,
  },
  {
    id: "vision",
    eyebrow: "Our Vision",
    title: "Indian grains. Wider possibilities.",
    copy: "To build a loved Indian millet-led snack brand, expanding from East Delhi through trusted retail and distribution partnerships and developing new ways to bring familiar grains into modern snacking.",
    image: "/images/editorial/founders-kitchen.jpg",
    imageAlt: "Golden countryside farm horizon",
    footerLeft: "Desi Grain. Global Taste.",
    footerRight: "Discover Our Story",
    bg: "linear-gradient(155deg, #2D1B18 0%, #4A2314 100%)",
    dark: true,
  },
];

export function FoundersBento() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const goToSlide = (idx: number) => {
    const clamped = (idx + STORY_SLIDES.length) % STORY_SLIDES.length;
    setActiveSlide(clamped);
    if (sliderRef.current) {
      const card = sliderRef.current.children[clamped] as HTMLElement | undefined;
      card?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    }
  };

  return (
    <section
      id="founders-story"
      className="w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16 overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 82% 20%, rgba(255, 196, 140, 0.42), transparent 46%), linear-gradient(180deg, #FFF3E8 0%, #FFE7D3 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto space-y-10">
        {/* Header + Interactive Slider Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
              Our Story &amp; Founders
            </p>
            <h2 className="font-display font-extrabold text-[40px] sm:text-[54px] lg:text-[64px] leading-[0.98] tracking-[-0.04em] text-[#1E1210]">
              A family inspiration. A new beginning.
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              type="button"
              onClick={() => goToSlide(activeSlide - 1)}
              aria-label="Previous story slide"
              className="w-12 h-12 rounded-full bg-white text-[#1E1210] flex items-center justify-center hover:bg-[#1E1210] hover:text-[#FFF8F2] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeSlide + 1)}
              aria-label="Next story slide"
              className="w-12 h-12 rounded-full bg-[#1E1210] text-[#FFF8F2] flex items-center justify-center hover:bg-[#3A231E] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Interactive Horizontal Slider Track (Move Individually) */}
        <div
          ref={sliderRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            const width = el.clientWidth * 0.85;
            if (width > 0) {
              const idx = Math.min(STORY_SLIDES.length - 1, Math.round(el.scrollLeft / width));
              if (idx !== activeSlide) setActiveSlide(idx);
            }
          }}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
        >
          {STORY_SLIDES.map((slide) => (
            <article
              key={slide.id}
              className={`snap-start shrink-0 w-[90vw] sm:w-[82vw] lg:w-[860px] rounded-[32px] p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-7 items-center shadow-[0_24px_54px_-18px_rgba(30,18,16,0.22)] ${
                slide.dark ? "text-[#FFF8F2]" : "text-[#1E1210]"
              }`}
              style={{ background: slide.bg }}
            >
              {/* Left Two-Person / Story Photo */}
              <div className="md:col-span-5">
                <div className="relative w-full aspect-[4/4.3] rounded-[22px] overflow-hidden shadow-lg">
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    sizes="(max-width: 768px) 85vw, 340px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Right Copy */}
              <div className="md:col-span-7 flex flex-col justify-between h-full space-y-5">
                <div className="space-y-3">
                  <p
                    className={`font-body font-semibold text-xs uppercase tracking-[0.12em] ${
                      slide.dark ? "text-[#FFD8A8]" : "text-[#9A3A08]"
                    }`}
                  >
                    {slide.eyebrow}
                  </p>
                  <h3 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.04] tracking-[-0.03em]">
                    {slide.title}
                  </h3>
                  <p
                    className={`font-body text-sm sm:text-[15px] leading-[1.7] ${
                      slide.dark ? "text-[#FFF8F2]/88" : "text-[#1E1210]/85"
                    }`}
                  >
                    {slide.copy}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t flex items-center justify-between text-xs font-body font-semibold uppercase tracking-wider ${
                    slide.dark
                      ? "border-white/15 text-[#FFF8F2]/75"
                      : "border-[#1E1210]/15 text-[#1E1210]/75"
                  }`}
                >
                  <span>{slide.footerLeft}</span>
                  <span>{slide.footerRight}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Slide Dots + Link to Full Story */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2">
            {STORY_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Go to ${s.title}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === idx ? "w-9 bg-[#1E1210]" : "w-2.5 bg-[#1E1210]/25"
                }`}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="hidden sm:inline font-body text-xs text-[#5C4B44]">
              {FOUNDER_REASONS[activeSlide % FOUNDER_REASONS.length].title}
            </span>
            <Link
              href="/our-story"
              className="snax-btn px-7 py-3 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-xs uppercase tracking-wider hover:bg-[#3A231E]"
            >
              Discover Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
