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

type FrameSource = ImageBitmap | HTMLImageElement;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<(FrameSource | null)[]>(new Array(FRAME_COUNT).fill(null));
  const currentProgressRef = useRef(0);
  const rafPendingRef = useRef(false);

  const [loadPct, setLoadPct] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [scrollStage, setScrollStage] = useState<"idle" | "bursting" | "complete">("idle");

  // Helper: draw one source with exact cover framing
  const drawSourceCover = (
    ctx: CanvasRenderingContext2D,
    src: FrameSource,
    cw: number,
    ch: number,
    isMobile: boolean
  ) => {
    const iw = "naturalWidth" in src ? src.naturalWidth : src.width;
    const ih = "naturalHeight" in src ? src.naturalHeight : src.height;
    if (!iw || !ih) return;

    const scale = Math.max(cw / iw, ch / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const dx = isMobile ? cw - drawW * 0.96 : (cw - drawW) * 0.5;
    const dy = (ch - drawH) * 0.5;
    ctx.drawImage(src, dx, dy, drawW, drawH);
  };

  // Render exact fractional frame with sub-frame alpha crossfade (zero stepping)
  const renderProgress = (progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const exact = Math.min(FRAME_COUNT - 1, Math.max(0, progress * (FRAME_COUNT - 1)));
    const lowIdx = Math.floor(exact);
    const highIdx = Math.min(FRAME_COUNT - 1, Math.ceil(exact));
    const blend = exact - lowIdx;

    const lowSrc = framesRef.current[lowIdx];
    const highSrc = framesRef.current[highIdx];
    const isMobile = rect.width < 768;

    ctx.globalAlpha = 1;
    if (lowSrc) {
      drawSourceCover(ctx, lowSrc, canvas.width, canvas.height, isMobile);
    }
    if (highSrc && highIdx !== lowIdx && blend > 0.01) {
      ctx.globalAlpha = blend;
      drawSourceCover(ctx, highSrc, canvas.width, canvas.height, isMobile);
      ctx.globalAlpha = 1;
    }
  };

  // Pre-fetch & GPU-decode all 22 frames into ImageBitmaps before releasing preloader
  useEffect(() => {
    let cancelled = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let loadedCount = 0;

    // Safety release so slow networks never stall
    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) setIsReady(true);
    }, 3500);

    const loadSingleFrame = async (i: number) => {
      const url = getFramePath(i);
      try {
        if (typeof window.createImageBitmap === "function") {
          const res = await fetch(url);
          const blob = await res.blob();
          const bitmap = await window.createImageBitmap(blob);
          if (!cancelled) {
            framesRef.current[i] = bitmap;
          }
        } else {
          const img = new window.Image();
          img.src = url;
          await img.decode();
          if (!cancelled) {
            framesRef.current[i] = img;
          }
        }
      } catch {
        // Fallback to standard Image if fetch/bitmap fails
        const img = new window.Image();
        img.src = url;
        framesRef.current[i] = img;
      } finally {
        if (!cancelled) {
          loadedCount += 1;
          setLoadPct(Math.round((loadedCount / FRAME_COUNT) * 100));
          if (i === 0 && !reducedMotion) {
            renderProgress(0);
          }
          if (loadedCount === FRAME_COUNT) {
            window.clearTimeout(safetyTimer);
            renderProgress(reducedMotion ? 1 : currentProgressRef.current);
            setIsReady(true);
          }
        }
      }
    };

    for (let i = 0; i < FRAME_COUNT; i++) {
      void loadSingleFrame(i);
    }

    const onResize = () => {
      renderProgress(reducedMotion ? 1 : currentProgressRef.current);
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      window.removeEventListener("resize", onResize);
      framesRef.current.forEach((f) => {
        if (f && "close" in f && typeof f.close === "function") {
          f.close();
        }
      });
    };
  }, []);

  // Direct 1:1 ScrollTrigger scrub (no triple-lerp fighting Lenis)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: () => (window.innerWidth < 768 ? "+=125%" : "+=165%"),
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            currentProgressRef.current = self.progress;

            if (!rafPendingRef.current) {
              rafPendingRef.current = true;
              window.requestAnimationFrame(() => {
                renderProgress(currentProgressRef.current);
                rafPendingRef.current = false;
              });
            }

            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.04, self.progress)})`;
            }

            if (self.progress < 0.06) {
              setScrollStage("idle");
            } else if (self.progress < 0.94) {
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

  return (
    <>
      {/* Custom Branded Preloader Curtain — Smoothly releases once GPU ImageBitmaps are ready */}
      <div
        aria-hidden={isReady}
        className={`fixed inset-0 z-[100] bg-[#FFF7EC] flex flex-col items-center justify-center px-6 transition-opacity duration-500 ${
          isReady ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="text-center space-y-5 max-w-xs w-full flex flex-col items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/ah-logo.png"
            alt="Snaxwonders Logo"
            className="w-16 h-16 object-contain"
          />
          <p className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] text-[#1E1210]">
            SNAXWONDERS
          </p>
          <p className="font-body text-xs uppercase tracking-[0.18em] text-[#5C4B44]">
            Wonder in every crunch
          </p>
          <div className="w-full h-1.5 rounded-full bg-[#1E1210]/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#1E1210] transition-all duration-150"
              style={{ width: `${Math.max(8, loadPct)}%` }}
            />
          </div>
          <p className="font-display font-bold text-xs text-[#5C4B44]">{loadPct}%</p>
        </div>
      </div>

      <section
        id="top"
        ref={sectionRef}
        className="relative w-full h-[100svh] min-h-[620px] overflow-hidden bg-[#FFF4E4]"
      >
        {/* Instant LCP Poster Fallback (Frame 01) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-frames/frame-01.webp"
          alt="Snaxwonders Cream & Onion Baked Jowar Puff in a sunlit golden farm"
          className="absolute inset-0 w-full h-full object-cover object-right md:object-center select-none pointer-events-none"
        />

        {/* GPU-Decoded Crossfaded 22-Frame Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full z-10 pointer-events-none"
        />

        {/* Subtle Left-Edge Sunlit Readability Wash */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(95deg, rgba(255,248,236,0.78) 0%, rgba(255,248,236,0.38) 40%, rgba(255,248,236,0) 64%)",
          }}
        />

        {/* Left Editorial Hero Content (H1 reduced to 64px desktop per design system lock) */}
        <div className="relative z-30 h-full max-w-[1312px] mx-auto px-4 sm:px-8 lg:px-16 flex flex-col justify-between pt-24 sm:pt-28 pb-10 sm:pb-14">
          <div className="my-auto max-w-[520px] flex flex-col items-start">
            <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#9A3A08] mb-3">
              Light Puff · Big Crunch · Bold Flavour
            </p>

            <h1 className="font-display font-extrabold text-[40px] sm:text-[52px] xl:text-[64px] leading-[0.98] tracking-[-0.035em] text-[#1E1210]">
              देसी Grain.
              <br />
              Global Taste.
            </h1>

            <p className="font-body text-sm sm:text-base text-[#3D2B24] mt-5 max-w-[430px] leading-relaxed">
              Meet Snaxwonders Jowar Puffs—a familiar Indian grain reimagined into airy, crispy bites in three bold seasonings for your everyday snack break.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mt-7">
              <a
                href="#flavour-spotlight"
                className="snax-btn inline-flex items-center justify-center gap-2.5 h-[52px] px-7 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E]"
              >
                <span>Explore Our Flavours</span>
              </a>
              <Link
                href="/find-us"
                className="snax-btn inline-flex items-center justify-center gap-2 h-[52px] px-7 rounded-full border border-[#1E1210]/35 bg-transparent text-[#1E1210] font-body font-semibold text-sm hover:bg-[#1E1210]/8"
              >
                <span>Find Snaxwonders</span>
              </Link>
            </div>
          </div>

          {/* Bottom-Left Scroll Progress Indicator */}
          <div className="flex items-center gap-3.5 max-w-[260px]">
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
    </>
  );
}
