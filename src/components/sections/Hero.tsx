"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FRAME_COUNT = 22;

function getFramePath(index: number) {
  const num = String(Math.min(FRAME_COUNT, Math.max(1, index + 1))).padStart(2, "0");
  return `/hero-frames/frame-${num}.webp`;
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const targetFrameRef = useRef(0);
  const displayFrameRef = useRef(0);
  const lastDrawnRef = useRef(-1);
  const [scrollStage, setScrollStage] = useState<"idle" | "bursting" | "complete">("idle");

  // Draw a specific frame onto the canvas with exact object-fit: cover framing
  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // Cover math: anchor slightly toward right on narrow screens so packet & burst stay framed
    const scale = Math.max(cw / iw, ch / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const isMobile = rect.width < 768;
    const dx = isMobile ? cw - drawW * 0.96 : (cw - drawW) * 0.5;
    const dy = (ch - drawH) * 0.5;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, drawW, drawH);
  };

  // Preload all 22 WebP frames and run smooth rAF lerp loop
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loaded: HTMLImageElement[] = new Array(FRAME_COUNT);
    imagesRef.current = loaded;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new window.Image();
      img.decoding = "async";
      img.src = getFramePath(i);
      img.onload = () => {
        if (i === 0 && !reducedMotion) {
          drawFrame(0);
          lastDrawnRef.current = 0;
        }
        if (i === FRAME_COUNT - 1 && reducedMotion) {
          drawFrame(FRAME_COUNT - 1);
          lastDrawnRef.current = FRAME_COUNT - 1;
        }
      };
      loaded[i] = img;
    }

    if (reducedMotion) return;

    let rafId = 0;
    const tick = () => {
      displayFrameRef.current += (targetFrameRef.current - displayFrameRef.current) * 0.16;
      const idx = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.round(displayFrameRef.current))
      );

      if (idx !== lastDrawnRef.current) {
        drawFrame(idx);
        lastDrawnRef.current = idx;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    const onResize = () => {
      const idx = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.round(displayFrameRef.current))
      );
      drawFrame(idx);
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // GSAP Entrance + Pinned ScrollTrigger Scrub across all 22 frames
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-word", {
          yPercent: 105,
          opacity: 0,
          duration: 0.72,
          stagger: 0.06,
          ease: "power3.out",
        });

        gsap.from(".hero-fade", {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          delay: 0.22,
          ease: "power3.out",
        });

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: () => (window.innerWidth < 768 ? "+=150%" : "+=220%"),
          pin: true,
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            targetFrameRef.current = self.progress * (FRAME_COUNT - 1);

            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.04, self.progress)})`;
            }

            if (self.progress < 0.08) {
              setScrollStage("idle");
            } else if (self.progress < 0.92) {
              setScrollStage("bursting");
            } else {
              setScrollStage("complete");
            }
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const headlineWords = ["Light", "puff.", "Big", "crunch.", "Bold", "flavour."];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full h-[calc(100svh-88px)] min-h-[600px] overflow-hidden bg-[#FFF4E4]"
    >
      {/* Instant LCP Poster Fallback (Frame 01) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-frames/frame-01.webp"
        alt="Snaxwonders Cream & Onion Baked Jowar Puff in a sunlit golden farm"
        className="absolute inset-0 w-full h-full object-cover object-right md:object-center select-none pointer-events-none"
      />

      {/* Interactive Scroll-Scrubbed 22-Frame Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full z-10 pointer-events-none"
      />

      {/* Subtle Left-Edge Sunlit Readability Wash (Preserves full farm & packet vibrancy on the right) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background:
            "linear-gradient(95deg, rgba(255,248,236,0.72) 0%, rgba(255,248,236,0.34) 38%, rgba(255,248,236,0) 62%)",
        }}
      />

      {/* Left Editorial Hero Content */}
      <div className="relative z-30 h-full max-w-[1312px] mx-auto px-4 sm:px-8 lg:px-16 flex flex-col justify-between py-10 sm:py-14 lg:py-16">
        <div className="my-auto max-w-[540px] flex flex-col items-start">
          <h1 className="font-display font-extrabold text-[46px] sm:text-[64px] xl:text-[82px] leading-[0.94] tracking-[-0.04em] text-[#1E1210]">
            {headlineWords.map((word, idx) => (
              <span key={idx} className="inline-block overflow-hidden align-bottom mr-[0.22em]">
                <span className="hero-word inline-block">{word}</span>
              </span>
            ))}
          </h1>

          <p className="hero-fade font-body text-base sm:text-lg text-[#3D2B24] mt-5 max-w-[440px] leading-relaxed">
            Oven-baked whole jowar puffs. Clean healthy snacking crafted with international farm standards—never fried.
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-3.5 mt-7">
            <Link
              href="/shop"
              className="snax-btn inline-flex items-center justify-center gap-2.5 h-[54px] px-8 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E]"
            >
              <span>Shop Now</span>
              <span aria-hidden="true" className="snax-btn-icon inline-block">
                →
              </span>
            </Link>
            <a
              href="#flavour-spotlight"
              className="snax-btn inline-flex items-center justify-center gap-2 h-[54px] px-8 rounded-full bg-white/85 backdrop-blur-md text-[#1E1210] font-body font-semibold text-sm hover:bg-white"
            >
              <span>See Flavours</span>
              <span aria-hidden="true" className="snax-btn-icon inline-block">
                ↓
              </span>
            </a>
          </div>
        </div>

        {/* Bottom-Left Scroll Progress Indicator */}
        <div className="hero-fade flex items-center gap-3.5 max-w-[260px]">
          <div className="w-24 h-1 rounded-full bg-[#1E1210]/15 overflow-hidden shrink-0">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left rounded-full bg-[#1E1210]"
              style={{ transform: "scaleX(0.04)" }}
            />
          </div>
          <span className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#3D2B24]">
            {scrollStage === "idle"
              ? "Scroll to pop open"
              : scrollStage === "bursting"
              ? "Popping open..."
              : "Scroll to explore ↓"}
          </span>
        </div>
      </div>
    </section>
  );
}
