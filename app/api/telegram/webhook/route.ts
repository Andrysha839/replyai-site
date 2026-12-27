import { adminChatId, answerCallback, esc, sendMessage } from "@/lib/telegram";
import { applyAction, latestLeads, leadKeyboard, PRODUCT_LABEL, renderLead, summaryText, type Action } from "@/lib/leads";
import { kv, kvEnabled, kvGetJson, zlatest } from "@/lib/kv";
import { LANGS } from "@/lib/langs";
import { makeSlug, parseMenuText, saveMenu, type Menu } from "@/lib/menu";
import { GROUP_USAGE, deleteTestGroup, publishGroup, translateGroup } from "@/lib/groupAdmin";
import { SHIFTS_USAGE, deleteTestShifts, publishShifts } from "@/lib/shiftsAdmin";
import { replyToCustomer } from "@/lib/wa-shop";
import { handleCustomerMessage, handleShopCallback, pickLang, sendCatalog, sendStart, type From } from "@/lib/shop";

type Update = {
  message?: { chat: { id: number; type?: string }; from?: From; text?: string; contact?: { phone_number: string }; reply_to_message?: { message_id: number } };
  callback_query?: { id: string; data?: string; from: From; message?: { chat: { id: number }; message_id: number } };
};

const HELP = [
  "<b>KADEX пульт</b>",
  "/leads — відкриті заявки й замовлення",
  "/summary — зведення за добу",
  "/shop — як бачать бот клієнти",
  "/delmenu slug — видалити ТЕСТОВЕ меню (назва починається з TEST) і тестові заявки Menu",
  "/menutr slug [мова] — шаблон або збереження перекладу меню (назви розділів і склад страв)",
  "/menu — опублікувати меню клієнта: перший рядок «/menu Назва | WhatsApp 39333… | адреса», далі текст меню",
  "/group — опублікувати групові меню клієнта (формат: напишіть /group без тексту)",
  "/grouptr slug [мова] — шаблон або переклад групових меню",
  "/delgroup slug — видалити ТЕСТОВІ групові меню (назва починається з TEST)",
  "/shifts Назва — створити KADEX Shifts для закладу (дає приватне посилання власника)",
  "/delshifts токен — видалити ТЕСТОВИЙ заклад Shifts (назва починається з TEST)",
  "/id — chat id",
  "↩️ Реплай на картку заявки — відповідь клієнту в WhatsApp/Telegram-бот",
  "",
  "Нові заявки з сайту й бота та оплати Stripe приходять сюди самі. Щоранку о 8:00 — зведення.",
].join("\n");

