import React from "react";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";

export const CARD =
  "rounded-[30px] bg-white p-6 sm:p-8 shadow-[0_20px_48px_-18px_rgba(90,48,29,0.12)]";

export function CheckoutShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />
      <main
        className="flex-1 py-10 lg:py-16 px-4 sm:px-8 lg:px-16"
        style={{ background: "linear-gradient(180deg, #FFF9F4 0%, #FFF2E6 100%)" }}
      >
        <div className="max-w-[1120px] mx-auto">{children}</div>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
