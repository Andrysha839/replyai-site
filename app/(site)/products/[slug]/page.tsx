import { notFound } from "next/navigation";
import ProductView from "@/components/ProductView";
import { productSlugs, translations } from "@/lib/content";

export function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = translations.en.solutionsList.find((x: any) => x.slug === slug);
  return p ? { title: `${p.name} — KADEX`, description: p.tagline } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!productSlugs.includes(slug)) notFound();
  return <ProductView slug={slug} />;
}
