import type { Metadata } from "next";
import React from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Privacy Policy | Snaxwonders",
  description: "How Opa A.H. Food & Beverage Pvt. Ltd. (Snaxwonders) collects, uses, and protects your information.",
};

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="font-body text-xs text-[#5C4B44] leading-relaxed">
              OPA A.H FOOD &amp; BEVERAGE PRIVATE LIMITED · Brand: Snaxwonders (snaxwonders.com)
              <br />
              Ground Floor, P No. 7/3, Kh. No. 804, Plot No. 3, Karkari Road Front, Gali No. 1, Vishwas Nagar, Shahdara, East Delhi — 110032 · FSSAI Lic. No. 13326003000420 · CIN U10799DC2026PTC475054
            </p>
          </div>

          <div className="space-y-5 font-body text-sm sm:text-[15px] text-[#5C4B44] leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">1. Information We Collect</h2>
              <p>
                When you submit an availability enquiry, product feedback, trade partnership request, or online order on snaxwonders.com, we may collect your name, phone number, email address, city/PIN code, shipping address, and message details solely to respond to your request or fulfil your order.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">2. How We Use Your Information</h2>
              <p>
                We use your details strictly to answer product availability enquiries, process customer orders and invoices, coordinate trade/distribution partnerships, improve our baked jowar snacks, and comply with applicable Indian laws. We do not sell or rent your personal data to third parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">3. Payments &amp; Logistics Partners</h2>
              <p>
                Where online checkout is enabled, payment processing is handled securely by RBI-compliant payment gateways and order delivery is coordinated through verified logistics partners. Card or UPI credentials are never stored on our servers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">4. Cookies &amp; Analytics</h2>
              <p>
                We may use basic cookies and privacy-conscious analytics to understand website traffic, remember cart selections, and improve page performance. You can control cookies through your browser settings at any time.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display font-bold text-xl text-[#1E1210]">5. Contact &amp; Data Requests</h2>
              <p>
                To request access, correction, or deletion of your personal information, please reach out to Opa A.H. Food &amp; Beverage Pvt. Ltd. via our Contact page at snaxwonders.com/contact.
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
