import { NextResponse } from "next/server";
import { kvEnabled, zrangeByScore } from "@/lib/kv";
import { getLead, PRODUCT_LABEL } from "@/lib/leads";
import { verifyInitData } from "@/lib/tgauth";
import { adminChatId } from "@/lib/telegram";

// Mini App dashboard: last-14-day analytics, admin only.
export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const user = verifyInitData(b?.initData);
  const admin = adminChatId();
  if (!user || !admin || String(user.id) !== String(admin)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const DAYS = 14;
  const day = 86400000;
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  const from = start.getTime() - (DAYS - 1) * day;
  const days = Array.from({ length: DAYS }, (_, i) => ({ d: new Date(from + i * day).toISOString().slice(5, 10), leads: 0, revenue: 0 }));
  const byProduct: Record<string, number> = {};
  let leads = 0, paid = 0, revenue = 0;
  if (kvEnabled()) {
    const ids = await zrangeByScore("leads", from, "+inf");
    const all = await Promise.all(ids.map(getLead));
    for (const l of all) {
      if (!l || l.product === "data") continue; // databases are discontinued
      const i = Math.floor((new Date(l.createdAt).getTime() - from) / day);
      if (i < 0 || i >= DAYS) continue;
      leads++;
      days[i].leads++;
      byProduct[PRODUCT_LABEL[l.product]] = (byProduct[PRODUCT_LABEL[l.product]] ?? 0) + 1;
      if (l.status === "paid" || l.status === "done") {
        paid++;
        const eur = (l.amount ?? 0) / 100;
        revenue += eur;
        const j = Math.floor((new Date(l.paidAt ?? l.createdAt).getTime() - from) / day);
        if (j >= 0 && j < DAYS) days[j].revenue += eur;
      }
    }
  }
  return NextResponse.json({ days, leads, paid, revenue, byProduct });
}
