// KADEX Menu: генератор онлайн-меню з тексту або фото. Ключ у Redis: menu:{slug} -> JSON Menu.
import { randomBytes, timingSafeEqual } from "crypto";
import { kv, kvEnabled, kvGetJson } from "./kv";

export type MenuItem = { name: string; desc?: string; price?: number };
export type MenuCategory = { title: string; items: MenuItem[] };
export type Menu = {
  slug: string;
  name: string;
  address?: string;
  hours?: string;
  whatsapp?: string; // тільки цифри, з кодом країни, напр. 393331234567
  categories: MenuCategory[];
  createdAt: string;
  lang?: string; // мова закладу (замовлення у WhatsApp приходить нею), за замовчуванням "it"
  /** Готові переклади: код мови -> розділи (за індексом, як у categories). Назви страв не перекладаємо. Немає перекладу: показуємо оригінал. */
  tr?: Record<string, { categories: { title?: string; items: { desc?: string }[] }[] }>;
  demo?: boolean; // самообслуговуване: водяний знак, без реальних замовлень, живе 7 днів
};

const mem = (globalThis as unknown as { __menus?: Map<string, Menu> });
const store = () => (mem.__menus ??= new Map());

/** Вигадане демо для сторінки /menu/info (/m/demo). Без справжніх закладів. */
export const DEMO_MENU: Menu = {
  slug: "demo",
  name: "Pizzeria Esempio",
  address: "Via Roma 1, Roma (RM)",
  hours: "Mar–Dom 18:00–23:00",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "") || undefined,
  createdAt: "2026-11-30T00:00:00.000Z",
  tr: {
    en: { categories: [{ title: "Pizzas", items: [{ desc: "Tomato, mozzarella, basil" }, { desc: "Tomato, mozzarella, spicy salami" }, { desc: "Mozzarella, gorgonzola, fontina, parmesan" }] }, { title: "Drinks", items: [{}, {}] }] },
    uk: { categories: [{ title: "Піци", items: [{ desc: "Томат, моцарела, базилік" }, { desc: "Томат, моцарела, гостра салямі" }, { desc: "Моцарела, горгонзола, фонтіна, пармезан" }] }, { title: "Напої", items: [{}, {}] }] },
    pl: { categories: [{ title: "Pizze", items: [{ desc: "Pomidor, mozzarella, bazylia" }, { desc: "Pomidor, mozzarella, ostre salami" }, { desc: "Mozzarella, gorgonzola, fontina, parmezan" }] }, { title: "Napoje", items: [{}, {}] }] },
    de: { categories: [{ title: "Pizzen", items: [{ desc: "Tomate, Mozzarella, Basilikum" }, { desc: "Tomate, Mozzarella, scharfe Salami" }, { desc: "Mozzarella, Gorgonzola, Fontina, Parmesan" }] }, { title: "Getränke", items: [{}, {}] }] },
    fr: { categories: [{ title: "Pizzas", items: [{ desc: "Tomate, mozzarella, basilic" }, { desc: "Tomate, mozzarella, salami piquant" }, { desc: "Mozzarella, gorgonzola, fontina, parmesan" }] }, { title: "Boissons", items: [{}, {}] }] },
    es: { categories: [{ title: "Pizzas", items: [{ desc: "Tomate, mozzarella, albahaca" }, { desc: "Tomate, mozzarella, salami picante" }, { desc: "Mozzarella, gorgonzola, fontina, parmesano" }] }, { title: "Bebidas", items: [{}, {}] }] },
    pt: { categories: [{ title: "Pizzas", items: [{ desc: "Tomate, mozzarella, manjericão" }, { desc: "Tomate, mozzarella, salame picante" }, { desc: "Mozzarella, gorgonzola, fontina, parmesão" }] }, { title: "Bebidas", items: [{}, {}] }] },
    nl: { categories: [{ title: "Pizza's", items: [{ desc: "Tomaat, mozzarella, basilicum" }, { desc: "Tomaat, mozzarella, pittige salami" }, { desc: "Mozzarella, gorgonzola, fontina, parmezaan" }] }, { title: "Dranken", items: [{}, {}] }] },
    zh: { categories: [{ title: "披萨", items: [{ desc: "番茄、马苏里拉、罗勒" }, { desc: "番茄、马苏里拉、辣香肠" }, { desc: "马苏里拉、戈贡佐拉、芳提娜、帕玛森" }] }, { title: "饮品", items: [{}, {}] }] },
    ar: { categories: [{ title: "البيتزا", items: [{ desc: "طماطم، موزاريلا، ريحان" }, { desc: "طماطم، موزاريلا، سلامي حار" }, { desc: "موزاريلا، غورغونزولا، فونتينا، بارميزان" }] }, { title: "المشروبات", items: [{}, {}] }] },
    ja: { categories: [{ title: "ピッツァ", items: [{ desc: "トマト、モッツァレラ、バジル" }, { desc: "トマト、モッツァレラ、スパイシーサラミ" }, { desc: "モッツァレラ、ゴルゴンゾーラ、フォンティーナ、パルミジャーノ" }] }, { title: "ドリンク", items: [{}, {}] }] },
  },
  categories: [
    { title: "Pizze", items: [
      { name: "Margherita", desc: "Pomodoro, mozzarella, basilico", price: 7 },
      { name: "Diavola", desc: "Pomodoro, mozzarella, salame piccante", price: 9 },
      { name: "Quattro Formaggi", desc: "Mozzarella, gorgonzola, fontina, parmigiano", price: 10 },
    ] },
    { title: "Bevande", items: [
      { name: "Acqua 0,5 l", price: 1.5 },
      { name: "Birra media", price: 4.5 },
    ] },
  ],
};

