import { NextResponse } from "next/server";
import { readFile } from "@/lib/files";
import { getClientByToken } from "@/lib/clients";

export async function GET(_req: Request, { params }: { params: Promise<{ token: string; fileId: string }> }) {
  const { token, fileId } = await params;
  const c = await getClientByToken(token);
  const f = c?.files.find((x) => x.id === fileId);
  if (!f) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const data = await readFile(f.pathname);
  if (!data) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return new Response(data as BodyInit, {
    headers: {
      "Content-Type": f.contentType,
      "Cache-Control": "private, max-age=3600",
      "X-Robots-Tag": "noindex",
    },
  });
}
