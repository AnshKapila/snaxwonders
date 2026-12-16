import React from "react";

interface SnaxLogoProps {
  className?: string;
  compact?: boolean;
}

/**
 * Swap-ready Brand Logo Slot for Snaxwonders (Opa A.H Food & Beverage Pvt. Ltd.)
 * Replace the inner SVG markup directly with the final client-supplied SVG when ready.
 */
export function SnaxLogo({ className = "", compact = false }: SnaxLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Packaging-inspired AH Crest Emblem */}
      <svg
        width={compact ? 30 : 36}
        height={compact ? 30 : 36}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="32" cy="32" r="29.5" fill="#147A3B" stroke="#F5A623" strokeWidth="3.5" />
        {/* Stylized Grain Sprig */}
        <path
          d="M42 15C46.5 19.5 48 26.5 44.5 32.5"
          stroke="#F5A623"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M17.5 39C18 30.5 23.5 25 30 23.5C25.5 28.5 23.5 34.5 23.5 41"
          fill="#82D943"
          opacity="0.85"
        />
        {/* AH Monogram */}
        <path
          d="M21 44L30 19L39 44M24.5 36H35.5"
          stroke="#FFF6EE"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Arched-feel Packaging Wordmark Slot */}
      <span className="flex flex-col leading-none">
        <span className="font-display font-bold text-[19px] sm:text-[21px] tracking-[-0.04em] text-[#5C2E14]">
          SNAXWONDERS
        </span>
        <span className="h-[2px] w-full rounded-full bg-[#147A3B] mt-0.5 opacity-85" />
      </span>
    </span>
  );
}
