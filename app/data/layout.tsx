import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KADEX Data — Poland Logistics Database (250 companies, €49)",
  description:
    "Ready-to-use B2B list of 250 logistics companies in Poland: company, phone, website, category, city, address. €49, delivered within 24 h. Custom databases on request.",
  alternates: { canonical: "https://www.replyai.vip" },
  openGraph: {
    title: "KADEX Data — B2B databases",
    description: "250 logistics companies in Poland for €49. Custom B2B databases on request.",
    url: "https://www.replyai.vip",
    siteName: "KADEX Data",
    type: "website",
  },
};

export default function DataLayout({ children }: { children: React.ReactNode }) {
  return children;
}
