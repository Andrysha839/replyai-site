// KADEX Group Menu: команди Telegram-бота для адміна (/group, /grouptr, /delgroup).
import { LANGS } from "./langs";
import { esc } from "./telegram";
import { kvEnabled } from "./kv";
import { deleteGroup, getGroup, makeGroupSlug, parseGroupText, saveGroup } from "./group";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.kadex.vip").replace(/\/$/, "");
const slugOf = (s: string) => s.replace(/^.*\/g\//, "").replace(/[/?#].*$/, "");

export const GROUP_USAGE = "Формат:\n<code>/group Pizzeria Rossi | 393331234567 | 10 | Bevande incluse 8\nEconomico 18 / 10\n- Antipasto misto\n- Pizza a scelta\n- Dolce\nPremium 38 / 18\n- Antipasto\n- Primo\n- Secondo</code>\nПерший рядок: назва | WhatsApp | мін. гостей | напої (опис і ціна з особи). Усе, крім назви, можна пропустити. Меню: «Назва ціна / дитяча», страви з «-».";

export async function publishGroup(text: string): Promise<string> {
  const { venue, error } = parseGroupText(text);
  if (!venue) return `${error}\n\n${GROUP_USAGE}`;
  const g = { ...venue, slug: makeGroupSlug(venue.name) };
  await saveGroup(g);
  return [
    `✅ Групові меню «${esc(g.name)}» опубліковано: ${g.menus.length} меню.`,
    `${SITE}/g/${g.slug}`,
    g.whatsapp ? `Запити йдуть на WhatsApp +${g.whatsapp}` : "⚠️ WhatsApp не вказано: кнопка працюватиме як превʼю. Додай номер у першому рядку.",
    `Переклади страв: /grouptr ${g.slug}`,
    kvEnabled() ? "" : "⚠️ Немає Redis: збережено лише в памʼяті й зникне.",
  ].filter(Boolean).join("\n");
}

/** /grouptr <slug> — шаблон; /grouptr <slug> <lang> + рядки — зберегти переклад. */
export async function translateGroup(text: string): Promise<string> {
  const [head, ...rest] = text.trim().split(/\r?\n/);
  const [, rawSlug = "", lang = ""] = head.split(/\s+/);
  const g = rawSlug ? await getGroup(slugOf(rawSlug)) : null;
  if (!g || g.demo) return "Формат: <code>/grouptr slug</code> покаже шаблон, <code>/grouptr slug en</code> + рядки збереже переклад.";
  if (!lang) {
    const tpl = g.menus.map((m) => `# ${m.title}\n${m.courses.join("\n")}`).join("\n") + (g.drinks ? `\n# drinks\n${g.drinks.label}` : "");
    return `Шаблон для «${esc(g.name)}»: переклади рядки.\n<code>/grouptr ${g.slug} en\n${esc(tpl)}</code>`;
  }
  if (!LANGS.some((l) => l.code === lang)) return `Невідома мова ${esc(lang)}.`;
  const menus: { title?: string; courses: string[] }[] = [];
  let drinks: string | undefined;
  let inDrinks = false;
  for (const raw of rest) {
    const l = raw.trim();
    if (!l) continue;
    if (l.startsWith("#")) {
      const t = l.slice(1).trim();
      inDrinks = t.toLowerCase() === "drinks";
      if (!inDrinks) menus.push({ title: t.slice(0, 40) || undefined, courses: [] });
    } else if (inDrinks) drinks = l.slice(0, 80);
    else menus.at(-1)?.courses.push(l.slice(0, 120));
  }
  const ok = menus.length === g.menus.length && menus.every((m, i) => m.courses.length === g.menus[i].courses.length);
  if (!ok) return `Структура не збігається: у закладі ${g.menus.length} меню (${g.menus.map((m) => m.courses.length).join("+")} страв). Візьми шаблон: /grouptr ${g.slug}`;
  g.tr = { ...(g.tr ?? {}), [lang]: { menus, drinks } };
  await saveGroup(g);
  return `✅ Переклад ${lang} збережено для «${esc(g.name)}»: ${SITE}/g/${g.slug}?lang=${lang}`;
}

/** /delgroup <slug>: лише заклади з назвою на TEST. */
export async function deleteTestGroup(text: string): Promise<string> {
  const g = await getGroup(slugOf(text.trim().split(/\s+/)[1] ?? ""));
  if (!g || g.demo) return "Формат: /delgroup slug";
  if (!/^test/i.test(g.name)) return `«${esc(g.name)}» не тестовий (назва має починатися з TEST). Не видаляю.`;
  await deleteGroup(g.slug);
  return `Видалено «${esc(g.name)}».`;
}
