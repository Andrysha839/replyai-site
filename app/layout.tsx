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
  metadataBase: new URL("https://www.kadex.vip"),
  title: "KADEX — B2B Data & Digital Menus for Restaurants",
  description:
    "KADEX: a ready-to-use database of 250 logistics companies in Poland (€49) and digital menus with QR code and WhatsApp ordering for restaurants.",
  openGraph: {
    title: "KADEX — B2B Data & Digital Menus for Restaurants",
    description:
      "Ready-to-use B2B databases and digital menus with WhatsApp ordering for small businesses.",
    url: "https://www.kadex.vip",
    siteName: "KADEX",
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
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        {children}
      </body>
    </html>
  );
}