import React from "react";
import Link from "next/link";
import { FORMAT_COMPARISON } from "@/data/products";

export function CompareSnacksBand() {
  return (
    <section
      id="compare-snacks"
      className="w-full py-20 lg:py-24 px-4 sm:px-8 lg:px-16"
      style={{
        background: "linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
              Format &amp; Crunch
            </p>
            <h2 className="font-display font-extrabold text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.0] tracking-[-0.035em] text-[#1E1210] mt-1">
              What makes Snaxwonders different?
            </h2>
          </div>
          <Link
            href="/shop"
            className="font-body font-semibold text-sm text-[#1E1210] underline underline-offset-4 hover:text-[#C84D09] shrink-0"
          >
            Choose Your Flavour →
          </Link>
        </div>

        {/* Clean Comparison Table */}
        <div className="rounded-[28px] bg-white shadow-[0_18px_44px_-18px_rgba(90,48,29,0.12)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#1E1210] text-[#FFF8F2]">
                  <th
                    scope="col"
                    className="py-4 px-6 sm:px-8 font-display font-bold text-sm sm:text-base w-[32%]"
                  >
                    If you enjoy…
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-6 sm:px-8 font-display font-bold text-sm sm:text-base"
                  >
                    Discover Snaxwonders for…
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E1210]/10 font-body text-sm sm:text-[15px]">
                {FORMAT_COMPARISON.map((row) => (
                  <tr
                    key={row.ifYouEnjoy}
                    className="hover:bg-[#FFF8F2]/80 transition-colors"
                  >
                    <td className="py-5 px-6 sm:px-8 font-display font-bold text-base sm:text-lg text-[#1E1210]">
                      {row.ifYouEnjoy}
                    </td>
                    <td className="py-5 px-6 sm:px-8 text-[#5C4B44] leading-relaxed">
                      {row.discover}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="font-body text-xs text-[#5C4B44]">
          The comparison describes format, grain and flavour, not nutritional superiority.
        </p>
      </div>
    </section>
  );
}
