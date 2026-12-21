import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy | Snaxwonders",
  description: "Launch availability in East Delhi and delivery information for Snaxwonders Jowar Puffs.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />
      <main
        className="flex-1 py-16 lg:py-24 px-4 sm:px-8 lg:px-16"
        style={{ background: "linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)" }}
      >
        <div className="max-w-3xl mx-auto rounded-[30px] bg-white p-8 sm:p-12 shadow-[0_20px_48px_-18px_rgba(90,48,29,0.12)] space-y-6">
          <div className="space-y-2 pb-4 border-b border-[#1E1210]/10">
            <p className="font-body font-semibold text-xs uppercase tracking-[0.14em] text-[#C84D09]">
              Delivery Information
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em]">
              Shipping &amp; Delivery
            </h1>
            <p className="font-body text-xs text-[#5C4B44]">
              Opa A.H. Food &amp; Beverage Pvt. Ltd. · Initial Launch Market: East Delhi, India
            </p>
          </div>

          <div className="space-y-5 font-body text-sm sm:text-[15px] text-[#5C4B44] leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">1. Launch Availability</h2>
              <p>
                Snaxwonders Jowar Puffs (20 g launch pack · ₹15 MRP) are launching first across East Delhi, India. Customers can check local availability or request packs via our{" "}
                <Link href="/find-us" className="text-[#1E1210] underline underline-offset-4">
                  Find Snaxwonders
                </Link>{" "}
                enquiry page.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">2. Online Box Orders &amp; Dispatch</h2>
              <p>
                Online direct-to-consumer box orders are packed in single-flavour boxes to preserve crispness and dispatched through verified courier partners. Estimated delivery timelines and applicable shipping charges are shown at checkout once serviceability is confirmed for your PIN code.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">3. Retail &amp; Trade Supply</h2>
              <p>
                Delivery schedules for neighbourhood retailers, wholesalers, and distributors are confirmed directly by our trade team upon order approval.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
