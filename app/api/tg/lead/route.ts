import { NextResponse } from "next/server";
import { allow } from "@/lib/ratelimit";
import { kvEnabled, zadd } from "@/lib/kv";
import { notifyNewLead, type Product } from "@/lib/leads";
import { productSlugs } from "@/lib/content";
import { tgDisplayName, verifyInitData } from "@/lib/tgauth";

// Mini App → admin: a request (or "notify me at launch") for a product, linked to the Telegram user.
const PRODUCT_BY_SLUG: Record<string, Product> = { menu: "menu", maps: "google", site: "site", reply: "replyai", shifts: "turniflow" };

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") ?? 0) > 6000) return NextResponse.json({ error: "too_big" }, { status: 413 });
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const user = verifyInitData(b?.initData);
  if (!b || !user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!(await allow(req, "tglead", 10, 3600))) return NextResponse.json({ error: "too_many" }, { status: 429 });

  const c = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
  const slug = String(b.product ?? "");
  const isData = slug === "data";
  if (!isData && !productSlugs.includes(slug)) return NextResponse.json({ error: "bad_request" }, { status: 400 });
  const title = c(b.title, 60);
  const contact = c(b.contact, 120);
  const note = c(b.message, 1000);
  const email = /@/.test(contact) ? contact : undefined;
  const phone = !email && contact.replace(/\D/g, "").length >= 6 ? contact : undefined;

  const lead = await notifyNewLead({
    product: isData ? "data" : (PRODUCT_BY_SLUG[slug] ?? "other"),
    source: "telegram",
    name: c(b.name, 80) || tgDisplayName(user),
    phone,
    email,
    message: [title && `[${title}]`, note].filter(Boolean).join(" ") || undefined,
    lang: c(b.lang, 5) || user.language_code,
    tgChatId: user.id,
    tgUsername: user.username,
  });
  if (!lead) return NextResponse.json({ error: "unavailable" }, { status: 503 });
  if (kvEnabled()) await zadd(`tgorders:${user.id}`, Date.now(), lead.id);
  return NextResponse.json({ ok: true, id: lead.id });
}
