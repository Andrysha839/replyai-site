import { NextResponse } from "next/server";
import { allow } from "@/lib/ratelimit";
import { adminOk, parseMenuImage, parseMenuText } from "@/lib/menu";

const TYPES = ["image/jpeg", "image/png", "image/webp"];

export async function POST(req: Request) {
  if (!(await allow(req, "gen", 20, 600))) return NextResponse.json({ error: "too_many" }, { status: 429 });
  const form = await req.formData().catch(() => null);
  if (!form || !adminOk(form.get("key"))) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const file = form.get("file");
  try {
    if (file instanceof File && file.size > 0) {
      if (!TYPES.includes(file.type)) return NextResponse.json({ error: "bad_type" }, { status: 415 });
      if (file.size > 4 * 1024 * 1024) return NextResponse.json({ error: "too_big" }, { status: 413 });
      const b64 = Buffer.from(await file.arrayBuffer()).toString("base64");
      return NextResponse.json({ categories: await parseMenuImage(b64, file.type) });
    }
    const text = String(form.get("text") ?? "").slice(0, 20000);
    return NextResponse.json({ categories: parseMenuText(text) });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "error";
    return NextResponse.json({ error: msg }, { status: msg === "no_ai_key" ? 501 : 502 });
  }
}
