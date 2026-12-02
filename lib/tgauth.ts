// Telegram Mini App: verifies initData signed by Telegram (HMAC with the bot token).
// Docs: core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
import { createHmac, timingSafeEqual } from "node:crypto";

export type TgUser = { id: number; first_name?: string; last_name?: string; username?: string; language_code?: string };

export function verifyInitData(initData: unknown, maxAgeSec = 24 * 3600): TgUser | null {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token || typeof initData !== "string" || initData.length < 20 || initData.length > 4096) return null;
  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  if (!hash || !/^[0-9a-f]{64}$/.test(hash)) return null;
  params.delete("hash");
  const check = [...params.entries()]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([k, v]) => `${k}=${v}`)
    .join("\n");
  const secret = createHmac("sha256", "WebAppData").update(token).digest();
  const expected = createHmac("sha256", secret).update(check).digest();
  const given = Buffer.from(hash, "hex");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  const age = Date.now() / 1000 - Number(params.get("auth_date"));
  if (!Number.isFinite(age) || age > maxAgeSec || age < -60) return null;
  try {
    const user = JSON.parse(params.get("user") ?? "") as TgUser;
    return typeof user.id === "number" ? user : null;
  } catch {
    return null;
  }
}

export const tgDisplayName = (u: TgUser) =>
  [u.first_name, u.last_name].filter(Boolean).join(" ") || u.username || "Telegram";
