import React from "react";
import { SAMPLE_REVIEWS } from "@/data/products";

export function Testimonials() {
  const row1 = SAMPLE_REVIEWS.filter((r) => r.row === 1);
  const row2 = SAMPLE_REVIEWS.filter((r) => r.row === 2);

  return (
    <section
      className="w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16 overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 20% 25%, rgba(255, 200, 145, 0.45), transparent 48%), linear-gradient(180deg, #FFF3E8 0%, #FFE6D0 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-display font-extrabold text-[42px] sm:text-[56px] lg:text-[66px] leading-[0.98] tracking-[-0.04em] text-[#1E1210]">
            Word on the crunch.
          </h2>
          <p className="font-body text-xs text-[#5C4B44]">
            Early-taster notes from our pre-launch tasting rounds
          </p>
        </div>

        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {row1.map((review) => (
            <article
              key={review.tag}
              className="rounded-[26px] bg-white/85 backdrop-blur-md border border-white/95 shadow-[0_18px_42px_-18px_rgba(90,48,29,0.16)] p-7 flex flex-col justify-between min-h-[176px] hover:-translate-y-1.5 hover:-rotate-1 hover:shadow-[0_28px_56px_-18px_rgba(90,48,29,0.22)] transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shadow-sm"
                    style={{ backgroundColor: review.accent }}
                  />
                  <span className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#5C4B44]">
                    {review.tag}
                  </span>
                </div>
                <p className="font-display font-bold text-[20px] leading-[1.32] tracking-[-0.015em] text-[#1E1210] mt-3.5">
                  {review.quote}
                </p>
              </div>
              <p className="font-body font-semibold text-[10px] uppercase tracking-[1.1px] text-[#5C4B44] text-right mt-4">
                EARLY TASTER
              </p>
            </article>
          ))}
        </div>

        {/* Row 2 (Staggered on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 md:pl-8">
          {row2.map((review) => (
            <article
              key={review.tag}
              className="rounded-[26px] bg-white/85 backdrop-blur-md border border-white/95 shadow-[0_18px_42px_-18px_rgba(90,48,29,0.16)] p-7 flex flex-col justify-between min-h-[176px] hover:-translate-y-1.5 hover:rotate-1 hover:shadow-[0_28px_56px_-18px_rgba(90,48,29,0.22)] transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shadow-sm"
                    style={{ backgroundColor: review.accent }}
                  />
                  <span className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#5C4B44]">
                    {review.tag}
                  </span>
                </div>
                <p className="font-display font-bold text-[20px] leading-[1.32] tracking-[-0.015em] text-[#1E1210] mt-3.5">
                  {review.quote}
                </p>
              </div>
              <p className="font-body font-semibold text-[10px] uppercase tracking-[1.1px] text-[#5C4B44] text-right mt-4">
                EARLY TASTER
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
