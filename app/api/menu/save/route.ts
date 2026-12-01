import { NextResponse } from "next/server";
import { allow } from "@/lib/ratelimit";
import QRCode from "qrcode";
import { adminOk, makeSlug, sanitize, saveMenu, type Menu } from "@/lib/menu";

export async function POST(req: Request) {
  if (!(await allow(req, "save", 20, 600))) return NextResponse.json({ error: "too_many" }, { status: 429 });
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b || !adminOk(b.key)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const name = String(b.name ?? "").trim().slice(0, 80);
  const categories = sanitize(b.categories);
  if (!name || !categories.length) return NextResponse.json({ error: "bad_request" }, { status: 400 });
  const wa = String(b.whatsapp ?? "").replace(/\D/g, "").slice(0, 15);
  const menu: Menu = {
    slug: makeSlug(name),
    name,
    address: String(b.address ?? "").trim().slice(0, 160) || undefined,
    hours: String(b.hours ?? "").trim().slice(0, 160) || undefined,
    whatsapp: wa || undefined,
    categories,
    createdAt: new Date().toISOString(),
  };
  await saveMenu(menu);
  const origin = new URL(req.url).origin;
  const url = `${origin}/m/${menu.slug}`;
  const qrSvg = await QRCode.toString(url, { type: "svg", margin: 2, width: 512 });
  return NextResponse.json({ slug: menu.slug, url, qrSvg });
}
