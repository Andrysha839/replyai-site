// KADEX Group Menu: готові меню для груп (дні народження, весілля, корпоративи). Ключ у Redis: group:{slug}.
import { randomBytes } from "crypto";
import { kv, kvEnabled, kvGetJson } from "./kv";

export type GroupMenu = {
  id: string;
  title: string; // напр. Economico, Classico, Premium, Vegetariano
  perPerson: number; // € з дорослого
  child?: number; // € з дитини
  courses: string[]; // страви, мовою закладу
};
export type GroupVenue = {
  slug: string;
  name: string;
  whatsapp?: string; // тільки цифри, з кодом країни
  drinks?: { label: string; perPerson: number };
  menus: GroupMenu[];
  minGuests?: number;
  demo?: boolean;
  lang?: string; // мова закладу (за замовчуванням it)
  createdAt?: string;
  // Готові переклади назв меню, страв і напоїв за мовою гостя
  tr?: Record<string, { menus: { title?: string; courses: string[] }[]; drinks?: string }>;
};

/** Вигаданий заклад TEST для перевірки і показу. Справжніх закладів тут немає. */
export const DEMO_GROUP: GroupVenue = {
  slug: "demo",
  name: "Pizzeria TEST",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "") || undefined,
  minGuests: 10,
  drinks: { label: "Bevande incluse (acqua, vino, caffè)", perPerson: 8 },
  demo: true,
  menus: [
    { id: "eco", title: "Economico", perPerson: 18, child: 10, courses: ["Antipasto misto della casa", "Pizza a scelta (Margherita o Diavola)", "Dolce"] },
    { id: "cla", title: "Classico", perPerson: 25, child: 14, courses: ["Antipasto misto della casa", "Primo del giorno", "Pizza a scelta", "Dolce e caffè"] },
    { id: "pre", title: "Premium", perPerson: 38, child: 18, courses: ["Antipasto di mare e di terra", "Due primi a scelta", "Secondo con contorno", "Torta e spumante", "Caffè"] },
    { id: "veg", title: "Vegetariano", perPerson: 22, child: 12, courses: ["Antipasto di verdure", "Pizza o primo vegetariano", "Dolce"] },
  ],
};

const mem = globalThis as unknown as { __groups?: Map<string, GroupVenue> };
const store = () => (mem.__groups ??= new Map());
export async function getGroup(slug: string): Promise<GroupVenue | null> {
  if (slug === "demo") return DEMO_GROUP;
  if (!/^[a-z0-9-]{3,60}$/.test(slug)) return null;
  return kvEnabled() ? kvGetJson<GroupVenue>(`group:${slug}`) : store().get(slug) ?? null;
}
export async function saveGroup(g: GroupVenue): Promise<void> {
  if (kvEnabled()) await kv("SET", `group:${g.slug}`, JSON.stringify(g));
  else store().set(g.slug, g);
}
export async function deleteGroup(slug: string): Promise<void> {
  if (kvEnabled()) await kv("DEL", `group:${slug}`);
  else store().delete(slug);
}
export function makeGroupSlug(name: string): string {
  const base = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "gruppi";
  return `${base}-${randomBytes(2).toString("hex")}`;
}

const num = (s: string) => Math.round(parseFloat(s.replace(",", ".")) * 100) / 100;

/** Розбір тексту команди /group: перший рядок «Назва | WhatsApp | мін. гостей | напої (опис ціна)», далі меню «Назва ціна[/дитяча]» і страви з «-». */
export function parseGroupText(text: string): { venue?: Omit<GroupVenue, "slug">; error?: string } {
  const [first, ...rest] = text.replace(/^\/group(@\w+)?/i, "").trim().split(/\r?\n/);
  const [name = "", wa = "", min = "", dr = ""] = first.split("|").map((x) => x.trim());
  if (!name) return { error: "Не вказано назву закладу." };
  const menus: GroupMenu[] = [];
  for (const raw of rest) {
    const l = raw.trim();
    if (!l) continue;
    if (/^[-•*]/.test(l)) {
      const last = menus.at(-1);
      if (!last) return { error: `Страва без меню: «${l.slice(0, 40)}»` };
      last.courses.push(l.replace(/^[-•*]\s*/, "").slice(0, 120));
      continue;
    }
    const m = l.match(/^(.+?)\s+(\d{1,4}(?:[.,]\d{1,2})?)\s*(?:\/\s*(\d{1,4}(?:[.,]\d{1,2})?))?\s*(?:€|eur)?$/i);
    if (!m) return { error: `Не зрозумів рядок: «${l.slice(0, 50)}». Меню: «Classico 25 / 14» (дорослий / дитячий), страви з «-».` };
    menus.push({ id: `m${menus.length + 1}`, title: m[1].slice(0, 40), perPerson: num(m[2]), child: m[3] ? num(m[3]) : undefined, courses: [] });
  }
  if (!menus.length) return { error: "Немає жодного групового меню." };
  const empty = menus.find((x) => !x.courses.length);
  if (empty) return { error: `У меню «${empty.title}» немає страв.` };
  if (menus.length > 8) return { error: "Забагато меню (максимум 8)." };
  const dm = dr.match(/^(.*?)\s*(\d{1,3}(?:[.,]\d{1,2})?)\s*(?:€|eur)?$/i);
  const digits = wa.replace(/\D/g, "").slice(0, 15);
  const minGuests = parseInt(min, 10);
  return {
    venue: {
      name: name.slice(0, 80),
      whatsapp: digits.length >= 8 ? digits : undefined,
      minGuests: minGuests > 0 ? minGuests : undefined,
      drinks: dm ? { label: dm[1].trim().slice(0, 80) || "Bevande", perPerson: num(dm[2]) } : undefined,
      menus,
      createdAt: new Date().toISOString(),
    },
  };
}

/** Ціна: дорослі і діти по ціні меню, напої з дорослого (і з дитини, якщо drinksKids). */
export function groupTotal(m: GroupMenu, adults: number, kids: number, drinks?: { perPerson: number }) {
  const food = adults * m.perPerson + kids * (m.child ?? m.perPerson);
  const dr = drinks ? adults * drinks.perPerson : 0;
  return { food, drinks: dr, total: food + dr };
}