export async function POST(req: Request) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (!secret || req.headers.get("x-telegram-bot-api-secret-token") !== secret) {
    return new Response("forbidden", { status: 403 });
  }
  const update = (await req.json()) as Update;
  const admin = adminChatId();

  if (update.callback_query) {
    const cq = update.callback_query;
    const chatId = String(cq.message?.chat.id ?? "");
    const data = cq.data || "";
    if (data.startsWith("s") && cq.message) {
      const toast = await handleShopCallback(data, chatId, cq.message.message_id, cq.from);
      await answerCallback(cq.id, toast || undefined);
      return Response.json({ ok: true });
    }
    if (!admin || chatId !== admin) {
      await answerCallback(cq.id);
      return Response.json({ ok: true });
    }
    const [action, id] = data.split(":");
    const toast = id ? await applyAction(action as Action, id) : "?";
    await answerCallback(cq.id, toast);
    return Response.json({ ok: true });
  }

  const msg = update.message;
  if (!msg || msg.chat.type && msg.chat.type !== "private") return Response.json({ ok: true });
  const chatId = String(msg.chat.id);
  const from: From = msg.from ?? { id: msg.chat.id };
  const cmd = (msg.text || "").trim().split(/[\s@]/)[0].toLowerCase();

  if (cmd === "/id") {
    await sendMessage(`chat id: <code>${chatId}</code>`, undefined, chatId);
    return Response.json({ ok: true });
  }

  // Customers: public shop.
  if (!admin || chatId !== admin) {
    if (cmd === "/start") await sendStart(chatId, pickLang(from.language_code));
    else if (cmd.startsWith("/")) await sendCatalog(chatId, pickLang(from.language_code));
    else await handleCustomerMessage(msg, chatId, from);
    return Response.json({ ok: true });
  }

  // Admin replied to a lead card / forwarded message: deliver the text to the customer's bot chat.
  if (msg.reply_to_message && msg.text && !cmd.startsWith("/") && kvEnabled()) {
    const leadId = await kv<string>("GET", `tgmsg:${msg.reply_to_message.message_id}`);
    if (leadId) {
      await sendMessage(await replyToCustomer(leadId, msg.text));
      return Response.json({ ok: true });
    }
  }

  // Admin.
  if (cmd === "/group") {
    await sendMessage((msg.text || "").replace(/^\/group(@\w+)?/i, "").trim() ? await publishGroup(msg.text || "") : GROUP_USAGE);
  } else if (cmd === "/grouptr") {
    await sendMessage(await translateGroup(msg.text || ""));
  } else if (cmd === "/delgroup") {
    await sendMessage(await deleteTestGroup(msg.text || ""));
  } else if (cmd === "/shifts") {
    await sendMessage((msg.text || "").replace(/^\/shifts(@\w+)?/i, "").trim() ? await publishShifts(msg.text || "") : SHIFTS_USAGE);
  } else if (cmd === "/delshifts") {
    await sendMessage(await deleteTestShifts(msg.text || ""));
  } else if (cmd === "/menutr") {
    await sendMessage(await translateMenu(msg.text || ""));
  } else if (cmd === "/delmenu") {
    await sendMessage(await deleteTestMenu(msg.text || ""));
  } else if (cmd === "/menu") {
    await sendMessage(await publishMenu(msg.text || ""));
  } else if (cmd === "/summary") {
    await sendMessage(await summaryText());
  } else if (cmd === "/shop") {
    await sendCatalog(chatId, pickLang(from.language_code));
  } else if (cmd === "/leads") {
    const open = (await latestLeads(50)).filter((l) => ["new", "accepted", "invoiced", "paid"].includes(l.status));
    if (!open.length) await sendMessage("Відкритих заявок нема 👌");
    for (const l of open.slice(0, 10)) await sendMessage(renderLead(l), leadKeyboard(l));
    if (open.length > 10) await sendMessage(`…і ще ${open.length - 10}. Найстаріші: ${open.slice(10).map((l) => `#${l.id} ${PRODUCT_LABEL[l.product]}`).join(", ")}`);
  } else {
    await sendMessage(HELP);
  }
  return Response.json({ ok: true });
}

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.kadex.vip").replace(/\/$/, "");

/** /menu Назва | WhatsApp | адреса ⏎ текст меню → жива сторінка /m/<slug> + QR. */
async function publishMenu(text: string): Promise<string> {
  const [first, ...rest] = text.replace(/^\/menu(@\w+)?/i, "").trim().split(/\r?\n/);
  const [name = "", wa = "", address = ""] = first.split("|").map((x) => x.trim());
  const categories = parseMenuText(rest.join("\n"));
  if (!name || !categories.length) {
    return "Формат:\n<code>/menu Pizzeria Rossi | 393331234567 | Via Roma 1, Ostiglia\nPIZZE\nMargherita 7\nDiavola 9\nBEVANDE\nAcqua 1,5</code>\nНазва обовʼязкова. WhatsApp і адреса можна пропустити: <code>/menu Назва</code>. Меню: рядок на страву, ціна в кінці, розділ окремим рядком.";
  }
  const digits = wa.replace(/\D/g, "").slice(0, 15);
  const menu: Menu = {
    slug: makeSlug(name),
    name: name.slice(0, 80),
    address: address.slice(0, 160) || undefined,
    whatsapp: digits.length >= 8 ? digits : undefined,
    categories,
    createdAt: new Date().toISOString(),
  };
  await saveMenu(menu);
  const n = categories.reduce((a, c) => a + c.items.length, 0);
  return [
    `✅ Меню «${esc(menu.name)}» опубліковано: ${categories.length} розділів, ${n} позицій.`,
    `${SITE}/m/${menu.slug}`,
    `QR для друку: ${SITE}/m/${menu.slug}/qr`,
    menu.whatsapp ? `Замовлення йдуть на WhatsApp +${menu.whatsapp}` : "⚠️ WhatsApp не вказано: кнопка замовлення працюватиме як превʼю. Додай номер у першому рядку.",
    kvEnabled() ? "" : "⚠️ Немає Redis: меню збережене лише в памʼяті й зникне.",
  ].filter(Boolean).join("\n");
}

