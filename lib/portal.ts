// Спільне для API клієнтського пульта.
import { NextResponse } from "next/server";
import { Client, clientUrl, getClientByToken, STATUS_UA } from "./clients";
import { Button, esc, notifyAdmin } from "./telegram";

export async function clientFromParams(
  params: Promise<{ token: string }>,
): Promise<{ client: Client } | { error: NextResponse }> {
  const { token } = await params;
  const client = await getClientByToken(token);
  if (!client) return { error: NextResponse.json({ error: "not_found" }, { status: 404 }) };
  return { client };
}

/** Повідомлення Андрію про дію клієнта, з кнопкою на пульт клієнта. */
export async function notifyClientAction(c: Client, emoji: string, text: string, extra: Button[][] = []) {
  const head = `${emoji} <b>${esc(c.venue.name || c.name)}</b>${c.city ? ` (${esc(c.city)})` : ""}`;
  const status = `Статус: ${STATUS_UA[c.status]}`;
  await notifyAdmin(`${head}\n${text}\n<i>${status}</i>`, [
    ...extra,
    [{ text: "Відкрити пульт клієнта", url: clientUrl(c) }],
  ]);
}

export function clean(v: unknown, max = 500): string | undefined {
  if (typeof v !== "string") return undefined;
  const s = v.trim().slice(0, max);
  return s || undefined;
}
