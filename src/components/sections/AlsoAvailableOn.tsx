import React from "react";
import { ALSO_AVAILABLE_ON } from "@/data/products";

export function AlsoAvailableOn() {
  return (
    <section
      aria-label="Also available on"
      className="w-full bg-[#FFF6EE] border-y border-[#1E1210] py-8 px-4 sm:px-8 lg:px-16"
    >
      <div className="max-w-[1312px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
        <p className="font-display font-bold text-sm uppercase tracking-[0.14em] text-[#5C4B44] shrink-0">
          Also Available On
        </p>
        <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3">
          {ALSO_AVAILABLE_ON.map((platform) => (
            <div
              key={platform.name}
              className="px-5 py-2.5 rounded-full bg-[#FFE8D6] border border-[#1E1210] flex items-center gap-2.5"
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
