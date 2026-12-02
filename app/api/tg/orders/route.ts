import { NextResponse } from "next/server";
import { kvEnabled, zlatest } from "@/lib/kv";
import { getLead, PRODUCT_LABEL } from "@/lib/leads";
import { verifyInitData } from "@/lib/tgauth";

// Mini App: "My orders" for the verified Telegram user (only their own leads).
export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const user = verifyInitData(b?.initData);
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!kvEnabled()) return NextResponse.json({ orders: [] });
  const ids = await zlatest(`tgorders:${user.id}`, 20);
  const leads = await Promise.all(ids.map(getLead));
  const orders = leads
    .filter((l) => l && l.tgChatId === user.id)
    .map((l) => ({
      id: l!.id,
      title: l!.message?.match(/^\[(.+?)\]/)?.[1] || PRODUCT_LABEL[l!.product],
      status: l!.status,
      at: l!.createdAt,
      payUrl: l!.status === "invoiced" ? l!.invoiceUrl : undefined,
      amount: l!.amount,
      currency: l!.currency,
    }));
  return NextResponse.json({ orders });
}
