// Простий ліміт запитів: Redis (якщо підключений), інакше памʼять процесу (best-effort).
import { kv, kvEnabled } from "./kv";

const mem = (globalThis as unknown as { __rl?: Map<string, { n: number; t: number }> });
const store = () => (mem.__rl ??= new Map());

export function clientIp(req: Request): string {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

/** true = дозволено, false = забагато запитів */
export async function allow(req: Request, name: string, max: number, windowSec: number): Promise<boolean> {
  const id = `rl:${name}:${clientIp(req)}`;
  try {
    if (kvEnabled()) {
      const n = Number(await kv<number>("INCR", id));
      if (n === 1) await kv("EXPIRE", id, windowSec);
      return n <= max;
    }
  } catch {
    /* якщо Redis недоступний, падаємо на памʼять */
  }
  const now = Date.now();
  const m = store();
  const cur = m.get(id);
  if (!cur || now - cur.t > windowSec * 1000) {
    m.set(id, { n: 1, t: now });
    return true;
  }
  cur.n += 1;
  return cur.n <= max;
}
