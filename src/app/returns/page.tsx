import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Returns & Refunds Policy | Snaxwonders",
  description: "Food-safety compliant returns, damaged-pack replacement, and refund policy for Snaxwonders.",
};

export default function ReturnsPolicyPage() {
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
              Customer Care
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em]">
              Returns &amp; Refunds
            </h1>
            <p className="font-body text-xs text-[#5C4B44]">
              Opa A.H. Food &amp; Beverage Pvt. Ltd. · snaxwonders.com
            </p>
          </div>

          <div className="space-y-5 font-body text-sm sm:text-[15px] text-[#5C4B44] leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">1. Food-Safety Policy</h2>
              <p>
                Because Snaxwonders Jowar Puffs are perishable food products, opened or consumed packs cannot be returned for hygiene and safety reasons.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">2. Damaged, Wrong, or Missing Items</h2>
              <p>
                If you receive a damaged box, torn seal, wrong flavour, or missing item on a direct online order, please contact us within 48 hours of delivery with your order number, batch details, and a clear photo of the pack via our{" "}
                <Link href="/contact" className="text-[#1E1210] underline underline-offset-4">
                  Contact page
                </Link>
                .
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">3. Replacement or Refund</h2>
              <p>
                Once verified by our customer care team, we will arrange a prompt replacement or issue a refund to your original payment method within 5–7 business days.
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
