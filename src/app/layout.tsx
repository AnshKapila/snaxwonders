import type { Metadata } from "next";
import { Space_Grotesk, Poppins } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CartProvider } from "@/components/CartContext";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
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
    <html lang="en" className={`${spaceGrotesk.variable} ${poppins.variable}`}>
      <body className="bg-[#FFE8D6] text-[#1E1210] font-body antialiased">
        <SmoothScrollProvider>
          <CartProvider>{children}</CartProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
