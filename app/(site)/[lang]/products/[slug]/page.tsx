import { notFound } from "next/navigation";
import ProductView from "@/components/ProductView";
import { productSlugs, translations } from "@/lib/content";
import { TRANSLATED } from "@/lib/langs";
import { alternates } from "@/lib/seo";

export function generateStaticParams() {
  return TRANSLATED.flatMap((lang) => productSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const t = translations[lang] ?? translations.en;
  const p = t.solutionsList.find((x: any) => x.slug === slug);
  return p ? { title: `${p.name} — KADEX`, description: p.tagline, alternates: alternates(lang, `/products/${slug}`), openGraph: { title: `${p.name} — KADEX`, description: p.tagline, url: `https://www.kadex.vip/${lang}/products/${slug}`, siteName: "KADEX", type: "website" } } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!productSlugs.includes(slug)) notFound();
  return <ProductView slug={slug} />;
}
