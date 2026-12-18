import React from "react";

const CLAIMS = [
  "OVEN-BAKED",
  "LIGHT PUFF",
  "BIG CRUNCH",
  "BOLD FLAVOUR",
  "WHOLE JOWAR",
  "100% VEGETARIAN",
];

export function ClaimsMarquee() {
  const repeated = [...CLAIMS, ...CLAIMS, ...CLAIMS, ...CLAIMS];

  return (
    <div
      aria-label="Snaxwonders highlights"
      className="w-full h-[75px] bg-[#1E1210] text-[#FFF6EE] flex items-center overflow-hidden border-y border-[#1E1210]"
    >
      <div className="animate-snax-marquee items-center">
        {repeated.map((claim, idx) => (
          <div key={idx} className="inline-flex items-center">
            <span className="font-display font-bold text-xl sm:text-2xl tracking-[0.8px] uppercase whitespace-nowrap px-8 sm:px-10">
              {claim}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#82D943] shrink-0" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