export async function getMenu(slug: string): Promise<Menu | null> {
  if (slug === "demo") return DEMO_MENU;
  if (!/^[a-z0-9-]{3,60}$/.test(slug)) return null;
  return kvEnabled() ? kvGetJson<Menu>(`menu:${slug}`) : (store().get(slug) ?? null);
}

export async function saveMenu(m: Menu): Promise<void> {
  if (kvEnabled()) await kv("SET", `menu:${m.slug}`, JSON.stringify(m), ...(m.demo ? ["EX", 7 * 86400] : []));
  else store().set(m.slug, m);
}

/** Ліміт запитів на IP за добу (Redis; без Redis — у памʼяті процесу). */
export async function rateLimit(bucket: string, ip: string, max: number): Promise<boolean> {
  const day = new Date().toISOString().slice(0, 10);
  const key = `rl:${bucket}:${day}:${ip}`;
  if (kvEnabled()) {
    const n = Number(await kv<number>("INCR", key));
    if (n === 1) await kv("EXPIRE", key, 90000);
    return n <= max;
  }
  const g = globalThis as unknown as { __rl?: Map<string, number> };
  const m = (g.__rl ??= new Map());
  m.set(key, (m.get(key) ?? 0) + 1);
  return m.get(key)! <= max;
}

export function makeSlug(name: string): string {
  const base = name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "menu";
  return `${base}-${randomBytes(2).toString("hex")}`;
}

const PRICE_RE = /^(.*?)[\s.…·_:-]*(?:€\s*)?(\d{1,4}(?:[.,]\d{1,2})?)\s*(?:€|eur|euro)?\s*$/i;

function toPrice(s: string): number {
  return Math.round(parseFloat(s.replace(",", ".")) * 100) / 100;
}

