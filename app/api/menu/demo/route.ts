import { NextResponse } from "next/server";
import { kvEnabled, kvSetJson, zadd } from "@/lib/kv";
import { notifyNewLead } from "@/lib/leads";
import { makeSlug, parseMenuImage, parseMenuText, rateLimit, saveMenu, type Menu } from "@/lib/menu";

const TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Публічний: власник сам створює демо-меню (водяний знак, 7 днів, без реальних замовлень). */
export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "bad_request" }, { status: 400 });
  if (String(form.get("website") ?? "")) return NextResponse.json({ error: "bad_request" }, { status: 400 }); // honeypot
  if (!(await rateLimit("demo", ip, 5))) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const name = String(form.get("name") ?? "").trim().slice(0, 80);
  const phone = String(form.get("phone") ?? "").trim().slice(0, 40);
  if (!name) return NextResponse.json({ error: "bad_request" }, { status: 400 });

  let categories;
  try {
    const file = form.get("file");
    if (file instanceof File && file.size > 0) {
      if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ error: "no_photo" }, { status: 501 });
      if (!TYPES.includes(file.type)) return NextResponse.json({ error: "bad_type" }, { status: 415 });
      if (file.size > 4 * 1024 * 1024) return NextResponse.json({ error: "too_big" }, { status: 413 });
      if (!(await rateLimit("demophoto", ip, 2))) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
      categories = await parseMenuImage(Buffer.from(await file.arrayBuffer()).toString("base64"), file.type);
    } else {
      categories = parseMenuText(String(form.get("text") ?? "").slice(0, 6000));
    }
  } catch {
    return NextResponse.json({ error: "parse_failed" }, { status: 502 });
  }
  if (!categories.length) return NextResponse.json({ error: "empty" }, { status: 422 });

  const menu: Menu = { slug: makeSlug(name), name, categories, createdAt: new Date().toISOString(), demo: true };
  await saveMenu(menu);

  // Заявка для Андрія: Redis + лог + картка в Telegram (/leads).
  const lead = { venue: name, phone, demo: menu.slug, at: menu.createdAt };
  console.log("menu-demo-created", JSON.stringify(lead));
  try {
    if (kvEnabled()) {
      const id = `${Date.now()}`;
      await kvSetJson(`menulead:${id}`, lead);
      await zadd("menuleads", Date.now(), id);
    }
    const url = `${new URL(req.url).origin}/m/${menu.slug}`;
    await notifyNewLead({ product: "menu", business: name, phone: phone || undefined, message: `Створив демо-меню: ${url}`, lang: "it" });
  } catch (e) {
    console.error("menu-demo notify failed", e); // демо вже збережене, клієнт має його отримати
  }
  return NextResponse.json({ slug: menu.slug });
}
