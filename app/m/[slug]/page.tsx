import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getMenu } from "@/lib/menu";
import MenuView from "./MenuView";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = await getMenu((await params).slug);
  return { title: m ? `${m.name} — Menu` : "Menu", robots: { index: false } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const m = await getMenu((await params).slug);
  if (!m) notFound();
  return <MenuView menu={m} />;
}
