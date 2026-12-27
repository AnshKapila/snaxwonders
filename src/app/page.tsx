"use client";

import React, { useState } from "react";
import { ProductSku } from "@/data/products";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ClaimsMarquee } from "@/components/sections/ClaimsMarquee";
import { FlavourSpotlight } from "@/components/sections/FlavourSpotlight";
import { WatchAndShop } from "@/components/sections/WatchAndShop";
import { WhyJowarBand } from "@/components/sections/WhyJowarBand";
import { NutritionOverviewBand } from "@/components/sections/NutritionOverviewBand";
import { CompareSnacksBand } from "@/components/sections/CompareSnacksBand";
import { CraftBento } from "@/components/sections/CraftBento";
import { FoundersBento } from "@/components/sections/FoundersBento";
import { MixAndMatch } from "@/components/sections/MixAndMatch";
import { SUBSCRIPTIONS_ENABLED } from "@/data/features";
import { SubscribeSection } from "@/components/sections/SubscribeSection";
import { WholesaleBand } from "@/components/sections/WholesaleBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { NutritionModal } from "@/components/NutritionModal";

export default function HomePage() {
  const [nutritionProduct, setNutritionProduct] = useState<ProductSku | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4EA] text-[#1E1210]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ClaimsMarquee />
        <FlavourSpotlight onOpenNutrition={setNutritionProduct} />
        <WatchAndShop onOpenNutrition={setNutritionProduct} />
        <WhyJowarBand />
        <NutritionOverviewBand />
        <CompareSnacksBand />
        <CraftBento />
        <FoundersBento />
        <MixAndMatch />
        {SUBSCRIPTIONS_ENABLED && <SubscribeSection />}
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
