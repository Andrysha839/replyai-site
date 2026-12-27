import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getGroup } from "@/lib/group";
import GroupView from "./GroupView";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = await getGroup((await params).slug);
  return { title: g ? `${g.name} — Menu per gruppi` : "Menu per gruppi", robots: { index: false } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const g = await getGroup((await params).slug);
  if (!g) notFound();
  return <GroupView venue={g} />;
}
