// KADEX Shifts: команди Telegram-бота для адміна (/shifts, /delshifts).
import { esc } from "./telegram";
import { kvEnabled } from "./kv";
import { createShiftVenue, deleteShiftVenue, getShiftVenue, saveShiftVenue } from "./shifts";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.kadex.vip").replace(/\/$/, "");

export const SHIFTS_USAGE = "Формат: <code>/shifts Pizzeria Rossi</code>. Бот створить закладу особисте посилання власника (його не публікувати). Працівників і графік власник додає сам з телефона.";

export async function publishShifts(text: string): Promise<string> {
  const name = text.replace(/^\/shifts(@\w+)?/i, "").trim();
  if (!name) return SHIFTS_USAGE;
  const v = createShiftVenue(name);
  await saveShiftVenue(v);
  return [
    `✅ KADEX Shifts для «${esc(v.name)}» створено.`,
    `Посилання власника (приватне, лише йому): ${SITE}/s/o/${v.owner}`,
    `Видалення: /delshifts ${v.owner} (лише TEST-заклади) або кнопка «видалити всі дані» на сторінці власника.`,
    kvEnabled() ? "" : "⚠️ Немає Redis: збережено лише в памʼяті й зникне.",
  ].filter(Boolean).join("\n");
}

/** /delshifts <токен або посилання>: лише заклади з назвою на TEST. Чужі дані без «так» Андрія не чіпаємо. */
export async function deleteTestShifts(text: string): Promise<string> {
  const tok = (text.trim().split(/\s+/)[1] ?? "").replace(/^.*\/s\/o\//, "").replace(/[/?#].*$/, "");
  const v = await getShiftVenue(tok);
  if (!v) return "Формат: /delshifts токен-або-посилання";
  if (!/^test/i.test(v.name)) return `«${esc(v.name)}» не тестовий (назва має починатися з TEST). Не видаляю.`;
  await deleteShiftVenue(v);
  return `Видалено «${esc(v.name)}».`;
}
