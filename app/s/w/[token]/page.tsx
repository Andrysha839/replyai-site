import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getWorkerView } from "@/lib/shifts";
import { DEMO_WORKER } from "@/lib/shiftsDemo";
import WorkerView from "./WorkerView";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "KADEX Shifts", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const token = (await params).token;
  const w = token === "demo" ? DEMO_WORKER : await getWorkerView(token);
  if (!w) notFound();
  return <WorkerView data={w} demo={token === "demo"} />;
}
