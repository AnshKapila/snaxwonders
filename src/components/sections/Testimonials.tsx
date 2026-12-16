import React from "react";
import { SAMPLE_REVIEWS } from "@/data/products";

export function Testimonials() {
  const row1 = SAMPLE_REVIEWS.filter((r) => r.row === 1);
  const row2 = SAMPLE_REVIEWS.filter((r) => r.row === 2);

  return (
    <section className="w-full bg-[#FFE8D6] py-14 lg:py-20 px-4 sm:px-8 lg:px-16 overflow-hidden">
      <div className="max-w-[1312px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#1E1210]">
              05 / TESTIMONIALS
            </p>
            <h2 className="font-display font-bold text-[42px] sm:text-[56px] lg:text-[66px] leading-[1.02] tracking-[-0.04em] text-[#1E1210] mt-2">
              Word on the crunch.
            </h2>
          </div>
          <p className="font-body text-xs text-[#5C4B44]">
            Sample testimonials · replace with approved early-taster reviews
          </p>
        </div>

        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          {row1.map((review) => (
            <article
              key={review.tag}
              className="rounded-[16px] bg-[#FFF6EE] border border-[#1E1210] p-5 flex flex-col justify-between min-h-[152px] hover:-translate-y-1 hover:-rotate-1 transition-transform duration-300"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full border border-[#1E1210]"
                    style={{ backgroundColor: review.accent }}
                  />
                  <span className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#1E1210]">
                    {review.tag}
                  </span>
                </div>
                <p className="font-display font-bold text-[19px] leading-[1.28] tracking-[-0.015em] text-[#1E1210] mt-3">
                  {review.quote}
                </p>
              </div>
              <p className="font-body font-semibold text-[9px] uppercase tracking-[1.1px] text-[#5C4B44] text-right mt-4">
                SAMPLE REVIEW
              </p>
            </article>
          ))}
        </div>

        {/* Row 2 (Staggered slightly on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5 md:pl-8">
          {row2.map((review) => (
            <article
              key={review.tag}
              className="rounded-[16px] bg-[#FFF6EE] border border-[#1E1210] p-5 flex flex-col justify-between min-h-[152px] hover:-translate-y-1 hover:rotate-1 transition-transform duration-300"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full border border-[#1E1210]"
                    style={{ backgroundColor: review.accent }}
                  />
                  <span className="font-body font-semibold text-xs uppercase tracking-[1.35px] text-[#1E1210]">
                    {review.tag}
                  </span>
                </div>
                <p className="font-display font-bold text-[19px] leading-[1.28] tracking-[-0.015em] text-[#1E1210] mt-3">
                  {review.quote}
                </p>
              </div>
              <p className="font-body font-semibold text-[9px] uppercase tracking-[1.1px] text-[#5C4B44] text-right mt-4">
                SAMPLE REVIEW
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
