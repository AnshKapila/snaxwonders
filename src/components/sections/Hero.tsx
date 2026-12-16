"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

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
          scale: 0.94,
          duration: 0.85,
          stagger: 0.1,
          delay: 0.2,
          ease: "power3.out",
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
      duration: 0.8,
      ease: "power3.out",
    });
  };

  const headlineWords = ["The", "snack", "that", "replaces", "your", "namkeen."];

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative w-full overflow-hidden pt-6 pb-14 lg:pb-20 px-4 sm:px-8 lg:px-16"
    >
      {/* Continuous Warm Sunlit Background Image with Peach Editorial Wash */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/editorial/hero-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(255,232,214,0.92) 0%, rgba(255,232,214,0.80) 52%, rgba(255,210,175,0.68) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1312px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Copy Column (Clean, zero eyebrow clutter, zero COD footer line) */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <h1 className="font-display font-bold text-[48px] sm:text-[66px] xl:text-[86px] leading-[0.94] tracking-[-0.04em] text-[#1E1210] max-w-[710px]">
            {headlineWords.map((word, idx) => (
              <span key={idx} className="inline-block overflow-hidden align-bottom mr-[0.22em]">
                <span className="hero-word inline-block">{word}</span>
              </span>
            ))}
          </h1>

          <p className="hero-fade font-body text-base sm:text-lg text-[#1E1210]/90 mt-6 max-w-[473px] leading-relaxed">
            Roasted jowar and oats puffs. Light, crunchy, made in Delhi.
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-3.5 mt-8">
            <Link
              href="/shop"
              className="snax-btn inline-flex items-center justify-center gap-2.5 h-[56px] px-8 rounded-full bg-[#1E1210] text-[#FFF6EE] font-body font-semibold text-sm hover:bg-[#D91E2A]"
            >
              <span>Shop Now</span>
              <span aria-hidden="true" className="snax-btn-icon inline-block">
                →
              </span>
            </Link>
            <a
              href="#flavour-spotlight"
              className="snax-btn inline-flex items-center justify-center gap-2 h-[56px] px-8 rounded-full bg-[#FFF6EE]/85 backdrop-blur-sm border border-[#1E1210] text-[#1E1210] font-body font-semibold text-sm hover:bg-[#1E1210] hover:text-[#FFF6EE]"
            >
              <span>See Flavours</span>
              <span aria-hidden="true" className="snax-btn-icon inline-block">
                ↓
              </span>
            </a>
          </div>
        </div>

        {/* Right Roasted Pouch Editorial Stage (Open canvas — outer container removed) */}
        <div className="lg:col-span-6">
          <div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-full h-[430px] sm:h-[520px] lg:h-[552px] overflow-visible select-none"
          >
            {/* Subtle Ambient Sun Glow */}
            <div className="parallax-back absolute inset-0 flex items-center justify-center pointer-events-none opacity-45">
              <div className="w-[340px] sm:w-[440px] h-[340px] sm:h-[440px] rounded-full bg-[#FFBE88]/60 blur-2xl" />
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

            {/* Foreground Depth-of-Field Puffs */}
            <div
              className="parallax-front absolute top-14 right-16 z-30 w-12 h-7 rounded-full bg-[#E5A93C] border border-[#1E1210]/30 shadow-lg pointer-events-none"
              style={{ transform: "rotate(22deg)", filter: "blur(0.6px)" }}
            />
            <div
              className="parallax-front absolute bottom-28 left-10 z-30 w-10 h-6 rounded-full bg-[#F5B73B] border border-[#1E1210]/25 shadow-md pointer-events-none"
              style={{ transform: "rotate(-22deg)", filter: "blur(1.2px)" }}
            />

            {/* Lime Circular BIG CRUNCH Badge */}
            <div className="parallax-front absolute bottom-10 right-6 sm:right-8 z-30 w-[84px] h-[84px] sm:w-[89px] sm:h-[89px] rounded-full bg-[#82D943] border border-[#1E1210] flex items-center justify-center text-center shadow-md">
              <span className="font-display font-bold text-[14px] sm:text-[15px] leading-[18px] text-[#1E1210]">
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
