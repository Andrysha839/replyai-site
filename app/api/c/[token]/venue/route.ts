import { NextResponse } from "next/server";
import { addEvent, saveClient } from "@/lib/clients";
import { clean, clientFromParams, notifyClientAction } from "@/lib/portal";
import { syncVenue } from "@/lib/clientmenu";
import { getMenu, saveMenu } from "@/lib/menu";
import { menuSlugOf } from "@/lib/clients";
import { esc } from "@/lib/telegram";

const FIELDS = ["name", "address", "hours", "whatsapp", "instagram", "notes"] as const;
const LABELS: Record<(typeof FIELDS)[number], string> = {
  name: "Назва",
  address: "Адреса",
  hours: "Години",
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  notes: "Примітки",
};

export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  const r = await clientFromParams(params);
  if ("error" in r) return r.error;
  const c = r.client;
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;

  const changed: string[] = [];
  for (const f of FIELDS) {
    if (!(f in body)) continue;
    const v = clean(body[f], f === "notes" || f === "hours" ? 1000 : 200);
    if (v !== c.venue[f]) {
      c.venue[f] = v;
      changed.push(`${LABELS[f]}: ${v ? esc(v) : "—"}`);
    }
  }
  if (!changed.length) return NextResponse.json({ ok: true, unchanged: true });

  addEvent(c, "venue", { fields: changed.length });
  await saveClient(c);
  const slug = menuSlugOf(c);
  const menu = slug ? await getMenu(slug) : null;
  if (menu && !menu.demo) {
    syncVenue(menu, c);
    await saveMenu(menu);
  }
  await notifyClientAction(c, "📝", `Оновив дані закладу:\n${changed.join("\n")}`);
  return NextResponse.json({ ok: true });
}
