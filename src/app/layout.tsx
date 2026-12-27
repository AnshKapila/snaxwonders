import type { Metadata } from "next";
import { Bricolage_Grotesque, Noto_Sans_Devanagari, Poppins } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CartProvider } from "@/components/CartContext";
import { CatalogProvider } from "@/components/CatalogContext";
import { getLiveCatalog } from "@/lib/woo/store-api";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["600", "700", "800"],
  variable: "--font-devanagari",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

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
    <html lang="en" className={`${bricolageGrotesque.variable} ${notoDevanagari.variable} ${poppins.variable}`}>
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
