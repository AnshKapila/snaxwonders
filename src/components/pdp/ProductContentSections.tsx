"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronDown,
  MessageCircle,
  Truck,
  RotateCcw,
  Headphones,
  Star,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  Bell,
  Package,
  Calendar,
  ArrowRight,
} from "lucide-react";
import type { PdpProduct } from "@/data/pdp-catalog";
import {
  ALSO_AVAILABLE_PLATFORMS,
  PDP_CATALOG,
  formatConfirmable,
  getWhatsAppUrl,
} from "@/data/pdp-catalog";
import { FREE_SHIPPING_THRESHOLD } from "@/data/products";
import { useCart } from "@/components/CartContext";
import { trackEvent } from "@/lib/analytics";

interface ProductContentSectionsProps {
  product: PdpProduct;
}

export function ProductContentSections({ product }: ProductContentSectionsProps) {
  const { subtotal } = useCart();

  // Nutrition table open by default per spec
  const [nutritionOpen, setNutritionOpen] = useState(true);
  // Details accordion (Ingredients open by default)
  const [openDetailIds, setOpenDetailIds] = useState<string[]>(["ingredients"]);
  // Curated Q&A accordion
  const [openFaqIds, setOpenFaqIds] = useState<string[]>([product.questions[0]?.id ?? ""]);
  // Write-review UI form state
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewName, setReviewName] = useState("");
  const [reviewCity, setReviewCity] = useState("");
  const [reviewText, setReviewText] = useState("");
  // Back-in-stock UI form state
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifySubmitted, setNotifySubmitted] = useState(false);

  const toggleDetail = (id: string) => {
    setOpenDetailIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleFaq = (id: string, question: string) => {
    const willOpen = !openFaqIds.includes(id);
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (willOpen) {
      trackEvent("faq_open", { item_id: product.id, question });
    }
  };

  const detailItems = [
    { id: "ingredients", title: "Ingredients", body: formatConfirmable(product.ingredients) },
    { id: "allergens", title: "Allergens", body: formatConfirmable(product.allergens) },
    { id: "storage", title: "Storage Instructions", body: formatConfirmable(product.storage) },
    { id: "how-to-enjoy", title: "How to Enjoy", body: formatConfirmable(product.howToEnjoy) },
    {
      id: "shelf-life",
      title: "Shelf Life & Best-Before",
      body: `${formatConfirmable(product.shelfLife)}. ${formatConfirmable(product.bestBeforeNote)}`,
    },
    {
      id: "legal-metrology",
      title: "FSSAI, MRP, Net Quantity & Company Details",
      body: `FSSAI State License No.: ${formatConfirmable(product.fssaiLicence)} · MRP: ${formatConfirmable(
        product.mrpLabel
      )} · Net Quantity: ${formatConfirmable(product.netQuantity)} · Marketed by: ${formatConfirmable(
        product.manufacturerDetails
      )} · GSTIN: 07AAFCO3727L1Z6 · CIN: U10799DC2026PTC475054`,
    },
  ];

  const otherFlavours = PDP_CATALOG.filter(
    (p) => p.id !== product.id && p.inStock
  ).slice(0, 3);

  const livePlatforms = ALSO_AVAILABLE_PLATFORMS.filter((p) => p.live);
  const hasRealReviews = product.reviews.length > 0;
  const avgRating = hasRealReviews
    ? (
        product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length
      ).toFixed(1)
    : null;

  const shippingPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const shippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div className="space-y-16 lg:space-y-20">
      {/* 5. Redesigned Nutritional Highlights & Pack Facts Bar (Single Veg Mark Logo, Zero Duplicate Pills) */}
      <section
        aria-label="Key nutritional highlights and pack facts"
        className="pdp-reveal rounded-[30px] bg-white shadow-[0_18px_42px_-18px_rgba(90,48,29,0.14)] overflow-hidden"
      >
        {/* Top Row: Lab-Tested Nutritional Headline Stats (<1% Sugar, Low Fat, Protein, Calories, Fiber, Calcium) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[#1E1210]/8">
          {product.nutritionHighlights.map((stat) => (
            <div key={stat.label} className="p-5 sm:p-6 text-center space-y-1">
              <p className="font-body font-semibold text-[11px] uppercase tracking-[0.1em] text-[#5C4B44]">
                {stat.label}
              </p>
              <p className="font-display font-extrabold text-2xl sm:text-[26px] text-[#1E1210] tracking-[-0.03em] leading-tight">
                {stat.value}
              </p>
              <p className="font-body text-[11px] text-[#147A3B] font-medium">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Metadata Strip: Single Official Veg Mark Logo + Net Qty + Shelf Life + Grain Tags */}
        <div className="bg-[#FFF8F2] border-t border-[#1E1210]/8 px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-4 text-xs font-body text-[#5C4B44]">
          <div className="flex flex-wrap items-center gap-4">
            {product.vegetarianMark && (
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#147A3B]">
                <span
                  aria-hidden="true"
                  className="w-4 h-4 rounded-[3px] border border-[#147A3B] flex items-center justify-center"
                >
                  <span className="w-2 h-2 rounded-full bg-[#147A3B]" />
                </span>
                100% Vegetarian
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5 text-[#C84D09]" />
              Net Qty: <strong className="text-[#1E1210]">{formatConfirmable(product.netQuantity)}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#C84D09]" />
              Shelf Life: <strong className="text-[#1E1210]">{formatConfirmable(product.shelfLife)}</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {product.pillarChips.map((chip) => (
              <span
                key={chip.value}
                className="px-3 py-1 rounded-full bg-white text-[#1E1210] font-semibold text-[11px]"
              >
                {formatConfirmable(chip)}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why You'll Love It (3 short lines) */}
      <section aria-labelledby="why-love-heading" className="pdp-reveal space-y-5">
        <h2
          id="why-love-heading"
          className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-[#1E1210]"
        >
          Why you&apos;ll love it.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {product.whyYoullLoveIt.map((line, idx) => (
            <div
              key={line}
              className="rounded-[24px] bg-white p-6 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)] space-y-2.5"
            >
              <span className="inline-flex w-8 h-8 rounded-full bg-[#FFEBD9] text-[#C84D09] font-display font-extrabold text-xs items-center justify-center">
                0{idx + 1}
              </span>
              <p className="font-body text-sm sm:text-[15px] text-[#1E1210] leading-relaxed">
                {line}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. What's Inside (Real HTML Nutrition Table, Open by Default) & 8. Details Accordion */}
      <section className="pdp-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* 7. What's Inside — Nutrition Table */}
        <div className="lg:col-span-5 rounded-[28px] bg-white shadow-[0_18px_40px_-18px_rgba(90,48,29,0.14)] overflow-hidden">
          <button
            type="button"
            aria-expanded={nutritionOpen}
            aria-controls="pdp-nutrition-table"
            onClick={() => setNutritionOpen((v) => !v)}
            className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer hover:bg-[#FFF8F2]/60 transition-colors"
          >
            <div>
              <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#C84D09]">
                What&apos;s inside
              </p>
              <h2 className="font-display font-extrabold text-2xl text-[#1E1210] mt-0.5">
                Nutrition Information
              </h2>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-[#1E1210] transition-transform duration-300 ${
                nutritionOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            id="pdp-nutrition-table"
            hidden={!nutritionOpen}
            className="px-6 pb-6"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse font-body text-xs sm:text-sm">
                <thead>
                  <tr className="border-b-2 border-[#1E1210]/15 text-[#5C4B44]">
                    <th scope="col" className="py-2.5 pr-3 font-semibold">
                      Nutrient
                    </th>
                    <th scope="col" className="py-2.5 px-2 text-right font-semibold">
                      Per 100 g
                    </th>
                    <th scope="col" className="py-2.5 pl-2 text-right font-semibold">
                      Per Pack ({formatConfirmable(product.netQuantity)})
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {product.nutrition.map((row) => (
                    <tr
                      key={row.nutrient}
                      className="border-b border-[#1E1210]/8 last:border-b-0"
                    >
                      <td
                        className={`py-2.5 pr-3 ${
                          row.indent ? "pl-4 text-[#5C4B44]" : "font-medium text-[#1E1210]"
                        }`}
                      >
                        {row.nutrient}
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#1E1210] tabular-nums">
                        {formatConfirmable(row.per100g)}
                      </td>
                      <td className="py-2.5 pl-2 text-right text-[#5C4B44] tabular-nums">
                        {formatConfirmable(row.perPack)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="font-body text-[11px] text-[#5C4B44] mt-3 leading-relaxed">
              Approximate values. Always refer to the printed nutrition panel on your physical pack for batch-verified figures.
            </p>
          </div>
        </div>

        {/* 8. Details & Legal Compliance Accordion */}
        <div className="lg:col-span-7 space-y-3">
          <div className="mb-2">
            <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#C84D09]">
              Full pack transparency
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1E1210]">
              Ingredients, Allergens &amp; Pack Details
            </h2>
          </div>

          {detailItems.map((item) => {
            const isOpen = openDetailIds.includes(item.id);
            const panelId = `detail-panel-${item.id}`;
            return (
              <div
                key={item.id}
                className="rounded-[22px] bg-white shadow-[0_12px_28px_-16px_rgba(90,48,29,0.12)] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleDetail(item.id)}
                  className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FFF8F2]/60 transition-colors focus-visible:outline-2 focus-visible:outline-[#1E1210]"
                >
                  <span className="font-display font-bold text-base sm:text-lg text-[#1E1210]">
                    {item.title}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5C4B44] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="px-5 sm:px-6 pb-5 pt-1 font-body text-sm text-[#5C4B44] leading-relaxed"
                >
                  {item.body}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Ways to Eat It (3–4 cards from config) */}
      <section aria-labelledby="ways-to-eat-heading" className="pdp-reveal space-y-6">
        <div>
          <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#C84D09]">
            Snack occasions
          </p>
          <h2
            id="ways-to-eat-heading"
            className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-[#1E1210]"
          >
            Ways to eat it.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {product.waysToEat.map((way) => (
            <div
              key={way.id}
              className="rounded-[24px] bg-white p-6 shadow-[0_16px_36px_-18px_rgba(90,48,29,0.14)] space-y-2.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:-rotate-[0.6deg]"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-[#FFF2E6] text-[#C84D09] font-body font-semibold text-[11px] uppercase tracking-wide">
                {way.occasion}
              </span>
              <h3 className="font-display font-bold text-xl text-[#1E1210] leading-snug">
                {way.title}
              </h3>
              <p className="font-body text-sm text-[#5C4B44] leading-relaxed">
                {way.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Subscription Explainer (3 steps + link to /subscribe) */}
      <section
        aria-labelledby="sub-explainer-heading"
        className="pdp-reveal rounded-[32px] p-7 sm:p-10 space-y-7"
        style={{
          background: "linear-gradient(135deg, #FFE8D2 0%, #FFF6EE 60%, #FFE4C8 100%)",
        }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#147A3B] flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" />
              Subscribe &amp; Save {product.subscriptionDiscountPct.value}%
            </p>
            <h2
              id="sub-explainer-heading"
              className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-[#1E1210] mt-1"
            >
              Freshly baked puffs, right on schedule.
            </h2>
          </div>
          <Link
            href="/subscribe"
            onClick={() =>
              trackEvent("subscribe_click", {
                item_id: product.id,
                source: "pdp_explainer",
              })
            }
            className="snax-btn inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-xs sm:text-sm shrink-0"
          >
            <span>Explore Subscriptions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              step: "01",
              title: "Pick your flavours & units",
              desc: "Choose single pouches or whole boxes of your favourite baked flavours.",
            },
            {
              step: "02",
              title: "Set your cadence",
              desc: "Monthly (most popular) or every 2 weeks—always with 15% off automatically.",
            },
            {
              step: "03",
              title: "Stay in total control",
              desc: "Swap flavours, skip a delivery, pause, or cancel anytime with one tap.",
            },
          ].map((s) => (
            <div key={s.step} className="rounded-[22px] bg-white/90 p-5 space-y-2">
              <span className="font-display font-extrabold text-sm text-[#C84D09]">
                STEP {s.step}
              </span>
              <h3 className="font-display font-bold text-lg text-[#1E1210]">{s.title}</h3>
              <p className="font-body text-xs sm:text-sm text-[#5C4B44] leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Complete Your Order (Other Flavours + Mix & Match Teaser with Progress Bar) */}
      <section aria-labelledby="complete-order-heading" className="pdp-reveal space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#C84D09]">
              Complete your order
            </p>
            <h2
              id="complete-order-heading"
              className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-[#1E1210]"
            >
              Try another flavour.
            </h2>
          </div>
          <Link
            href="/shop"
            className="font-body font-semibold text-xs sm:text-sm text-[#1E1210] underline underline-offset-4 hover:text-[#C84D09]"
          >
            View all snacks
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {otherFlavours.map((other) => (
            <Link
              key={other.id}
              href={`/product/${other.slug}`}
              className="group rounded-[26px] bg-white overflow-hidden shadow-[0_16px_36px_-18px_rgba(90,48,29,0.14)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:-rotate-[0.5deg] flex flex-col"
            >
              <div
                className="relative h-56 flex items-center justify-center p-5"
                style={{ background: other.flavourColour.cardGradient }}
              >
                {other.media[0]?.src ? (
                  <div className="relative w-36 h-48">
                    <Image
                      src={other.media[0].src}
                      alt={other.name}
                      fill
                      sizes="160px"
                      className="object-contain drop-shadow-[0_14px_18px_rgba(30,18,16,0.28)]"
                    />
                  </div>
                ) : (
                  <span className="font-display font-bold text-sm text-[#1E1210]/70">
                    {other.name}
                  </span>
                )}
                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-white/90 text-[#147A3B] font-body font-semibold text-[10px]">
                  Subscribe &amp; save {other.subscriptionDiscountPct.value}%
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <p className="font-body text-[11px] uppercase tracking-wider text-[#5C4B44]">
                    {other.lineLabel}
                  </p>
                  <h3 className="font-display font-bold text-xl text-[#1E1210] mt-0.5">
                    {other.name}
                  </h3>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="font-display font-extrabold text-lg text-[#1E1210]">
                    ₹{other.pouchPrice.value}
                  </span>
                  <span className="font-body font-semibold text-xs text-[#C84D09] group-hover:underline">
                    View pack →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mix & Match Teaser with Free-Shipping Progress Bar */}
        <div className="rounded-[26px] bg-[#1E1210] text-[#FFF8F2] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="font-body font-semibold text-[11px] uppercase tracking-[0.14em] text-[#FFB86C]">
              Mix &amp; Match Combo Maker
            </p>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
              Build your own multi-flavour snack bundle.
            </h3>
            <p className="font-body text-xs sm:text-sm text-[#FFF8F2]/80">
              Combine whole single-flavour pouches or boxes to unlock free shipping at ₹
              {FREE_SHIPPING_THRESHOLD}.
            </p>
            <div className="pt-2 space-y-1.5 max-w-md">
              <div className="flex items-center justify-between text-[11px] font-body">
                <span>
                  {shippingRemaining === 0
                    ? "Free shipping unlocked in your cart!"
                    : `Add ₹${shippingRemaining} more for free shipping`}
                </span>
                <span className="font-display font-bold">{shippingPct}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#82D943] transition-all duration-500"
                  style={{ width: `${Math.max(6, shippingPct)}%` }}
                />
              </div>
            </div>
          </div>

          <Link
            href="/mix-and-match"
            className="snax-btn inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[#FFF8F2] text-[#1E1210] font-body font-semibold text-sm hover:bg-[#FFE8D6] shrink-0"
          >
            <span>Build a Mix &amp; Match</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 12. Reviews & Tasters' Notes (No Fake Reviews; Real Empty State + Write-Review UI) */}
      <section id="reviews" aria-labelledby="reviews-heading" className="pdp-reveal space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#C84D09]">
              Tasters&apos; Notes
            </p>
            <h2
              id="reviews-heading"
              className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-[#1E1210]"
            >
              Real reviews from real snackers.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setReviewFormOpen((v) => !v);
              setReviewSubmitted(false);
            }}
            className="snax-btn h-11 px-6 rounded-full border border-[#1E1210]/30 bg-transparent text-[#1E1210] font-body font-semibold text-xs hover:bg-[#1E1210]/8 cursor-pointer self-start sm:self-auto"
          >
            {reviewFormOpen ? "Close review form" : "Write a review"}
          </button>
        </div>

        {/* Summary & Reviews List OR Honest Empty State */}
        {hasRealReviews ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm font-body text-[#1E1210]">
              <span className="font-display font-extrabold text-2xl">{avgRating}</span>
              <div className="flex items-center gap-0.5 text-[#F5A623]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-[#5C4B44]">
                Based on {product.reviews.length} verified{" "}
                {product.reviews.length === 1 ? "review" : "reviews"}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="rounded-[24px] bg-white p-6 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-[#F5A623]">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5">
                      {rev.verifiedBuyer && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E6F4DB] text-[#147A3B] font-body font-semibold text-[10px]">
                          <CheckCircle2 className="w-3 h-3" />
                          Verified Buyer
                        </span>
                      )}
                      {rev.earlyTaster && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFF0E2] text-[#C84D09] font-body font-semibold text-[10px]">
                          <Sparkles className="w-3 h-3" />
                          Early Taster
                        </span>
                      )}
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#1E1210]">{rev.title}</h3>
                  <p className="font-body text-sm text-[#5C4B44] leading-relaxed">{rev.body}</p>
                  <p className="font-body text-xs text-[#5C4B44]/80 pt-1">
                    {rev.author} · {rev.city}
                  </p>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-[26px] bg-white p-7 sm:p-9 text-center space-y-2.5 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.1)]">
            <p className="font-display font-bold text-xl text-[#1E1210]">
              Be among the first tasters.
            </p>
            <p className="font-body text-sm text-[#5C4B44] max-w-md mx-auto">
              We only publish real, verified reviews—no placeholders or auto-generated ratings. Tried{" "}
              {product.name}? Share your honest tasting note below.
            </p>
          </div>
        )}

        {/* Write-Review Form (UI only) */}
        {reviewFormOpen && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setReviewSubmitted(true);
            }}
            className="rounded-[26px] bg-white p-6 sm:p-8 shadow-[0_16px_38px_-16px_rgba(90,48,29,0.14)] space-y-4"
          >
            {reviewSubmitted ? (
              <div role="status" className="py-4 text-center space-y-1.5">
                <p className="font-display font-bold text-lg text-[#147A3B]">
                  Thank you for your tasting note!
                </p>
                <p className="font-body text-xs text-[#5C4B44]">
                  Reviews are verified before publishing to keep our tasters&apos; notes 100% authentic.
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display font-bold text-lg text-[#1E1210]">
                    Share your tasting note
                  </p>
                  <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        role="radio"
                        aria-checked={reviewRating === star}
                        aria-label={`${star} out of 5 stars`}
                        onClick={() => setReviewRating(star)}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= reviewRating
                              ? "fill-[#F5A623] text-[#F5A623]"
                              : "text-[#1E1210]/20"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="Your name"
                    aria-label="Your name"
                    className="h-11 rounded-xl bg-[#FFF8F2] px-4 font-body text-xs text-[#1E1210] ring-1 ring-[#1E1210]/15 focus:outline-none focus:ring-2 focus:ring-[#1E1210]"
                  />
                  <input
                    type="text"
                    required
                    value={reviewCity}
                    onChange={(e) => setReviewCity(e.target.value)}
                    placeholder="City (e.g. East Delhi)"
                    aria-label="City"
                    className="h-11 rounded-xl bg-[#FFF8F2] px-4 font-body text-xs text-[#1E1210] ring-1 ring-[#1E1210]/15 focus:outline-none focus:ring-2 focus:ring-[#1E1210]"
                  />
                </div>

                <textarea
                  rows={3}
                  required
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="How did the flavour, crunch, and lightness feel?"
                  aria-label="Your review"
                  className="w-full rounded-xl bg-[#FFF8F2] p-4 font-body text-xs text-[#1E1210] ring-1 ring-[#1E1210]/15 focus:outline-none focus:ring-2 focus:ring-[#1E1210]"
                />

                <button
                  type="submit"
                  className="snax-btn h-11 px-6 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-xs cursor-pointer"
                >
                  Submit Tasting Note
                </button>
              </>
            )}
          </form>
        )}
      </section>

      {/* 13. Curated Q&A Accordion + Ask Us on WhatsApp (No open comment box) */}
      <section aria-labelledby="pdp-qa-heading" className="pdp-reveal space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-body font-semibold text-[11px] uppercase tracking-[0.12em] text-[#C84D09]">
              Common questions
            </p>
            <h2
              id="pdp-qa-heading"
              className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-[#1E1210]"
            >
              Curated Q&amp;A.
            </h2>
          </div>

          <a
            href={getWhatsAppUrl(`Hi Snaxwonders! I have a question about ${product.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", {
                item_id: product.id,
                item_name: product.name,
                source: "pdp_qa",
              })
            }
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#E6F4DB] text-[#147A3B] font-body font-semibold text-xs hover:bg-[#D5ECC3] transition-colors self-start sm:self-auto"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Ask us on WhatsApp</span>
          </a>
        </div>

        <div className="space-y-3">
          {product.questions.map((faq) => {
            const isOpen = openFaqIds.includes(faq.id);
            const panelId = `pdp-faq-${faq.id}`;
            return (
              <div
                key={faq.id}
                className="rounded-[22px] bg-white shadow-[0_12px_28px_-16px_rgba(90,48,29,0.12)] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(faq.id, faq.question)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FFF8F2]/60 transition-colors"
                >
                  <span className="font-display font-bold text-base sm:text-lg text-[#1E1210]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5C4B44] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="px-6 pb-5 pt-1 font-body text-sm text-[#5C4B44] leading-relaxed"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 14. Conditional "Also Available On" — renders ONLY when >= 1 platform is flagged live */}
      {livePlatforms.length > 0 && (
        <section
          aria-labelledby="also-available-heading"
          className="pdp-reveal rounded-[26px] bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_14px_34px_-16px_rgba(90,48,29,0.12)]"
        >
          <h2
            id="also-available-heading"
            className="font-display font-bold text-xl text-[#1E1210]"
          >
            Also available on
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            {livePlatforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-[#FFF4EA] font-body font-semibold text-xs text-[#1E1210] hover:bg-[#FFE4CC] transition-colors"
              >
                {platform.name}
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 15. Delivery, Returns & Support Summary */}
      <section
        aria-labelledby="delivery-summary-heading"
        className="pdp-reveal grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <h2 id="delivery-summary-heading" className="sr-only">
          Delivery, returns and support summary
        </h2>
        <div className="rounded-[24px] bg-white p-6 space-y-2 shadow-[0_12px_28px_-16px_rgba(90,48,29,0.1)]">
          <Truck className="w-5 h-5 text-[#C84D09]" />
          <h3 className="font-display font-bold text-lg text-[#1E1210]">Fresh Dispatch</h3>
          <p className="font-body text-xs sm:text-sm text-[#5C4B44] leading-relaxed">
            Dispatched fresh from East Delhi with tracking via Shiprocket. Free delivery above ₹
            {FREE_SHIPPING_THRESHOLD}.
          </p>
        </div>
        <div className="rounded-[24px] bg-white p-6 space-y-2 shadow-[0_12px_28px_-16px_rgba(90,48,29,0.1)]">
          <RotateCcw className="w-5 h-5 text-[#C84D09]" />
          <h3 className="font-display font-bold text-lg text-[#1E1210]">Damaged-Pack Promise</h3>
          <p className="font-body text-xs sm:text-sm text-[#5C4B44] leading-relaxed">
            Received a damaged or opened pack? Share a photo within 48 hours for a quick replacement
            or refund.
          </p>
        </div>
        <div className="rounded-[24px] bg-white p-6 space-y-2 shadow-[0_12px_28px_-16px_rgba(90,48,29,0.1)]">
          <Headphones className="w-5 h-5 text-[#C84D09]" />
          <h3 className="font-display font-bold text-lg text-[#1E1210]">Direct Support</h3>
          <p className="font-body text-xs sm:text-sm text-[#5C4B44] leading-relaxed">
            Reach our team directly on{" "}
            <Link href="/contact" className="underline underline-offset-4 text-[#1E1210] font-semibold">
              Contact Us
            </Link>{" "}
            or WhatsApp for order or wholesale help.
          </p>
        </div>
      </section>

      {/* 16. Back-in-Stock Email Sign-Up (UI only, shown ONLY when product is marked out of stock) */}
      {!product.inStock && (
        <section
          id="back-in-stock"
          aria-labelledby="back-in-stock-heading"
          className="pdp-reveal rounded-[28px] bg-[#1E1210] text-[#FFF8F2] p-7 sm:p-9 space-y-4"
        >
          <div className="flex items-center gap-2 text-[#FFB86C] font-body font-semibold text-xs uppercase tracking-[0.14em]">
            <Bell className="w-4 h-4" />
            <span>Back-in-stock alert</span>
          </div>
          <h2
            id="back-in-stock-heading"
            className="font-display font-extrabold text-2xl sm:text-3xl"
          >
            Get notified when {product.name} is back.
          </h2>
          <p className="font-body text-sm text-[#FFF8F2]/80 max-w-lg">
            Leave your email and we&apos;ll send one message the moment this flavour returns to stock.
          </p>

          {notifySubmitted ? (
            <p role="status" className="font-body font-semibold text-sm text-[#82D943]">
              You&apos;re on the list! We&apos;ll email {notifyEmail} as soon as {product.name} is available.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (notifyEmail.trim()) setNotifySubmitted(true);
              }}
              className="flex flex-col sm:flex-row gap-3 max-w-lg pt-1"
            >
              <input
                type="email"
                required
                value={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for back-in-stock notification"
                className="flex-1 h-12 rounded-full bg-white/10 px-5 font-body text-sm text-[#FFF8F2] placeholder:text-[#FFF8F2]/50 ring-1 ring-white/20 focus:outline-none focus:ring-2 focus:ring-[#FFB86C]"
              />
              <button
                type="submit"
                className="snax-btn h-12 px-7 rounded-full bg-[#FFF8F2] text-[#1E1210] font-body font-semibold text-sm hover:bg-[#FFE8D6] cursor-pointer shrink-0"
              >
                Notify Me
              </button>
            </form>
          )}
        </section>
      )}
    </div>
  );
}
