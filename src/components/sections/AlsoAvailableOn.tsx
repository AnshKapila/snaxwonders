import React from "react";
import { ALSO_AVAILABLE_ON } from "@/data/products";

export function AlsoAvailableOn() {
  return (
    <section
      aria-label="Also available on"
      className="w-full py-10 px-4 sm:px-8 lg:px-16"
      style={{
        background: "linear-gradient(180deg, #FFF8F2 0%, #FFF2E6 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
        <p className="font-display font-bold text-sm uppercase tracking-[0.14em] text-[#5C4B44] shrink-0">
          Also Available On
        </p>
        <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3">
          {ALSO_AVAILABLE_ON.map((platform) => (
            <div
              key={platform.name}
              className="px-5 py-2.5 rounded-full bg-white/85 backdrop-blur-md border border-white/95 shadow-[0_10px_24px_-12px_rgba(90,48,29,0.16)] flex items-center gap-2.5 hover:-translate-y-0.5 transition-transform duration-200"
            >
              <span className="font-display font-bold text-sm text-[#1E1210]">
                {platform.name}
              </span>
              <span className="text-[10px] font-body font-semibold uppercase tracking-wider text-[#147A3B]">
                {platform.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
