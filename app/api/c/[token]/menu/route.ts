import { NextResponse } from "next/server";
import { addEvent, menuSlugOf, saveClient } from "@/lib/clients";
import { clientFromParams, notifyClientAction } from "@/lib/portal";
import { syncVenue } from "@/lib/clientmenu";
import { allow } from "@/lib/ratelimit";
import { getMenu, sanitize, saveMenu } from "@/lib/menu";

// Клієнт сам редагує опубліковане меню: страви, ціни, «esaurito», години, WhatsApp.
// Доступ: лише за особистим токеном і лише своє меню.

export async function GET(_req: Request, { params }: { params: Promise<{ token: string }> }) {
  const r = await clientFromParams(params);
  if ("error" in r) return r.error;
  const slug = menuSlugOf(r.client);
  const menu = slug ? await getMenu(slug) : null;
  if (!menu) return NextResponse.json({ error: "no_menu" }, { status: 404 });
  return NextResponse.json({ categories: menu.categories });
}

export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  if (!(await allow(req, "clientmenu", 60, 600))) return NextResponse.json({ error: "too_many" }, { status: 429 });
  const r = await clientFromParams(params);
  if ("error" in r) return r.error;
  const c = r.client;
  const slug = menuSlugOf(c);
  const menu = slug ? await getMenu(slug) : null;
  if (!menu || menu.demo) return NextResponse.json({ error: "no_menu" }, { status: 404 });

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const categories = sanitize(body?.categories);
  if (!categories.length) return NextResponse.json({ error: "empty_menu" }, { status: 400 });

  menu.categories = categories;
  syncVenue(menu, c);
  await saveMenu(menu);
  addEvent(c, "menu_edit", { items: categories.reduce((n, x) => n + x.items.length, 0) });
  await saveClient(c);
  await notifyClientAction(c, "🍕", "Оновив меню сам (страви/ціни).");
  return NextResponse.json({ ok: true });
}
