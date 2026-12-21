import type { Metadata } from "next";
import React from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Terms & Conditions | Snaxwonders",
  description: "Terms of use for snaxwonders.com operated by Opa A.H. Food & Beverage Pvt. Ltd.",
};

export default function TermsPage() {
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
              Legal &amp; Trust
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em]">
              Terms &amp; Conditions
            </h1>
            <p className="font-body text-xs text-[#5C4B44] leading-relaxed">
              OPA A.H FOOD &amp; BEVERAGE PRIVATE LIMITED · snaxwonders.com
              <br />
              FSSAI Lic. No. 13326003000420 · GSTIN 07AAFCO3727L1Z6 · CIN U10799DC2026PTC475054 · Vishwas Nagar, Shahdara, East Delhi — 110032
            </p>
          </div>

          <div className="space-y-5 font-body text-sm sm:text-[15px] text-[#5C4B44] leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">1. General Use</h2>
              <p>
                This website (snaxwonders.com) is owned and operated by Opa A.H. Food &amp; Beverage Pvt. Ltd., founders Shiva Pawar and Shama Pawar. By accessing or using this website, you agree to these terms.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">2. Product Information &amp; Packaging</h2>
              <p>
                Product descriptions and launch pricing (20 g · ₹15) are provided for reference. Always refer to the physical product packaging for verified ingredients, allergen declarations, nutritional information, FSSAI licence number, batch code, and manufacturing date.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">3. Trade &amp; Wholesale Enquiries</h2>
              <p>
                Submitting a Partner With Us / Trade Enquiry does not constitute a binding supply agreement, exclusivity, or pricing commitment. All commercial terms, MOQs, and margins are confirmed separately in writing by Opa A.H. Food &amp; Beverage Pvt. Ltd.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">4. Intellectual Property</h2>
              <p>
                All Snaxwonders trademarks, brand names, packaging artwork, photography, and website content belong to Opa A.H. Food &amp; Beverage Pvt. Ltd. and may not be reproduced without written permission.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">5. Governing Law</h2>
              <p>
                These terms are governed by the laws of India, with jurisdiction in Delhi, India.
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
