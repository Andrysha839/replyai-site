import { NextResponse } from "next/server";
import { allow } from "@/lib/ratelimit";
import { kvEnabled, zadd } from "@/lib/kv";
import { paymentUrl, saveLead, type Lead } from "@/lib/leads";
import { tgDisplayName, verifyInitData } from "@/lib/tgauth";

// Mini App → Stripe Payment Link for the Poland database (the only product with a public price list).
// Admin gets the card when Stripe confirms payment; the customer gets a confirmation in the bot.
export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const user = verifyInitData(b?.initData);
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!(await allow(req, "tgbuy", 10, 3600))) return NextResponse.json({ error: "too_many" }, { status: 429 });
  const now = new Date().toISOString();
  const lead: Lead = {
    id: Math.random().toString(36).slice(2, 10),
    createdAt: now,
    updatedAt: now,
    status: "invoiced",
    product: "data",
    source: "telegram",
    name: tgDisplayName(user),
    tgChatId: user.id,
    tgUsername: user.username,
    lang: String(b?.lang ?? user.language_code ?? "en").slice(0, 5),
    message: "[Poland Logistics Database]",
  };
  const url = paymentUrl(lead);
  if (!url) return NextResponse.json({ error: "unavailable" }, { status: 503 });
  lead.invoiceUrl = url;
  if (kvEnabled()) {
    await saveLead(lead);
    await zadd(`tgorders:${user.id}`, Date.now(), lead.id);
  }
  return NextResponse.json({ url });
}
