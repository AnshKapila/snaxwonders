"use client";

import React, { useState } from "react";
import { ProductSku } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ClaimsMarquee } from "@/components/sections/ClaimsMarquee";
import { FlavourSpotlight } from "@/components/sections/FlavourSpotlight";
import { WatchAndShop } from "@/components/sections/WatchAndShop";
import { CraftBento } from "@/components/sections/CraftBento";
import { FoundersBento } from "@/components/sections/FoundersBento";
import { MixAndMatch } from "@/components/sections/MixAndMatch";
import { SubscribeSection } from "@/components/sections/SubscribeSection";
import { AlsoAvailableOn } from "@/components/sections/AlsoAvailableOn";
import { Testimonials } from "@/components/sections/Testimonials";
import { WholesaleBand } from "@/components/sections/WholesaleBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { NutritionModal } from "@/components/NutritionModal";

export default function HomePage() {
  const [nutritionProduct, setNutritionProduct] = useState<ProductSku | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFE8D6] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ClaimsMarquee />
        <FlavourSpotlight onOpenNutrition={setNutritionProduct} />
        <WatchAndShop onOpenNutrition={setNutritionProduct} />
        <CraftBento />
        <FoundersBento />
        <MixAndMatch />
        <SubscribeSection />
        <AlsoAvailableOn />
        <Testimonials />
        <WholesaleBand />
        <FaqSection />
      </main>
      <Footer />

      <CartDrawer />
      <NutritionModal
        product={nutritionProduct}
        onClose={() => setNutritionProduct(null)}
      />
    </div>
  );
}
