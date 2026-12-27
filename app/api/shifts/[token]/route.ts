import { NextResponse } from "next/server";
import { allow } from "@/lib/ratelimit";
import { applyOwnerUpdate, deleteShiftVenue, getShiftVenue, ownerView, saveShiftVenue } from "@/lib/shifts";

export const dynamic = "force-dynamic";
const H = { "Cache-Control": "no-store" };

type Ctx = { params: Promise<{ token: string }> };

export async function GET(req: Request, { params }: Ctx) {
  if (!(await allow(req, "shifts-get", 120, 600))) return NextResponse.json({ error: "rate" }, { status: 429 });
  const v = await getShiftVenue((await params).token);
  if (!v) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json(ownerView(v), { headers: H });
}

export async function PUT(req: Request, { params }: Ctx) {
  if (!(await allow(req, "shifts-put", 120, 600))) return NextResponse.json({ error: "rate" }, { status: 429 });
  const v = await getShiftVenue((await params).token);
  if (!v) return NextResponse.json({ error: "not found" }, { status: 404 });
  const text = await req.text();
  if (text.length > 100_000) return NextResponse.json({ error: "too large" }, { status: 413 });
  let body: unknown;
  try { body = JSON.parse(text); } catch { return NextResponse.json({ error: "bad json" }, { status: 400 }); }
  const r = await applyOwnerUpdate(v, body);
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: 400 });
  await saveShiftVenue(v);
  return NextResponse.json(ownerView(v), { headers: H });
}

/** Видалити весь заклад: імена, графіки, усі посилання працівників. */
export async function DELETE(req: Request, { params }: Ctx) {
  if (!(await allow(req, "shifts-del", 20, 600))) return NextResponse.json({ error: "rate" }, { status: 429 });
  const v = await getShiftVenue((await params).token);
  if (!v) return NextResponse.json({ error: "not found" }, { status: 404 });
  await deleteShiftVenue(v);
  return NextResponse.json({ ok: true }, { headers: H });
}
