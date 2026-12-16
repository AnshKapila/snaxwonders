"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { SUBSCRIPTION_PLANS, PRODUCTS } from "@/data/products";
import { useCart } from "@/components/CartContext";

export function SubscribeSection() {
  const { addItem } = useCart();
  const [frequency, setFrequency] = useState<"monthly" | "biweekly">("monthly");

  return (
    <section
      id="subscribe-home"
      className="w-full bg-[#FFF6EE] py-20 lg:py-28 px-4 sm:px-8 lg:px-16 border-t border-[#1E1210]/15"
    >
      <div className="max-w-[1312px] mx-auto space-y-12">
        {/* Header + Frequency Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display font-bold text-[44px] sm:text-[60px] lg:text-[68px] leading-[0.96] tracking-[-0.04em] text-[#1E1210]">
              A pantry that refills itself.
            </h2>
            <p className="font-body text-base text-[#5C4B44] max-w-xl leading-relaxed">
              Subscribe once for whole single-flavour boxes delivered on autopilot. Swap flavours, skip a month, or cancel anytime.
            </p>
          </div>

          <div className="inline-flex items-center p-1 rounded-full bg-[#FFE8D6] border border-[#1E1210] self-start">
            <button
              type="button"
              onClick={() => setFrequency("monthly")}
              className={`px-5 py-2.5 rounded-full font-body font-semibold text-xs transition-all cursor-pointer ${
                frequency === "monthly"
                  ? "bg-[#1E1210] text-[#FFF6EE]"
                  : "text-[#1E1210] hover:bg-white/60"
              }`}
            >
              Monthly Delivery
            </button>
            <button
              type="button"
              onClick={() => setFrequency("biweekly")}
              className={`px-5 py-2.5 rounded-full font-body font-semibold text-xs transition-all cursor-pointer ${
                frequency === "biweekly"
                  ? "bg-[#1E1210] text-[#FFF6EE]"
                  : "text-[#1E1210] hover:bg-white/60"
              }`}
            >
              Every 2 Weeks
            </button>
          </div>
        </div>

        {/* 3 BlendBar-Inspired Plan Cards with Visual Box Grids */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`rounded-[26px] border border-[#1E1210] p-7 flex flex-col justify-between gap-6 transition-transform duration-300 hover:-translate-y-1.5 ${
                plan.highlight ? "shadow-2xl" : ""
              }`}
              style={{ backgroundColor: plan.accent }}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-2xl text-[#1E1210]">{plan.name}</h3>
                  <span className="px-3 py-1 rounded-full bg-[#1E1210] text-[#FFF6EE] font-body font-semibold text-[10px] uppercase tracking-wider">
                    {plan.savings}
                  </span>
                </div>

                {/* Visual Box-Count Diagram */}
                <div className="rounded-2xl bg-white/75 border border-[#1E1210]/20 p-4">
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: plan.boxes }).map((_, i) => (
                      <span
                        key={i}
                        className="w-8 h-10 rounded-md border border-[#1E1210] flex items-center justify-center font-display font-bold text-[10px]"
                        style={{
                          backgroundColor: PRODUCTS[i % PRODUCTS.length].theme.tint,
                        }}
                      >
                        B{i + 1}
                      </span>
                    ))}
                  </div>
                  <p className="font-body text-xs text-[#5C4B44] mt-3">
                    {plan.boxes} whole single-flavour boxes · {frequency === "monthly" ? "Monthly" : "Bi-weekly"}
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display font-bold text-4xl text-[#1E1210]">
                      ₹{plan.monthlyPrice}
                    </span>
                    <span className="font-body text-sm text-[#5C4B44] line-through">
                      ₹{plan.regularPrice}
                    </span>
                    <span className="font-body text-xs text-[#5C4B44]">
                      / {frequency === "monthly" ? "month" : "2 weeks"}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 pt-2 border-t border-[#1E1210]/15">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2.5 font-body text-sm text-[#1E1210]">
                      <Check className="w-4 h-4 text-[#147A3B] shrink-0" strokeWidth={2.5} />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  addItem({
                    key: `${plan.id}-${frequency}`,
                    id: plan.id,
                    name: `${plan.name} Subscription`,
                    unit: "combo",
                    unitPrice: plan.monthlyPrice,
                    image: PRODUCTS[0].image,
                    isSubscription: true,
                    subtitle: `${plan.boxes} boxes · ${frequency === "monthly" ? "Monthly" : "Every 2 weeks"}`,
                  })
                }
                className="snax-btn w-full h-[52px] rounded-full bg-[#1E1210] text-[#FFF6EE] font-body font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#D91E2A] cursor-pointer"
              >
                <span>Choose {plan.name}</span>
                <ArrowUpRight className="w-4 h-4 snax-btn-icon-diag" />
              </button>
            </article>
          ))}
        </div>

        <div className="text-center pt-2">
          <Link
            href="/subscribe"
            className="inline-flex items-center gap-2 font-body font-semibold text-sm text-[#1E1210] underline underline-offset-4 hover:text-[#D91E2A]"
          >
            Customise flavours &amp; compare One-Time vs. Subscription →
          </Link>
        </div>
      </div>
    </section>
  );
}
