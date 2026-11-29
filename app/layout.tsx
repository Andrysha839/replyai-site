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
  title: "KADEX — Digital Menus with WhatsApp Ordering for Restaurants",
  description:
    "KADEX: digital menus with QR code and WhatsApp ordering for pizzerias, restaurants and cafés, set up for you. Tools for small businesses.",
  openGraph: {
    title: "KADEX — Digital Menus for Restaurants",
    description:
      "Digital menus with QR code and WhatsApp ordering for restaurants, set up for you.",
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