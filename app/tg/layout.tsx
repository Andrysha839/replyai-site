import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "KADEX",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#111211",
};

export default function TgLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#111211] text-white">{children}</div>;
}
