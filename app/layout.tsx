import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-playfair" });
const body = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: { default: "Visakha Sanur Villa by Puri Signatures", template: "%s | Visakha Sanur" },
  description: "Sanctuary resort with traditional Balinese style, 10 minutes' walk from Mertasari Beach, Sanur.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="antialiased"><Header />{children}<Footer /></body>
    </html>
  );
}
