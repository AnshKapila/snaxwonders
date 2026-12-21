"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { COMPANY_DETAILS, PRODUCTS } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export default function FindUsPage() {
  const [enquirySent, setEnquirySent] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        {/* Hero — Content Master v2.0 Page 08 */}
        <section
          className="w-full py-16 lg:py-22 px-4 sm:px-8 lg:px-16"
          style={{
            background:
              "radial-gradient(circle at 80% 20%, rgba(255, 196, 140, 0.42), transparent 48%), linear-gradient(180deg, #FFF8F2 0%, #FFE8D4 100%)",
          }}
        >
          <div className="max-w-[1312px] mx-auto space-y-4">
            <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
              Find Snaxwonders · East Delhi Launch
            </p>
            <h1 className="font-display font-extrabold text-[42px] sm:text-[54px] xl:text-[64px] leading-[0.96] tracking-[-0.04em] max-w-3xl">
              Looking for Snaxwonders near you?
            </h1>
            <p className="font-body text-base sm:text-lg text-[#5C4B44] max-w-2xl leading-relaxed">
              Our launch journey starts in East Delhi. Tell us your area or PIN code and the flavour you&apos;re looking for, and get in touch to ask about product availability.
            </p>
          </div>
        </section>

        {/* Two Forms: Availability Enquiry + Product Feedback */}
        <section
          className="w-full py-16 lg:py-24 px-4 sm:px-8 lg:px-16"
          style={{ background: "linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)" }}
        >
          <div className="max-w-[1312px] mx-auto space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Customer Availability Enquiry */}
              <div className="rounded-[30px] bg-white p-7 sm:p-9 shadow-[0_20px_48px_-18px_rgba(90,48,29,0.14)]">
                {enquirySent ? (
                  <div className="py-12 text-center space-y-3">
                    <CheckCircle2 className="w-11 h-11 text-[#C84D09] mx-auto" />
                    <h2 className="font-display font-bold text-2xl">Availability Enquiry Sent</h2>
                    <p className="font-body text-sm text-[#5C4B44]">
                      Thank you! Our team will check availability in your area and get back to you.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setEnquirySent(true);
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="font-body font-semibold text-xs uppercase tracking-[0.12em] text-[#C84D09]">
                        Ask About Availability
                      </p>
                      <h2 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                        Customer Enquiry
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
                      rows={3}
                      placeholder="Message (area, landmark, or packs needed)"
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                    />
                    <button
                      type="submit"
                      className="snax-btn w-full h-[52px] rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E] cursor-pointer"
                    >
                      Send Enquiry
                    </button>
                  </form>
                )}
              </div>

              {/* Product Feedback Form */}
              <div
                id="feedback"
                className="rounded-[30px] bg-white p-7 sm:p-9 shadow-[0_20px_48px_-18px_rgba(90,48,29,0.14)]"
              >
                {feedbackSent ? (
                  <div className="py-12 text-center space-y-3">
                    <CheckCircle2 className="w-11 h-11 text-[#C84D09] mx-auto" />
                    <h2 className="font-display font-bold text-2xl">Feedback Received</h2>
                    <p className="font-body text-sm text-[#5C4B44]">
                      Thank you for sharing your honest thoughts with the Snaxwonders team.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setFeedbackSent(true);
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="font-body font-semibold text-xs uppercase tracking-[0.12em] text-[#C84D09]">
                        Tried a Pack?
                      </p>
                      <h2 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                        Product Feedback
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
                      placeholder="Phone or Email *"
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <select className="px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40">
                        {PRODUCTS.map((p) => (
                          <option key={p.id}>{p.name}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Batch Details (optional)"
                        className="px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                      />
                    </div>
                    <textarea
                      required
                      rows={3}
                      placeholder="Share your feedback on taste, crunch, or packaging *"
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#FFF7F0] text-sm placeholder:text-[#5C4B44]/60 focus:outline-none focus:ring-2 focus:ring-[#FF7A21]/40"
                    />
                    <button
                      type="submit"
                      className="snax-btn w-full h-[52px] rounded-full bg-[#1E1210] text-[#FFF8F2] font-body font-semibold text-sm hover:bg-[#3A231E] cursor-pointer"
                    >
                      Share Feedback
                    </button>
                  </form>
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
                <Link href="/wholesale" className="text-[#FFB86C] hover:underline text-xs font-body">
                  Looking for Business / Trade Enquiries? →
                </Link>
              </div>
              {COMPANY_DETAILS.map((row, idx) => (
                <div
                  key={row.field}
                  className={`grid grid-cols-1 sm:grid-cols-12 px-6 py-4 text-sm gap-2 ${
                    idx % 2 === 1 ? "bg-[#FFF9F4]" : "bg-white"
                  }`}
                >
                  <div className="sm:col-span-4 font-display font-bold text-[#1E1210]">{row.field}</div>
                  <div className="sm:col-span-8 font-body text-[#5C4B44]">{row.value}</div>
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
