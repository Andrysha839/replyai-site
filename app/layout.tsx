import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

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
  title: "KADEX — Digital tools for small and local businesses",
  description:
    "KADEX: digital menus with WhatsApp ordering and price lists with booking requests for small businesses.",
  openGraph: {
    title: "KADEX — Digital tools for small and local businesses",
    description:
      "Menus with WhatsApp ordering and price lists with booking requests for small businesses.",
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
        <Analytics />
      </body>
    </html>
  );
}