"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY_DETAILS, PRODUCTS } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

type ContactMode = "customer" | "b2b";

export default function FindUsPage() {
  const [mode, setMode] = useState<ContactMode>("customer");
  const [customerSent, setCustomerSent] = useState(false);
  const [b2bSent, setB2bSent] = useState(false);

  const switchMode = (next: ContactMode) => {
    setMode(next);
    if (next === "customer") setB2bSent(false);
    else setCustomerSent(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        {/* Hero with East Delhi Kirana Background Image */}
        <section className="relative w-full py-20 lg:py-28 px-4 sm:px-8 lg:px-16 overflow-hidden bg-[#1E1210] text-[#FFF8F2]">
          <Image
            src="/images/editorial/east-delhi-kirana.jpg"
            alt="Snaxwonders Jowar Puffs available at an East Delhi neighbourhood store"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(22,12,10,0.88) 0%, rgba(22,12,10,0.72) 52%, rgba(22,12,10,0.38) 100%)",
            }}
          />
          <div className="relative z-10 max-w-[1312px] mx-auto space-y-4">
            <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#FFB86C]">
              {mode === "customer"
                ? "Customer Contact · Find Snaxwonders"
                : "B2B Contact · Wholesale & Partnerships"}
            </p>
            <h1 className="font-display font-extrabold text-[42px] sm:text-[54px] xl:text-[64px] leading-[0.96] tracking-[-0.04em] max-w-3xl text-[#FFF8F2]">
              {mode === "customer"
                ? "Looking for Snaxwonders near you?"
                : "Stock Snaxwonders on your shelves."}
            </h1>
            <p className="font-body text-base sm:text-lg text-[#FFF8F2]/88 max-w-2xl leading-relaxed">
              {mode === "customer"
                ? "Our launch journey starts in East Delhi. Reach out below for product availability, orders, feedback, or any question."
                : "For retailers, wholesalers, distributors, cafes, and corporate or event enquiries across Delhi NCR and beyond."}
            </p>
          </div>
        </section>

        {/* Single Active Form — Customer by Default; B2B Shown ONLY After Clicking Switch Button */}
        <section
          className="w-full py-16 lg:py-24 px-4 sm:px-8 lg:px-16"
          style={{ background: "linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)" }}
        >
          <div className="max-w-[1312px] mx-auto space-y-14">
            <div className="max-w-2xl mx-auto space-y-6">
              {mode === "customer" ? (
                <div className="rounded-[30px] bg-white p-7 sm:p-10 shadow-[0_20px_48px_-18px_rgba(90,48,29,0.14)]">
                  {customerSent ? (
                    <div className="py-12 text-center space-y-3">
                      <CheckCircle2 className="w-11 h-11 text-[#147A3B] mx-auto" />
                      <h2 className="font-display font-bold text-2xl">Message Sent</h2>
                      <p className="font-body text-sm text-[#5C4B44]">
                        Thank you for reaching out! Our team will check availability and get back to you shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => setCustomerSent(false)}
                        className="mt-2 font-body font-semibold text-xs text-[#1E1210] underline underline-offset-4 cursor-pointer"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setCustomerSent(true);
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <p className="font-body font-semibold text-xs uppercase tracking-[0.12em] text-[#C84D09]">
                          Customer Contact
                        </p>
                        <h2 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                          Find Us &amp; Get in Touch
                        </h2>
                      </div>
                      <input
                        required
                        type="text"
                        placeholder="Your Name *"
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                      />
                      <input
                        required
                        type="text"
                        placeholder="Mobile Number or Email *"
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          required
                          type="text"
                          placeholder="City / PIN Code *"
                          className="px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                        />
                        <select className="px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40">
                          <option>All 3 Flavours</option>
                          {PRODUCTS.map((p) => (
                            <option key={p.id}>{p.name}</option>
                          ))}
                        </select>
                      </div>
                      <textarea
                        rows={4}
                        placeholder="How can we help? (availability, order question, or product feedback)"
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                      />
                      <button
                        type="submit"
                        className="snax-btn w-full h-[52px] rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E] cursor-pointer"
                      >
                        Send Message
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                <div className="rounded-[30px] bg-white p-7 sm:p-10 shadow-[0_20px_48px_-18px_rgba(90,48,29,0.14)]">
                  {b2bSent ? (
                    <div className="py-12 text-center space-y-3">
                      <CheckCircle2 className="w-11 h-11 text-[#147A3B] mx-auto" />
                      <h2 className="font-display font-bold text-2xl">Business Enquiry Sent</h2>
                      <p className="font-body text-sm text-[#5C4B44]">
                        Thank you for your enquiry. Our team will review your details and contact you regarding next steps.
                      </p>
                      <button
                        type="button"
                        onClick={() => setB2bSent(false)}
                        className="mt-2 font-body font-semibold text-xs text-[#1E1210] underline underline-offset-4 cursor-pointer"
                      >
                        Submit another enquiry
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setB2bSent(true);
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <p className="font-body font-semibold text-xs uppercase tracking-[0.12em] text-[#147A3B]">
                          B2B &amp; Trade Contact
                        </p>
                        <h2 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                          Wholesale, Retail &amp; Other Enquiries
                        </h2>
                      </div>
                      <input
                        required
                        type="text"
                        placeholder="Your Name & Business / Company Name *"
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#147A3B]/40"
                      />
                      <input
                        required
                        type="text"
                        placeholder="Phone Number or Work Email *"
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#147A3B]/40"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          required
                          type="text"
                          placeholder="City / PIN Code *"
                          className="px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#147A3B]/40"
                        />
                        <select className="px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm focus:outline-none focus:ring-2 focus:ring-[#147A3B]/40">
                          <option>Retailer</option>
                          <option>Wholesaler / Distributor</option>
                          <option>Cafe / Hotel / Restaurant</option>
                          <option>Corporate / Event Orders</option>
                          <option>Other Business Enquiry</option>
                        </select>
                      </div>
                      <input
                        type="text"
                        placeholder="Areas / Outlets Served or Estimated Requirement (optional)"
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#147A3B]/40"
                      />
                      <textarea
                        rows={4}
                        placeholder="Message or specific requirements"
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#147A3B]/40"
                      />
                      <button
                        type="submit"
                        className="snax-btn w-full h-[52px] rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E] cursor-pointer"
                      >
                        Submit B2B Enquiry
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Explicit Redirect / Switch Button to Reveal the Other Form */}
              <div className="rounded-[24px] bg-[#FFEBD9] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {mode === "customer" ? (
                  <>
                    <div>
                      <p className="font-display font-bold text-base text-[#1E1210]">
                        Reaching out for B2B, wholesale, or corporate orders?
                      </p>
                      <p className="font-body text-xs text-[#5C4B44]">
                        Switch to our dedicated business contact form.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => switchMode("b2b")}
                      className="snax-btn inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-xs shrink-0 cursor-pointer"
                    >
                      <span>B2B Contact Form</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <div>
                      <p className="font-display font-bold text-base text-[#1E1210]">
                        Looking for personal orders, availability, or feedback?
                      </p>
                      <p className="font-body text-xs text-[#5C4B44]">
                        Return to the primary customer contact form.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => switchMode("customer")}
                      className="snax-btn inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full border border-[#1E1210]/30 bg-white text-[#1E1210] font-body font-semibold text-xs shrink-0 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Customer Contact Form</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Approved Company Details Block */}
            <div className="rounded-[28px] bg-white shadow-[0_18px_42px_-18px_rgba(90,48,29,0.12)] overflow-hidden">
              <div
                className="px-6 py-4 text-[#FFF8F2] font-display font-bold text-sm flex items-center justify-between"
                style={{ background: "linear-gradient(135deg, #2D1B18 0%, #4A2314 100%)" }}
              >
                <span>Company Details</span>
                <button
                  type="button"
                  onClick={() => switchMode("b2b")}
                  className="text-[#FFB86C] hover:underline text-xs font-body cursor-pointer"
                >
                  Open B2B / Trade Form →
                </button>
              </div>
              {COMPANY_DETAILS.map((row, idx) => (
                <div
                  key={row.field}
                  className={`grid grid-cols-1 sm:grid-cols-12 px-6 py-4 text-sm gap-2 ${
                    idx % 2 === 1 ? "bg-[#FFF9F4]" : "bg-white"
                  }`}
                >
                  <span className="sm:col-span-4 font-display font-bold text-[#1E1210]">
                    {row.field}
                  </span>
                  <span className="sm:col-span-8 font-body text-[#5C4B44]">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