/** Розбір меню з тексту: рядок з ціною в кінці — позиція; рядок без ціни — категорія або опис попередньої позиції. */
export function parseMenuText(text: string): MenuCategory[] {
  const lines = text.split(/\r?\n/).map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
  const cats: MenuCategory[] = [];
  const cur = () => cats[cats.length - 1] ?? (cats.push({ title: "Menu", items: [] }), cats[cats.length - 1]);
  const hasPrice = (l: string) => PRICE_RE.test(l) && /[a-zà-ÿ]/i.test(l.replace(PRICE_RE, "$1"));
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    const m = l.match(PRICE_RE);
    if (m && hasPrice(l)) {
      let name = m[1].replace(/[\s:–-]+$/, "").trim();
      let desc: string | undefined;
      const sep = name.match(/^(.{2,40}?)\s+[–-]\s+(.+)$/);
      if (sep) {
        name = sep[1];
        desc = sep[2];
      }
      cur().items.push({ name, desc, price: toPrice(m[2]) });
      continue;
    }
    const upper = l === l.toUpperCase() && /[A-ZÀ-Ý]/.test(l);
    const last = cats[cats.length - 1]?.items.at(-1);
    // «Nome piatto» + riga successiva «ingredienti, ingredienti 10»: nome e descrizione su due righe
    const nm = i + 1 < lines.length && !upper && !l.endsWith(":") ? lines[i + 1].match(PRICE_RE) : null;
    if (nm && hasPrice(lines[i + 1]) && (/^[a-zà-ÿ]/.test(nm[1]) || nm[1].includes(",")) && l.length <= 60 && !/\d/.test(l) && !l.includes(",")) {
      cur().items.push({ name: l, desc: nm[1].replace(/[\s:–-]+$/, "").trim(), price: toPrice(nm[2]) });
      i++;
      continue;
    }
    // Riga di ingredienti (con virgola) dopo un piatto: descrizione, non sezione
    if (!upper && last && l.includes(",") && !l.endsWith(":")) {
      last.desc = last.desc ? `${last.desc} ${l}` : l;
      continue;
    }
    const nextHasPrice = i + 1 < lines.length && hasPrice(lines[i + 1]);
    if (upper || l.endsWith(":") || (nextHasPrice && l.length <= 40) || !last) {
      cats.push({ title: l.replace(/:$/, "").trim(), items: [] });
    } else {
      last.desc = last.desc ? `${last.desc} ${l}` : l;
    }
  }
  return cats.filter((c) => c.items.length);
}

/** Розбір фото меню через Claude (потрібен ANTHROPIC_API_KEY у Vercel). */
export async function parseMenuImage(base64: string, mediaType: string): Promise<MenuCategory[]> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error("no_ai_key");
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({
      model: process.env.MENU_AI_MODEL || "claude-sonnet-5-5",
      max_tokens: 4000,
      messages: [
        {
          role: "user",
          content: [
            { type: "image", source: { type: "base64", media_type: mediaType, data: base64 } },
            {
              type: "text",
              text: 'Extract the restaurant menu from this photo. Keep the original language and spelling. Reply ONLY with JSON: {"categories":[{"title":string,"items":[{"name":string,"desc":string|null,"price":number|null}]}]}. Prices in euro as numbers. Do not invent items.',
            },
          ],
        },
      ],
    }),
  });
  if (!res.ok) throw new Error(`ai_failed_${res.status}`);
  const data = (await res.json()) as { content?: { type: string; text?: string }[] };
  const txt = data.content?.find((c) => c.type === "text")?.text ?? "";
  const json = JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1)) as { categories: MenuCategory[] };
  return sanitize(json.categories);
}

export function sanitize(cats: unknown): MenuCategory[] {
  if (!Array.isArray(cats)) return [];
  return cats
    .slice(0, 40)
    .map((c) => ({
      title: String(c?.title ?? "").slice(0, 80),
      items: (Array.isArray(c?.items) ? c.items : []).slice(0, 150).map((i: Record<string, unknown>) => ({
        name: String(i?.name ?? "").slice(0, 100),
        desc: i?.desc ? String(i.desc).slice(0, 300) : undefined,
        price: typeof i?.price === "number" && isFinite(i.price) ? i.price : undefined,
      })).filter((i: MenuItem) => i.name),
    }))
    .filter((c) => c.title && c.items.length);
}

export const adminOk = (key: unknown) => {
  const real = process.env.MENU_ADMIN_KEY;
  if (!real || typeof key !== "string") return false;
  const a = Buffer.from(key);
  const b = Buffer.from(real);
  return a.length === b.length && timingSafeEqual(a, b);
};
