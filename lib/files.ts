// Файли клієнтів (фото меню, лого, фото закладу) у приватному Vercel Blob.
// Без BLOB_READ_WRITE_TOKEN (локально) файли лежать у /tmp/kadex-files.
import { promises as fs } from "fs";
import path from "path";
import { get, put } from "@vercel/blob";

const blobConfigured = Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
const LOCAL_DIR = "/tmp/kadex-files";

export const MAX_FILE_BYTES = 4 * 1024 * 1024; // ліміт тіла запиту функцій Vercel ~4.5 МБ
export const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "application/pdf"];

export async function storeFile(pathname: string, data: Blob, contentType: string): Promise<void> {
  if (blobConfigured) {
    await put(pathname, data, { access: "private", contentType, addRandomSuffix: false, allowOverwrite: true });
    return;
  }
  const full = path.join(LOCAL_DIR, pathname);
  await fs.mkdir(path.dirname(full), { recursive: true });
  await fs.writeFile(full, Buffer.from(await data.arrayBuffer()));
}

export async function readFile(pathname: string): Promise<ReadableStream | Buffer | null> {
  if (blobConfigured) {
    const res = await get(pathname, { access: "private" });
    return res && "stream" in res && res.stream ? (res.stream as ReadableStream) : null;
  }
  try {
    return await fs.readFile(path.join(LOCAL_DIR, pathname));
  } catch {
    return null;
  }
}

/** Читає файл повністю в памʼять (для розпізнавання меню). */
export async function readFileBuffer(pathname: string): Promise<Buffer | null> {
  const f = await readFile(pathname);
  if (!f) return null;
  if (Buffer.isBuffer(f)) return f;
  return Buffer.from(await new Response(f as ReadableStream).arrayBuffer());
}
