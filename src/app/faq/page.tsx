import type { Metadata } from "next";
import React from "react";
import { Navbar } from "@/components/sections/Navbar";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Snaxwonders FAQs | Good Questions. Clear Answers.",
  description:
    "Find answers about Snaxwonders Jowar Puffs flavours, 20 g launch pack, ₹15 price, East Delhi availability, and retail partnerships.",
};

export default function FaqPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        <FaqSection />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
