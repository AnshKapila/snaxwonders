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
  title: "Snaxwonders — Roasted Jowar & Oats Puffs | Eat Healthy & Stay Healthy",
  description:
    "The snack that replaces your namkeen. Roasted Jowar Puffs (Cream & Onion, Tomato & Oregano, Cheese & Herbs) and Oats Puffs (Chocolate & Strawberry), made in Delhi by Opa A.H Food & Beverage.",
  openGraph: {
    title: "Snaxwonders — Roasted Jowar & Oats Puffs",
    description:
      "Light, crunchy roasted jowar and oats puffs. Shop single pouches, Mix & Match whole boxes, or subscribe monthly.",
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
