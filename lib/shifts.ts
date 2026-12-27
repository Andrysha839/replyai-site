// KADEX Shifts: тижневий графік змін для закладу. Мінімум даних: імена працівників і зміни.
// Доступ лише за неочевидними посиланнями (токени): власник /s/o/{токен}, працівник /s/w/{токен}.
// Ключі Redis: shifts:{ownerToken} (весь заклад), shiftsw:{workerToken} -> "ownerToken:empId".
import { randomBytes } from "crypto";
import { kv, kvEnabled, kvGetJson } from "./kv";
import { mondayOf } from "./shiftsI18n";

export type Employee = { id: string; name: string; token: string };
/** weeks["2026-12-28"][empId] = 7 рядків (пн..нд), порожній рядок = нічого не вказано, напр. "9-17", "OFF" */
export type ShiftVenue = {
  owner: string; // токен власника
  name: string;
  lang?: string;
  employees: Employee[];
  weeks: Record<string, Record<string, string[]>>;
  createdAt: string;
  demo?: boolean;
};

export const MAX_EMPLOYEES = 30;
const KEEP_WEEKS = 8;
export const newToken = () => randomBytes(16).toString("base64url");
const TOKEN_RE = /^[A-Za-z0-9_-]{16,40}$/;
export const validToken = (t: string) => TOKEN_RE.test(t);

const mem = globalThis as unknown as { __shifts?: Map<string, string> };
const store = () => (mem.__shifts ??= new Map());
async function rawGet(key: string): Promise<string | null> {
  if (kvEnabled()) return kv<string>("GET", key);
  return store().get(key) ?? null;
}
async function rawSet(key: string, val: string) {
  if (kvEnabled()) await kv("SET", key, val);
  else store().set(key, val);
}
async function rawDel(key: string) {
  if (kvEnabled()) await kv("DEL", key);
  else store().delete(key);
}

export async function getShiftVenue(ownerToken: string): Promise<ShiftVenue | null> {
  if (!validToken(ownerToken)) return null;
  if (kvEnabled()) return kvGetJson<ShiftVenue>(`shifts:${ownerToken}`);
  const raw = await rawGet(`shifts:${ownerToken}`);
  return raw ? (JSON.parse(raw) as ShiftVenue) : null;
}
export async function saveShiftVenue(v: ShiftVenue): Promise<void> {
  if (await rawGet(`shiftsdel:${v.owner}`)) return; // заклад видалено: не відновлюємо повільним автозбереженням
  await rawSet(`shifts:${v.owner}`, JSON.stringify(v));
  for (const e of v.employees) await rawSet(`shiftsw:${e.token}`, `${v.owner}:${e.id}`);
}
export async function deleteShiftVenue(v: ShiftVenue): Promise<void> {
  for (const e of v.employees) await rawDel(`shiftsw:${e.token}`);
  await rawSet(`shiftsdel:${v.owner}`, "1");
  await rawDel(`shifts:${v.owner}`);
}

/** Для працівника: лише його імʼя, назва закладу і його зміни. */
export type WorkerView = { venue: string; lang?: string; name: string; weeks: Record<string, string[]> };
export async function getWorkerView(workerToken: string): Promise<WorkerView | null> {
  if (!validToken(workerToken)) return null;
  const link = await rawGet(`shiftsw:${workerToken}`);
  if (!link) return null;
  const [owner, empId] = link.split(":");
  const v = await getShiftVenue(owner);
  const e = v?.employees.find((x) => x.id === empId && x.token === workerToken);
  if (!v || !e) return null;
  const weeks: Record<string, string[]> = {};
  for (const [wk, byEmp] of Object.entries(v.weeks)) if (byEmp[e.id]?.some(Boolean)) weeks[wk] = byEmp[e.id];
  return { venue: v.name, lang: v.lang, name: e.name, weeks };
}

export function createShiftVenue(name: string, lang?: string): ShiftVenue {
  return { owner: newToken(), name: name.slice(0, 80), lang, employees: [], weeks: {}, createdAt: new Date().toISOString() };
}

const isMonday = (s: string) => /^\d{4}-\d\d-\d\d$/.test(s) && new Date(`${s}T00:00:00Z`).getUTCDay() === 1;

/** Приймає зміни від власника: перевіряє, обрізає, прибирає старі тижні й чужих працівників. */
export async function applyOwnerUpdate(v: ShiftVenue, body: unknown): Promise<{ ok: true } | { ok: false; error: string }> {
  const b = body as { name?: unknown; employees?: unknown; weeks?: unknown };
  if (typeof b?.name === "string" && b.name.trim()) v.name = b.name.trim().slice(0, 80);
  if (!Array.isArray(b?.employees) || typeof b?.weeks !== "object" || !b.weeks) return { ok: false, error: "bad body" };
  if (b.employees.length > MAX_EMPLOYEES) return { ok: false, error: "too many employees" };
  const old = new Map(v.employees.map((e) => [e.id, e]));
  const next: Employee[] = [];
  const idMap = new Map<string, string>(); // id від клієнта -> справжній id
  for (const raw of b.employees as { id?: unknown; name?: unknown }[]) {
    const name = typeof raw?.name === "string" ? raw.name.trim().slice(0, 40) : "";
    if (!name) continue;
    const cid = typeof raw.id === "string" ? raw.id : "";
    const keep = old.get(cid);
    const free = /^[a-z0-9]{4,16}$/.test(cid) && !old.has(cid) && !idMap.has(cid);
    const e = keep ? { ...keep, name } : { id: free ? cid : randomBytes(4).toString("hex"), name, token: newToken() };
    next.push(e);
    idMap.set(cid, e.id);
  }
  const weeks: ShiftVenue["weeks"] = {};
  const cutoff = new Date(`${mondayOf(new Date())}T00:00:00Z`);
  cutoff.setUTCDate(cutoff.getUTCDate() - 7 * KEEP_WEEKS);
  for (const [wk, byEmp] of Object.entries(b.weeks as Record<string, Record<string, unknown>>)) {
    if (!isMonday(wk) || new Date(`${wk}T00:00:00Z`) < cutoff) continue;
    for (const [cid, days] of Object.entries(byEmp ?? {})) {
      const id = idMap.get(cid);
      if (!id || !Array.isArray(days)) continue;
      const row = Array.from({ length: 7 }, (_, i) => (typeof days[i] === "string" ? (days[i] as string).trim().slice(0, 20) : ""));
      if (row.some(Boolean)) (weeks[wk] ??= {})[id] = row;
    }
  }
  const gone = v.employees.filter((e) => !next.some((n) => n.id === e.id));
  for (const e of gone) await rawDel(`shiftsw:${e.token}`); // видалений працівник одразу втрачає доступ
  v.employees = next;
  v.weeks = weeks;
  return { ok: true };
}

/** Відповідь власнику: id працівників вже справжні; старі токени віддаємо лише власнику. */
export function ownerView(v: ShiftVenue) {
  return { name: v.name, demo: !!v.demo, employees: v.employees, weeks: v.weeks };
}
