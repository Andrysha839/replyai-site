import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getShiftVenue, ownerView, validToken } from "@/lib/shifts";
import { DEMO_OWNER } from "@/lib/shiftsDemo";
import OwnerView from "./OwnerView";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "KADEX Shifts", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const token = (await params).token;
  if (token === "demo") return <OwnerView token="demo" initial={DEMO_OWNER} />;
  if (!validToken(token)) notFound();
  const v = await getShiftVenue(token);
  if (!v) notFound();
  return <OwnerView token={token} initial={ownerView(v)} />;
}
