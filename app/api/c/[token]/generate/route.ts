import { NextResponse } from "next/server";
import { addEvent, clientUrl, menuSlugOf, saveClient } from "@/lib/clients";
import { readFileBuffer } from "@/lib/files";
import { syncVenue } from "@/lib/clientmenu";
import { aiConfigured, generateMenu, Part } from "@/lib/menuai";
import { Menu, getMenu, makeSlug, saveMenu } from "@/lib/menu";
import { clientFromParams, notifyClientAction } from "@/lib/portal";
import { allow } from "@/lib/ratelimit";

export const maxDuration = 60;

const AI_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

// Клієнт натискає «Crea il menu»: ШІ читає завантажені фото/PDF і створює меню (превʼю).
export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  if (!(await allow(req, "clientgen", 10, 3600))) return NextResponse.json({ error: "too_many" }, { status: 429 });
  const r = await clientFromParams(params);
  if ("error" in r) return r.error;
  const c = r.client;
  if (!aiConfigured()) return NextResponse.json({ error: "no_ai_key" }, { status: 501 });

  const files = c.files.filter((f) => f.kind === "menu" && AI_TYPES.includes(f.contentType)).slice(0, 6);
  if (!files.length) return NextResponse.json({ error: "no_files" }, { status: 400 });

  const parts: Part[] = [];
  for (const f of files) {
    const buf = await readFileBuffer(f.pathname);
    if (buf) parts.push({ mediaType: f.contentType, b64: buf.toString("base64") });
  }
  if (!parts.length) return NextResponse.json({ error: "no_files" }, { status: 400 });

  let result;
  try {
    result = await generateMenu(parts);
  } catch (e) {
    console.error("client menu ai failed", e);
    return NextResponse.json({ error: "ai_failed" }, { status: 502 });
  }
  const cats = result.categories;
  if (!cats.length) return NextResponse.json({ error: "nothing_found" }, { status: 422 });

  const slug = menuSlugOf(c);
  const menu: Menu = (slug ? await getMenu(slug) : null) ?? {
    slug: makeSlug(c.venue.name || c.name),
    name: c.venue.name || c.name,
    categories: [],
    style: "trattoria",
    createdAt: new Date().toISOString(),
  };
  menu.categories = cats;
  syncVenue(menu, c);
  await saveMenu(menu);

  c.menuCheck = { issues: result.issues, verified: result.verified, at: new Date().toISOString() };
  c.menuSlug = menu.slug;
  c.menuStyle = menu.style ?? "moderno";
  const base = new URL(clientUrl(c)).origin;
  c.previewUrl = `${base}/m/${menu.slug}`;
  if (c.status === "new" || c.status === "in_progress" || c.status === "changes") c.status = "review";
  addEvent(c, "ai_menu", { items: cats.reduce((n, x) => n + x.items.length, 0) });
  await saveClient(c);
  await notifyClientAction(c, "✨", `ШІ створив меню з його фото (перевірка: ${result.verified ? `ок, приміток ${result.issues.length}` : "не пройшла"}).`);
  return NextResponse.json({ ok: true, slug: menu.slug });
}
