import React from "react";
import { SAMPLE_REVIEWS } from "@/data/products";

export function Testimonials() {
  const row1 = SAMPLE_REVIEWS.filter((r) => r.row === 1);
  const row2 = SAMPLE_REVIEWS.filter((r) => r.row === 2);

  return (
    <section className="w-full bg-[#FFE8D6] py-20 lg:py-28 px-4 sm:px-8 lg:px-16 overflow-hidden">
      <div className="max-w-[1312px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-display font-bold text-[42px] sm:text-[56px] lg:text-[66px] leading-[1.0] tracking-[-0.04em] text-[#1E1210]">
            Word on the crunch.
          </h2>
          <p className="font-body text-xs text-[#5C4B44]">
            Early-taster notes from our pre-launch tasting rounds
          </p>
        </div>

        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          {row1.map((review) => (
            <article
              key={review.tag}
              className="rounded-[18px] bg-[#FFF6EE] border border-[#1E1210] p-6 flex flex-col justify-between min-h-[164px] hover:-translate-y-1 hover:-rotate-1 transition-transform duration-300"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-[#1E1210]"
                    style={{ backgroundColor: review.accent }}
                  />
                  <span className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#1E1210]">
                    {review.tag}
                  </span>
                </div>
                <p className="font-display font-bold text-[19px] leading-[1.3] tracking-[-0.015em] text-[#1E1210] mt-3">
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5 md:pl-8">
          {row2.map((review) => (
            <article
              key={review.tag}
              className="rounded-[18px] bg-[#FFF6EE] border border-[#1E1210] p-6 flex flex-col justify-between min-h-[164px] hover:-translate-y-1 hover:rotate-1 transition-transform duration-300"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-[#1E1210]"
                    style={{ backgroundColor: review.accent }}
                  />
                  <span className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#1E1210]">
                    {review.tag}
                  </span>
                </div>
                <p className="font-display font-bold text-[19px] leading-[1.3] tracking-[-0.015em] text-[#1E1210] mt-3">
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
