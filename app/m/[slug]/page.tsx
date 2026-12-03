import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getMenu, isMenuStyle } from "@/lib/menu";
import MenuView from "./MenuView";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = await getMenu((await params).slug);
  return { title: m ? `${m.name} — Menu` : "Menu", robots: { index: false } };
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [k: string]: string | string[] | undefined }>;
}) {
  const m = await getMenu((await params).slug);
  if (!m) notFound();
  const st = (await searchParams).style; // ?style=notte: превʼю варіанту оформлення
  return <MenuView menu={isMenuStyle(st) ? { ...m, style: st } : m} />;
}
