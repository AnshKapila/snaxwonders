"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, ZoomIn, X, ImageIcon, Film } from "lucide-react";
import type { PdpMediaItem } from "@/data/pdp-catalog";

interface ProductGalleryProps {
  items: PdpMediaItem[];
  productName: string;
  cardGradient: string;
  founderPick?: boolean;
}

export function ProductGallery({
  items,
  productName,
  cardGradient,
  founderPick = false,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const activeItem = items[activeIndex] ?? items[0];

  const goPrev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const goNext = () => setActiveIndex((i) => (i + 1) % items.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const canZoom = activeItem.type === "image" && Boolean(activeItem.src);

  return (
    <div className="space-y-4" onKeyDown={handleKeyDown}>
      {/* Main Fixed-Aspect-Ratio Stage (Swipeable on mobile, Zoom on desktop) */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative aspect-[4/4.3] rounded-[30px] overflow-hidden flex items-center justify-center shadow-[0_26px_56px_-22px_rgba(90,48,29,0.22)] select-none"
        style={{ background: cardGradient }}
      >
        {activeItem.type === "video" ? (
          activeItem.src ? (
            <video
              key={activeItem.id}
              src={activeItem.src}
              poster={activeItem.poster}
              controls
              muted
              playsInline
              loop
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-[#1E1210]/85 text-[#FFF8F2] flex flex-col items-center justify-center text-center p-8 gap-3">
              <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center">
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </div>
              <p className="font-display font-bold text-lg">{activeItem.label}</p>
              <p className="font-body text-xs text-[#FFF8F2]/75 max-w-[260px]">
                {activeItem.slotHint ?? "Drop your 10-second product video here (aspect 4:4.3)"}
              </p>
            </div>
          )
        ) : activeItem.src ? (
          activeItem.id === "combo-pack-hero" ? (
            <div className="relative w-[300px] sm:w-[390px] h-[290px] sm:h-[360px] flex items-center justify-center">
              <div className="absolute left-0 sm:left-2 top-8 w-[142px] sm:w-[186px] h-[200px] sm:h-[262px] -rotate-[13deg] drop-shadow-[0_18px_24px_rgba(30,18,16,0.3)]">
                <Image
                  src="/images/products/tomato-oregano.png"
                  alt="Tomato & Oregano Jowar Puffs"
                  fill
                  priority
                  sizes="200px"
                  className="object-contain"
                />
              </div>
              <div className="absolute right-0 sm:right-2 top-8 w-[142px] sm:w-[186px] h-[200px] sm:h-[262px] rotate-[13deg] drop-shadow-[0_18px_24px_rgba(30,18,16,0.3)]">
                <Image
                  src="/images/products/cheese-herbs.png"
                  alt="Cheese & Herbs Jowar Puffs"
                  fill
                  priority
                  sizes="200px"
                  className="object-contain"
                />
              </div>
              <div className="relative z-10 w-[166px] sm:w-[218px] h-[236px] sm:h-[308px] drop-shadow-[0_24px_30px_rgba(30,18,16,0.36)]">
                <Image
                  src="/images/products/cream-onion.png"
                  alt="Cream & Onion Jowar Puffs"
                  fill
                  priority
                  sizes="220px"
                  className="object-contain"
                />
              </div>
            </div>
          ) : (
            <Image
              key={activeItem.id}
              src={activeItem.src}
              alt={activeItem.alt}
              fill
              priority={activeIndex === 0}
              sizes="(max-width: 1024px) 100vw, 48vw"
              className={
                activeItem.isTransparentCutout
                  ? "object-contain p-7 sm:p-10 drop-shadow-[0_22px_28px_rgba(30,18,16,0.28)]"
                  : "object-cover"
              }
            />
          )
        ) : (
          <div className="w-full h-full bg-[#FFF6EE]/90 text-[#1E1210] flex flex-col items-center justify-center text-center p-8 gap-2.5">
            <div className="w-14 h-14 rounded-2xl bg-[#1E1210]/8 flex items-center justify-center">
              <ImageIcon className="w-6 h-6 text-[#5C4B44]" />
            </div>
            <p className="font-display font-bold text-lg">{activeItem.label}</p>
            <p className="font-body text-xs text-[#5C4B44] max-w-[260px]">
              {activeItem.slotHint ?? `Image slot for ${productName} (4:4.3)`}
            </p>
          </div>
        )}

        {/* Founder's Pick Badge */}
        {founderPick && (
          <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-md bg-[#1E1210]/88 text-[#FFF8F2] font-body font-semibold text-[11px] uppercase tracking-wide">
            Founder&apos;s Pick
          </span>
        )}

        {/* Desktop Zoom Trigger */}
        {canZoom && (
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label={`Zoom ${activeItem.label}`}
            className="hidden sm:inline-flex items-center gap-1.5 absolute top-4 right-4 z-10 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-[#1E1210] font-body font-semibold text-xs hover:bg-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E1210]"
          >
            <ZoomIn className="w-3.5 h-3.5" />
            <span>Zoom</span>
          </button>
        )}

        {/* Prev / Next Controls */}
        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous media"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/85 backdrop-blur-md text-[#1E1210] flex items-center justify-center hover:bg-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E1210]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next media"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/85 backdrop-blur-md text-[#1E1210] flex items-center justify-center hover:bg-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E1210]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Counter Pill */}
        <span className="absolute bottom-3.5 right-4 z-10 px-2.5 py-1 rounded-full bg-[#1E1210]/75 text-[#FFF8F2] font-body font-semibold text-[11px]">
          {activeIndex + 1} / {items.length}
        </span>
      </div>

      {/* Thumbnail Strip */}
      <div
        role="tablist"
        aria-label="Product media thumbnails"
        className="grid grid-cols-5 gap-2.5"
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View ${item.label}`}
              onClick={() => setActiveIndex(idx)}
              className={`relative aspect-square rounded-2xl overflow-hidden flex flex-col items-center justify-center text-center p-1.5 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E1210] ${
                isActive
                  ? "ring-2 ring-[#1E1210] bg-[#FFF0E2]"
                  : "bg-[#FFF8F2] opacity-80 hover:opacity-100 ring-1 ring-[#1E1210]/10"
              }`}
            >
              {item.type === "video" ? (
                <div className="flex flex-col items-center justify-center gap-1 text-[#1E1210]">
                  <Film className="w-4 h-4" />
                  <span className="font-body font-semibold text-[10px] leading-tight">
                    Video
                  </span>
                </div>
              ) : item.src ? (
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  sizes="96px"
                  className={item.isTransparentCutout ? "object-contain p-1.5" : "object-cover"}
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-1 text-[#5C4B44]">
                  <ImageIcon className="w-4 h-4" />
                  <span className="font-body font-semibold text-[9px] leading-tight line-clamp-2">
                    {item.label}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Desktop Lightbox Zoom Modal */}
      {zoomOpen && canZoom && activeItem.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Zoomed view of ${activeItem.label}`}
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 bg-[#1E1210]/85 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl aspect-[4/4.3] rounded-[32px] overflow-hidden flex items-center justify-center"
            style={{ background: cardGradient }}
          >
            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              fill
              sizes="(max-width: 768px) 100vw, 680px"
              className={activeItem.isTransparentCutout ? "object-contain p-8" : "object-cover"}
            />
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoom"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#1E1210] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
