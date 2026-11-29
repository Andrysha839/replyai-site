import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { addEvent, ClientFile, FileKind, saveClient } from "@/lib/clients";
import { ALLOWED_TYPES, MAX_FILE_BYTES, storeFile } from "@/lib/files";
import { clientFromParams, notifyClientAction } from "@/lib/portal";
import { sendDocument } from "@/lib/telegram";

const KINDS: FileKind[] = ["menu", "logo", "photo"];
const KIND_UA: Record<FileKind, string> = { menu: "меню", logo: "лого", photo: "фото закладу" };
const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/heic": "heic",
  "image/heif": "heif",
  "application/pdf": "pdf",
};
const MAX_FILES = 60;

export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  const r = await clientFromParams(params);
  if ("error" in r) return r.error;
  const c = r.client;

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  const kind = String(form?.get("kind") || "menu") as FileKind;
  if (!(file instanceof File) || !KINDS.includes(kind)) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const type = file.type || "application/octet-stream";
  if (!ALLOWED_TYPES.includes(type)) return NextResponse.json({ error: "bad_type" }, { status: 415 });
  if (file.size > MAX_FILE_BYTES) return NextResponse.json({ error: "too_big" }, { status: 413 });
  if (c.files.length >= MAX_FILES) return NextResponse.json({ error: "too_many" }, { status: 429 });

  const id = randomBytes(6).toString("hex");
  const pathname = `clients/${c.id}/${kind}-${id}.${EXT[type]}`;
  await storeFile(pathname, file, type);

  const entry: ClientFile = {
    id,
    kind,
    pathname,
    name: (file.name || `${kind}.${EXT[type]}`).slice(0, 120),
    contentType: type,
    size: file.size,
    uploadedAt: new Date().toISOString(),
  };
  if (kind === "logo") c.files = c.files.filter((f) => f.kind !== "logo");
  c.files.push(entry);
  if (kind === "menu" && c.status === "new") c.status = "in_progress";
  addEvent(c, "upload", { kind });
  await saveClient(c);

  const count = c.files.filter((f) => f.kind === kind).length;
  await sendDocument(file, entry.name, `📷 ${c.venue.name || c.name}: ${KIND_UA[kind]} (${count})`);
  if (kind === "menu" && count === 1) {
    await notifyClientAction(c, "📥", "Надіслав перше фото меню. Можна починати.");
  }
  return NextResponse.json({ ok: true, file: { ...entry, pathname: undefined } });
}
