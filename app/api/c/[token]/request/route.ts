import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { addEvent, saveClient } from "@/lib/clients";
import { clean, clientFromParams, notifyClientAction } from "@/lib/portal";
import { esc } from "@/lib/telegram";

export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  const r = await clientFromParams(params);
  if ("error" in r) return r.error;
  const c = r.client;
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const text = clean(body.text, 2000);
  if (!text) return NextResponse.json({ error: "empty" }, { status: 400 });
  if (c.requests.filter((x) => !x.done).length >= 30) {
    return NextResponse.json({ error: "too_many" }, { status: 429 });
  }

  c.requests.push({ id: randomBytes(4).toString("hex"), text, at: new Date().toISOString(), done: false });
  if (c.status === "review") c.status = "changes";
  addEvent(c, "request");
  await saveClient(c);
  await notifyClientAction(c, "✏️", `Просить правку:\n«${esc(text)}»`);
  return NextResponse.json({ ok: true });
}
