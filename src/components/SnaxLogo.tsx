import React from "react";
import Image from "next/image";

interface SnaxLogoProps {
  className?: string;
  compact?: boolean;
}

/**
 * Official Brand Logo for Snaxwonders (Opa A.H. Food & Beverage Pvt. Ltd.)
 */
export function SnaxLogo({ className = "", compact = false }: SnaxLogoProps) {
  const size = compact ? 34 : 40;

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <Image
        src="/images/brand/ah-logo.png"
        alt="Opa A.H. Snaxwonders Logo"
        width={size}
        height={size}
        priority
        className="shrink-0 object-contain"
      />

      <span className="flex flex-col leading-none">
        <span className="font-display font-bold text-[19px] sm:text-[21px] tracking-[-0.04em] text-[#5C2E14]">
          SNAXWONDERS
        </span>
        <span className="h-[2px] w-full rounded-full bg-[#147A3B] mt-0.5 opacity-85" />
      </span>
    </span>
  );
}
