import type { Metadata } from "next";
import { MotionConfig } from "motion/react";
import { Anek_Latin, Inter, Outfit } from "next/font/google";
import "./globals.css";
import "leaflet/dist/leaflet.css";

const outfit = Outfit({ variable: "--font-outfit", weight: ["400", "500", "600", "700"], subsets: ["latin"] });
const anekLatin = Anek_Latin({ variable: "--font-anek-latin", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", weight: ["400", "500", "600", "700", "800"], subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "RivinityADS | Advertising, made clearer",
  description: "Explore advertiser campaign and publisher website workflows in the RivinityADS frontend prototype.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anekLatin.variable} ${outfit.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
