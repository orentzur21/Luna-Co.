import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Luna & Co. - Custom Hand-Painted Wall Art & Murals",
  description: "Boutique art and design studio specializing in custom hand-painted wall art and murals for homes and businesses. Graphic design, digital illustrations, and art licensing services.",
  keywords: "wall art, murals, custom painting, hand-painted, art studio, graphic design, digital illustrations, art licensing",
  openGraph: {
    title: "Luna & Co. - Custom Hand-Painted Wall Art & Murals",
    description: "Boutique art and design studio specializing in custom hand-painted wall art and murals",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
