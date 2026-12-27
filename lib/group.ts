// KADEX Group Menu: готові меню для груп (дні народження, весілля, корпоративи). Ключ у Redis: group:{slug}.
import { kvEnabled, kvGetJson } from "./kv";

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
export async function getGroup(slug: string): Promise<GroupVenue | null> {
  if (slug === "demo") return DEMO_GROUP;
  if (!/^[a-z0-9-]{3,60}$/.test(slug)) return null;
  return kvEnabled() ? kvGetJson<GroupVenue>(`group:${slug}`) : (mem.__groups ??= new Map()).get(slug) ?? null;
}

/** Ціна: дорослі і діти по ціні меню, напої з дорослого (і з дитини, якщо drinksKids). */
export function groupTotal(m: GroupMenu, adults: number, kids: number, drinks?: { perPerson: number }) {
  const food = adults * m.perPerson + kids * (m.child ?? m.perPerson);
  const dr = drinks ? adults * drinks.perPerson : 0;
  return { food, drinks: dr, total: food + dr };
}
