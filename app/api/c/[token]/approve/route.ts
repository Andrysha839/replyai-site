import { NextResponse } from "next/server";
import { addEvent, euros, saveClient } from "@/lib/clients";
import { clientFromParams, notifyClientAction } from "@/lib/portal";

export async function POST(_req: Request, { params }: { params: Promise<{ token: string }> }) {
  const r = await clientFromParams(params);
  if ("error" in r) return r.error;
  const c = r.client;
  if (!["review", "changes"].includes(c.status)) return NextResponse.json({ ok: true, unchanged: true });

  c.status = c.payment.status === "paid" ? "paid" : "awaiting_payment";
  c.approvedAt = new Date().toISOString();
  addEvent(c, "approved");
  await saveClient(c);

  const price = c.payment.amountCents
    ? `Сума: ${euros(c.payment.amountCents)}${c.payment.monthlyCents ? ` + ${euros(c.payment.monthlyCents)}/міс` : ""}.`
    : "⚠️ Ціну ще не задано, клієнт не зможе оплатити. Постав ціну в боті.";
  await notifyClientAction(c, "✅", `Схвалив меню. ${price}`);
  return NextResponse.json({ ok: true });
}
