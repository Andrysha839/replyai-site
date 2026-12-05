import { NextResponse } from "next/server";
import { allow } from "@/lib/ratelimit";
import { kvEnabled, kvSetJson, zadd } from "@/lib/kv";
import { notifyNewLead, type Product } from "@/lib/leads";

const PRODUCTS = ["menu", "group", "reply", "maps", "social", "site", "shifts", "stock", "services", "pro", "other"];

export async function POST(req: Request) {
  if (!(await allow(req, "contact", 5, 3600))) return NextResponse.json({ error: "too_many" }, { status: 429 });
  if (Number(req.headers.get("content-length") ?? 0) > 6000) return NextResponse.json({ error: "too_big" }, { status: 413 });
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const c = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
  if (!b || c(b.website, 10)) return NextResponse.json({ ok: true }); // honeypot
  const name = c(b.name, 80);
  const contact = c(b.contact, 120);
  const message = c(b.message, 1000);
  const product = PRODUCTS.includes(String(b.product)) ? String(b.product) : "other";
  const lang = c(b.lang, 5);
  const business = ["restaurant", "bar", "hotel", "beauty", "auto", "fitness", "other"].includes(String(b.business)) ? String(b.business) : "";
  const looksOk = /@/.test(contact) || contact.replace(/\D/g, "").length >= 6;
  if (!name || !looksOk) return NextResponse.json({ error: "bad_request" }, { status: 400 });

  const lead = { name, contact, product, business, message, lang, at: new Date().toISOString() };
  try {
    if (kvEnabled()) {
      const id = `${Date.now()}`;
      await kvSetJson(`contact:${id}`, lead);
      await zadd("contacts", Date.now(), id);
    }
  } catch {
    /* заявку все одно сповістимо нижче */
  }
  console.log("contact-lead", JSON.stringify(lead));

  // Картка з кнопками в Telegram + /leads і аналітика (якщо задані TELEGRAM_BOT_TOKEN і TELEGRAM_CHAT_ID)
  const kinds: Record<string, Product> = { menu: "menu", maps: "google", site: "site", reply: "replyai", shifts: "turniflow" };
  const email = /^\S+@\S+\.\S+$/.test(contact) ? contact : undefined;
  await notifyNewLead({
    product: kinds[product] ?? "other",
    name,
    email,
    phone: email ? undefined : contact,
    message: [`[${product}${business ? `, ${business}` : ""}]`, message].filter(Boolean).join(" "),
    lang,
  }).catch((e) => console.error("contact notify failed", e));
  return NextResponse.json({ ok: true });
}
