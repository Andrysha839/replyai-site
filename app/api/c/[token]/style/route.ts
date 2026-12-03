import { NextResponse } from "next/server";
import { addEvent, menuSlugOf, saveClient } from "@/lib/clients";
import { getMenu, isMenuStyle, saveMenu } from "@/lib/menu";
import { clientFromParams } from "@/lib/portal";

export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  const r = await clientFromParams(params);
  if ("error" in r) return r.error;
  const c = r.client;
  const body = (await req.json().catch(() => null)) as { style?: unknown } | null;
  const slug = menuSlugOf(c);
  const menu = slug ? await getMenu(slug) : null;
  if (!menu || menu.demo || !isMenuStyle(body?.style)) return NextResponse.json({ error: "bad_request" }, { status: 400 });
  menu.style = body.style;
  c.menuStyle = body.style;
  await saveMenu(menu);
  addEvent(c, "style", { style: body.style });
  await saveClient(c);
  return NextResponse.json({ ok: true });
}
