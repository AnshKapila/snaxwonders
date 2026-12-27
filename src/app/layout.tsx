import type { Metadata } from "next";
import "./fonts/fonts.css";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CartProvider } from "@/components/CartContext";
import { CatalogProvider } from "@/components/CatalogContext";
import { getLiveCatalog } from "@/lib/woo/store-api";

// Pages refresh WooCommerce prices and stock at most once a minute.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Snaxwonders Jowar Puffs | Desi Grain. Global Taste.",
  description:
    "Discover airy, crispy Snaxwonders Jowar Puffs in three exciting flavours. Explore our 20 g launch range (₹15) and find out where to enquire.",
  openGraph: {
    title: "Snaxwonders Jowar Puffs | Desi Grain. Global Taste.",
    description:
      "Wonder in every crunch. Oven-baked Jowar Puffs in Cream & Onion, Cheese & Herbs, and Tomato & Oregano.",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const catalog = await getLiveCatalog();

  return (
    <html lang="en">
      <body className="bg-[#FFF4EA] text-[#1E1210] font-body antialiased">
        <SmoothScrollProvider>
          <CatalogProvider catalog={catalog}>
            <CartProvider>{children}</CartProvider>
          </CatalogProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
