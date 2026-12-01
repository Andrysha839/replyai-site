import { NextResponse } from "next/server";
import { allow } from "@/lib/ratelimit";
import { kvEnabled, kvSetJson, zadd } from "@/lib/kv";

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

  // Сповіщення в Telegram, якщо в Vercel задані TELEGRAM_BOT_TOKEN і TELEGRAM_CHAT_ID
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (token && chat) {
    const text = `Нова заявка з kadex.vip\nПродукт: ${product}\nБізнес: ${business || "не обрано"}\nІмʼя: ${name}\nКонтакт: ${contact}\nМова: ${lang}\n${message}`;
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text }),
    }).catch(() => null);
  }
  return NextResponse.json({ ok: true });
}
