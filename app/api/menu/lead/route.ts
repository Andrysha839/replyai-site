import { NextResponse } from "next/server";
import { allow } from "@/lib/ratelimit";
import { kvEnabled, zadd, kvSetJson } from "@/lib/kv";

export async function POST(req: Request) {
  if (!(await allow(req, "lead", 5, 3600))) return NextResponse.json({ error: "too_many" }, { status: 429 });
  if (Number(req.headers.get("content-length") ?? 0) > 5000) return NextResponse.json({ error: "too_big" }, { status: 413 });
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const c = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
  if (!b || c(b.website, 10)) return NextResponse.json({ ok: true }); // honeypot
  const venue = c(b.venue, 100);
  const phone = c(b.phone, 40);
  if (!venue || phone.replace(/\D/g, "").length < 6) return NextResponse.json({ error: "bad_request" }, { status: 400 });
  const lead = { venue, phone, note: c(b.note, 500), at: new Date().toISOString() };
  if (kvEnabled()) {
    const id = `${Date.now()}`;
    await kvSetJson(`menulead:${id}`, lead);
    await zadd("menuleads", Date.now(), id);
  }
  console.log("menu-lead", JSON.stringify(lead));
  return NextResponse.json({ ok: true });
}