/** /delmenu <slug>: видаляє лише меню з назвою на TEST і заявки Menu з назвою на TEST. */
async function deleteTestMenu(text: string): Promise<string> {
  if (!kvEnabled()) return "Немає Redis.";
  const slug = text.trim().split(/\s+/)[1]?.replace(/^.*\/m\//, "").replace(/\/.*$/, "") ?? "";
  const out: string[] = [];
  if (slug) {
    const m = await kvGetJson<Menu>(`menu:${slug}`);
    if (!m) out.push(`Меню ${esc(slug)} не знайдено.`);
    else if (!/^test/i.test(m.name)) out.push(`Меню «${esc(m.name)}» не тестове, не чіпаю.`);
    else { await kv("DEL", `menu:${slug}`); out.push(`Видалено меню «${esc(m.name)}».`); }
  }
  let n = 0;
  for (const id of await zlatest("menuleads", 100)) {
    const l = await kvGetJson<{ venue?: string }>(`menulead:${id}`);
    if (l?.venue && /^test/i.test(l.venue)) { await kv("DEL", `menulead:${id}`); await kv("ZREM", "menuleads", id); n++; }
  }
  out.push(`Тестових заявок видалено: ${n}.`);
  return out.join("\n");
}

/** /menutr <slug> — шаблон для перекладу; /menutr <slug> <lang> + рядки — зберегти переклад. */
async function translateMenu(text: string): Promise<string> {
  if (!kvEnabled()) return "Немає Redis.";
  const [head, ...rest] = text.trim().split(/\r?\n/);
  const [, slug = "", lang = ""] = head.split(/\s+/);
  const m = slug ? await kvGetJson<Menu>(`menu:${slug.replace(/^.*\/m\//, "")}`) : null;
  if (!m) return "Формат: <code>/menutr slug</code> покаже шаблон, <code>/menutr slug en</code> + рядки збереже переклад.";
  if (!lang) {
    const tpl = m.categories.map((c) => `# ${c.title}\n${c.items.map((i) => i.desc || "-").join("\n")}`).join("\n");
    return `Шаблон для «${esc(m.name)}»: переклади рядки, назви страв не чіпай.\n<code>/menutr ${m.slug} en\n${esc(tpl)}</code>`;
  }
  if (!LANGS.some((l) => l.code === lang)) return `Невідома мова ${esc(lang)}.`;
  const cats: { title?: string; items: { desc?: string }[] }[] = [];
  for (const raw of rest) {
    const l = raw.trim();
    if (!l) continue;
    if (l.startsWith("#")) cats.push({ title: l.slice(1).trim().slice(0, 80) || undefined, items: [] });
    else cats.at(-1)?.items.push({ desc: l === "-" ? undefined : l.slice(0, 300) });
  }
  const ok = cats.length === m.categories.length && cats.every((c, i) => c.items.length === m.categories[i].items.length);
  if (!ok) return `Структура не збігається: у меню ${m.categories.length} розділів (${m.categories.map((c) => c.items.length).join("+")} позицій). Візьми шаблон: /menutr ${m.slug}`;
  m.tr = { ...(m.tr ?? {}), [lang]: { categories: cats } };
  await saveMenu(m);
  return `✅ Переклад ${lang} збережено для «${esc(m.name)}»: ${SITE}/m/${m.slug}?lang=${lang}`;
}
