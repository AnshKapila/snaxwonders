"use client";

import React from "react";
import { Navbar } from "@/components/sections/Navbar";
import { MixAndMatch } from "@/components/sections/MixAndMatch";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export default function MixAndMatchPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFE8D6] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        <MixAndMatch showFullPageLink={false} />
        <FaqSection />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
