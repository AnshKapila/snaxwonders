import type { Metadata } from "next";
import { Bricolage_Grotesque, Poppins } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CartProvider } from "@/components/CartContext";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Snaxwonders — Baked Jowar Puffs | Light Puff, Big Crunch, Bold Flavour",
  description:
    "Healthy baked Jowar Puffs — Light Puff, Big Crunch, Bold Flavour. Cream & Onion, Tomato & Oregano, and Cheese & Herbs by Shiva & Shama Pawar (Opa A.H Food & Beverage).",
  openGraph: {
    title: "Snaxwonders — Baked Jowar Puffs | Eat Healthy & Stay Healthy",
    description:
      "Baked, never fried whole-grain Jowar Puffs with bold flavour. Shop single pouches, Mix & Match whole boxes, or subscribe monthly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolageGrotesque.variable} ${poppins.variable}`}>
      <body className="bg-[#FFF4EA] text-[#1E1210] font-body antialiased">
        <SmoothScrollProvider>
          <CartProvider>{children}</CartProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
