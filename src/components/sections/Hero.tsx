"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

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
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          delay: 0.25,
          ease: "power3.out",
        });

        gsap.from(".hero-pouch", {
          y: 36,
          opacity: 0,
          scale: 0.92,
          duration: 0.85,
          stagger: 0.1,
          delay: 0.2,
          ease: "power3.out",
        });

        // Scroll-scrubbed depth drift as user leaves Hero
        gsap.to(".hero-bg-img", {
          scale: 1.12,
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        gsap.to(".parallax-front", {
          y: -46,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      });
    },
    { scope: containerRef }
  );

  // Desktop 3.5D cursor parallax
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024 || !stageRef.current) return;

    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(".parallax-back", {
      x: x * -14,
      y: y * -14,
      duration: 0.7,
      ease: "power2.out",
      overwrite: "auto",
    });
    gsap.to(".parallax-mid", {
      x: x * 16,
      y: y * 12,
      rotateY: x * 14,
      rotateX: -y * 10,
      duration: 0.65,
      ease: "power2.out",
      overwrite: "auto",
    });
    gsap.to(".parallax-front", {
      x: x * 30,
      y: y * 24,
      duration: 0.55,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(".parallax-back, .parallax-mid, .parallax-front", {
      x: 0,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  };

  const headlineWords = ["Light", "puff.", "Big", "crunch.", "Bold", "flavour."];

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative w-full overflow-hidden pt-6 pb-14 lg:pb-20 px-4 sm:px-8 lg:px-16"
    >
      {/* Continuous Warm Sunlit Background Image with Radiant Peach Studio Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/editorial/hero-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-bg-img object-cover object-center scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 75% 40%, rgba(255, 190, 130, 0.45) 0%, transparent 50%), linear-gradient(108deg, rgba(255,244,234,0.92) 0%, rgba(255,233,214,0.82) 52%, rgba(255,214,178,0.62) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <h1 className="font-display font-extrabold text-[48px] sm:text-[66px] xl:text-[86px] leading-[0.94] tracking-[-0.04em] text-[#1E1210] max-w-[710px]">
            {headlineWords.map((word, idx) => (
              <span key={idx} className="inline-block overflow-hidden align-bottom mr-[0.22em]">
                <span className="hero-word inline-block">{word}</span>
              </span>
            ))}
          </h1>

          <p className="hero-fade font-body text-base sm:text-lg text-[#5C4B44] mt-6 max-w-[473px] leading-relaxed">
            Oven-baked whole jowar puffs. Clean healthy snacking crafted with international farm standards—never fried.
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-3.5 mt-8">
            <Link
              href="/shop"
              className="snax-btn inline-flex items-center justify-center gap-2.5 h-[56px] px-8 rounded-full bg-gradient-to-br from-[#2D1B18] to-[#150B09] text-[#FFF8F2] font-body font-semibold text-sm shadow-[0_16px_32px_-12px_rgba(30,18,16,0.5)]"
            >
              <span>Shop Now</span>
              <span aria-hidden="true" className="snax-btn-icon inline-block">
                →
              </span>
            </Link>
            <a
              href="#flavour-spotlight"
              className="snax-btn inline-flex items-center justify-center gap-2 h-[56px] px-8 rounded-full bg-white/75 backdrop-blur-md border border-white/90 text-[#1E1210] font-body font-semibold text-sm shadow-[0_12px_28px_-12px_rgba(90,48,29,0.2)] hover:bg-white"
            >
              <span>See Flavours</span>
              <span aria-hidden="true" className="snax-btn-icon inline-block">
                ↓
              </span>
            </a>
          </div>
        </div>

        {/* Right Roasted Pouch Editorial Stage (Open-Air 3.5D Tilt) */}
        <div className="lg:col-span-6">
          <div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: "1100px" }}
            className="relative w-full h-[430px] sm:h-[520px] lg:h-[552px] overflow-visible select-none"
          >
            {/* Radiant Studio Sun Glow */}
            <div className="parallax-back absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className="w-[360px] sm:w-[460px] h-[360px] sm:h-[460px] rounded-full blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(255,190,120,0.45) 55%, transparent 75%)",
                }}
              />
            </div>

            {/* Ground Soft Shadow */}
            <div
              className="absolute bottom-[54px] left-1/2 -translate-x-1/2 w-[72%] h-7 rounded-full bg-[#5A301D]/25 pointer-events-none"
              style={{ filter: "blur(12px)" }}
            />

            {/* 3 Fanned Actual Pouches (Open-Air Floating Fan) */}
            <div
              className="parallax-mid absolute inset-0 flex items-center justify-center animate-snax-float lg:animate-none"
              style={{ filter: "drop-shadow(0 28px 34px rgba(30, 18, 16, 0.24))" }}
            >
              <div
                className="hero-pouch relative w-[160px] sm:w-[210px] h-[225px] sm:h-[296px] rounded-2xl overflow-hidden transition-transform duration-300"
                style={{ transform: "rotate(-14deg) translateX(24px)" }}
              >
                <Image
                  src="/images/products/tomato-oregano.jpg"
                  alt="Snaxwonders Tomato & Oregano Jowar Puff"
                  fill
                  priority
                  sizes="(max-width: 640px) 160px, 210px"
                  className="object-cover"
                />
              </div>

              <div
                className="hero-pouch relative z-20 w-[195px] sm:w-[260px] h-[275px] sm:h-[368px] rounded-2xl overflow-hidden transition-transform duration-300"
                style={{ transform: "rotate(-2deg) scale(1.06)" }}
              >
                <Image
                  src="/images/products/cream-onion.jpg"
                  alt="Snaxwonders Cream & Onion Jowar Puff"
                  fill
                  priority
                  sizes="(max-width: 640px) 195px, 260px"
                  className="object-cover"
                />
              </div>

              <div
                className="hero-pouch relative w-[160px] sm:w-[210px] h-[225px] sm:h-[296px] rounded-2xl overflow-hidden transition-transform duration-300"
                style={{ transform: "rotate(15deg) translateX(-24px)" }}
              >
                <Image
                  src="/images/products/cheese-herbs.jpg"
                  alt="Snaxwonders Cheese & Herbs Jowar Puff"
                  fill
                  priority
                  sizes="(max-width: 640px) 160px, 210px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Foreground Depth-of-Field Floating Glass Badges & Lit Puffs */}
            <div
              className="parallax-front absolute top-8 right-4 sm:right-6 z-30 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-white/95 shadow-[0_14px_28px_-10px_rgba(30,18,16,0.2)] font-body font-semibold text-[11px] text-[#1E1210] pointer-events-none"
            >
              🌾 Baked Whole Jowar
            </div>
            <div
              className="parallax-front absolute bottom-24 left-2 sm:left-4 z-30 w-11 h-7 rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle at 35% 30%, #FFE699, #E59A2B 70%, #B36910)",
                boxShadow: "0 12px 20px rgba(90, 48, 29, 0.25)",
                transform: "rotate(-22deg)",
                filter: "blur(0.8px)",
              }}
            />

            {/* Glossy 3D-Lit Lime BIG CRUNCH Seal (No black border) */}
            <div
              className="parallax-front absolute bottom-10 right-6 sm:right-8 z-30 w-[86px] h-[86px] sm:w-[92px] sm:h-[92px] rounded-full flex items-center justify-center text-center"
              style={{
                background: "linear-gradient(135deg, #A9F56B 0%, #6EC732 100%)",
                boxShadow:
                  "0 18px 34px -8px rgba(110, 199, 50, 0.6), inset 0 2px 4px rgba(255, 255, 255, 0.7)",
              }}
            >
              <span className="font-display font-extrabold text-[14px] sm:text-[15px] leading-[17px] text-[#1E1210]">
                BIG
                <br />
                CRUNCH
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
