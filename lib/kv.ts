// Minimal Upstash Redis REST client (no SDK, to keep package-lock clean).
// Env (added automatically by the Upstash integration in Vercel Marketplace):
//   KV_REST_API_URL, KV_REST_API_TOKEN  (or UPSTASH_REDIS_REST_URL / _TOKEN)

const url = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const kvEnabled = () => Boolean(url() && token());

export async function kv<T = unknown>(...command: (string | number)[]): Promise<T | null> {
  if (!kvEnabled()) return null;
  const res = await fetch(url()!, {
    method: "POST",
    headers: { Authorization: `Bearer ${token()}`, "Content-Type": "application/json" },
    body: JSON.stringify(command.map(String)),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`KV ${command[0]} failed: ${res.status} ${await res.text()}`);
  const data = (await res.json()) as { result?: T; error?: string };
  if (data.error) throw new Error(`KV ${command[0]}: ${data.error}`);
  return (data.result ?? null) as T | null;
}

export async function kvGetJson<T>(key: string): Promise<T | null> {
  const raw = await kv<string>("GET", key);
  return raw ? (JSON.parse(raw) as T) : null;
}

export async function kvSetJson(key: string, value: unknown): Promise<void> {
  await kv("SET", key, JSON.stringify(value));
}

export async function zadd(key: string, score: number, member: string) {
  await kv("ZADD", key, score, member);
}

/** Members with score in [min, max], newest first. */
export async function zrangeByScore(key: string, min: number | string, max: number | string): Promise<string[]> {
  return (await kv<string[]>("ZRANGE", key, max, min, "BYSCORE", "REV")) ?? [];
}

/** Latest `count` members, newest first. */
export async function zlatest(key: string, count: number): Promise<string[]> {
  return (await kv<string[]>("ZRANGE", key, 0, count - 1, "REV")) ?? [];
}

// Aliases shared with lib/clients.ts (client portal).
export const kvGet = (key: string) => kv<string>("GET", key);
export const kvSet = (key: string, value: string, ttlSeconds?: number) =>
  ttlSeconds ? kv("SET", key, value, "EX", ttlSeconds) : kv("SET", key, value);
export const kvJson = kvGetJson;
export const kvDel = (key: string) => kv("DEL", key);
export async function zrange(key: string, start: number, stop: number, rev = false): Promise<string[]> {
  return (await kv<string[]>("ZRANGE", key, start, stop, ...(rev ? ["REV"] : []))) ?? [];
}
