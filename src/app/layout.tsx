import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OREVAPERFUMES | Luxury Fragrances",
  description: "Experience the unique olfactory journey with OREVAPERFUMES. Crafted with keen artistry.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Providers>
          <div className="announcement-bar">
            BUY 2 AT PRICE OF 3 - COD AVAILABLE
          </div>
          {children}
        </Providers>
      </body>
    </html>
  );
}
