import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Türkiye Dental - Premium Dental Tourism in Turkey",
  description:
    "Experience world-class dental care in Turkey with affordable prices, expert dentists, and comprehensive dental tourism packages.",
  keywords:
    "dental tourism, Turkey dental, dental implants Turkey, dental care, cosmetic dentistry, affordable dentistry",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
