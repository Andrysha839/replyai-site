import type { ClientStatus, PublicClient } from "@/lib/clients";

const STATUSES: ClientStatus[] = ["new", "in_progress", "review", "changes", "awaiting_payment", "paid", "live"];

/** Приклад клієнта для /c/demo?s=<статус>. Вигадані дані. */
export function demoClient(s: unknown): PublicClient {
  const status = STATUSES.includes(s as ClientStatus) ? (s as ClientStatus) : "new";
  const ts = new Date().toISOString();
  return {
    name: "Pizzeria Esempio",
    city: "Ostiglia",
    lang: "it",
    status,
    venue: { name: "Pizzeria Esempio", address: "Via Roma 1, Ostiglia (MN)", hours: "Mar–Dom 18:00–23:00" },
    files: [],
    requests:
      status === "changes" || status === "awaiting_payment"
        ? [{ id: "r1", text: "La Margherita costa 7 €, togliere la Diavola", at: ts, done: status !== "changes" }]
        : [],
    previewUrl: "https://claude.ai/artifact/188tDr94bNUR5gDfBSoPcY",
    menuSlug: status === "live" ? "demo" : undefined,
    subscription: status === "live" ? { active: true } : undefined,
    liveUrl: status === "live" ? "https://claude.ai/artifact/188tDr94bNUR5gDfBSoPcY" : undefined,
    payment: { currency: "eur", status: status === "paid" || status === "live" ? "paid" : "none", amountCents: 19000, monthlyCents: 1900 },
    createdAt: ts,
    updatedAt: ts,
  };
}
