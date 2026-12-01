import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import { TRANSLATED } from "@/lib/langs";

export const dynamicParams = false;

export function generateStaticParams() {
  return TRANSLATED.map((lang) => ({ lang }));
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!TRANSLATED.includes(lang)) notFound();
  return <SiteShell urlLang={lang}>{children}</SiteShell>;
}
