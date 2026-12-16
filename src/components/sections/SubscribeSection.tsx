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
      className="w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16"
      style={{
        background: "linear-gradient(180deg, #FFF9F4 0%, #FFF1E3 100%)",
      }}
    >
      <div className="max-w-[1312px] mx-auto space-y-12">
        {/* Header + Frosted Frequency Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display font-extrabold text-[44px] sm:text-[60px] lg:text-[68px] leading-[0.96] tracking-[-0.04em] text-[#1E1210]">
              A pantry that refills itself.
            </h2>
            <p className="font-body text-base text-[#5C4B44] max-w-xl leading-relaxed">
              Subscribe once for whole single-flavour boxes delivered on autopilot. Swap flavours, skip a month, or cancel anytime.
            </p>
          </div>

          <div className="inline-flex items-center p-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-[0_12px_28px_-12px_rgba(90,48,29,0.18)] self-start">
            <button
              type="button"
              onClick={() => setFrequency("monthly")}
              className={`px-5 py-2.5 rounded-full font-body font-semibold text-xs transition-all cursor-pointer ${
                frequency === "monthly"
                  ? "bg-gradient-to-br from-[#2B1A17] to-[#150B09] text-[#FFF8F2] shadow-md"
                  : "text-[#5C4B44] hover:text-[#1E1210]"
              }`}
            >
              Monthly Delivery
            </button>
            <button
              type="button"
              onClick={() => setFrequency("biweekly")}
              className={`px-5 py-2.5 rounded-full font-body font-semibold text-xs transition-all cursor-pointer ${
                frequency === "biweekly"
                  ? "bg-gradient-to-br from-[#2B1A17] to-[#150B09] text-[#FFF8F2] shadow-md"
                  : "text-[#5C4B44] hover:text-[#1E1210]"
              }`}
            >
              Every 2 Weeks
            </button>
          </div>
        </div>

        {/* 3 Dimensional Gradient-Tinted Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`rounded-[30px] p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-2 border ${
                plan.highlight
                  ? "border-white/70 shadow-[0_32px_64px_-18px_rgba(110,199,50,0.48)] scale-[1.01]"
                  : "border-white/90 shadow-[0_20px_46px_-18px_rgba(90,48,29,0.16)]"
              }`}
              style={{
                background: plan.highlight
                  ? "radial-gradient(circle at 80% 15%, #D5FBAD 0%, #82D943 60%, #5CB523 100%)"
                  : "linear-gradient(155deg, #FFFFFF 0%, #FFF4EA 100%)",
              }}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-extrabold text-2xl text-[#1E1210]">{plan.name}</h3>
                  <span className="px-3.5 py-1 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-[10px] uppercase tracking-wider shadow-sm">
                    {plan.savings}
                  </span>
                </div>

                {/* Frosted Visual Box-Count Diagram */}
                <div className="rounded-2xl bg-white/75 backdrop-blur-md border border-white/90 p-4 shadow-sm">
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: plan.boxes }).map((_, i) => (
                      <span
                        key={i}
                        className="w-8 h-10 rounded-lg flex items-center justify-center font-display font-bold text-[10px] shadow-sm border border-white/60"
                        style={{
                          background: PRODUCTS[i % PRODUCTS.length].theme.cardGradient,
                          color: PRODUCTS[i % PRODUCTS.length].theme.ink,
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
                    <span className="font-display font-extrabold text-4xl text-[#1E1210]">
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

                <ul className="space-y-2.5 pt-2 border-t border-[#1E1210]/10">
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
                className="snax-btn w-full h-[54px] rounded-full bg-gradient-to-br from-[#2D1B18] to-[#150B09] text-[#FFF8F2] font-body font-semibold text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer"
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
