// Telegram channel of the public shop: anyone can browse products, buy via Stripe or leave a request.
import { kv, kvEnabled } from "./kv";
import { notifyNewLead, paymentUrl, saveLead, type Lead, type Product } from "./leads";
import { esc, sendMessage, tg, type Keyboard } from "./telegram";
import { ITEMS, pickLang, T, type Item, type Lang } from "./catalog";

export { pickLang, type Lang };

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://kadex.vip";

export type From = { id: number; first_name?: string; last_name?: string; username?: string; language_code?: string };

const catalogKeyboard = (l: Lang): Keyboard => [
  ...ITEMS.map((it) => [{ text: `${it.title[l]} · ${it.price[l].split(" · ")[0]}`, callback_data: `sp:${it.key}` }]),
  [{ text: T.aboutBtn[l], callback_data: "sa" }],
];

const startKeyboard = (l: Lang): Keyboard => [
  [{ text: T.openApp[l], web_app: { url: `${SITE}/tg` } }],
  [{ text: T.products[l], callback_data: "sc" }],
  [{ text: T.site[l], url: SITE }],
];

/** /start: about us + Products button. */
export async function sendStart(chatId: string, l: Lang) {
  return sendMessage(T.about[l], startKeyboard(l), chatId);
}

export async function sendCatalog(chatId: string, l: Lang, editId?: number) {
  if (editId) {
    return tg("editMessageText", { chat_id: chatId, message_id: editId, text: T.welcome[l], parse_mode: "HTML", reply_markup: { inline_keyboard: catalogKeyboard(l) } });
  }
  return sendMessage(T.welcome[l], catalogKeyboard(l), chatId);
}

function productKeyboard(it: Item, l: Lang): Keyboard {
  const rows: Keyboard = [];
  if (it.buy) rows.push([{ text: `${T.buy[l]} · ${it.price[l].split(" · ")[0]}`, callback_data: `sb:${it.key}` }]);
  if (it.key === "data") rows.push([{ text: T.sample[l], callback_data: `sr:sample` }]);
  if (!it.buy) rows.push([{ text: it.soon ? T.notify[l] : it.key === "google" ? T.check[l] : T.request[l], callback_data: `sr:${it.key}` }]);
  rows.push([{ text: T.back[l], callback_data: "sc" }]);
  return rows;
}

const tgName = (f: From) => [f.first_name, f.last_name].filter(Boolean).join(" ") || f.username || "Telegram";

/** Public callbacks: sc (catalog), sp:<key> (product), sb:<key> (buy), sr:<key> (request). */
export async function handleShopCallback(data: string, chatId: string, messageId: number, from: From): Promise<string | null> {
  const [kind, key] = data.split(":");
  const l = pickLang(from.language_code);
  if (kind === "sa") {
    await tg("editMessageText", { chat_id: chatId, message_id: messageId, text: T.about[l], parse_mode: "HTML", reply_markup: { inline_keyboard: startKeyboard(l) } });
    return "";
  }
  if (kind === "sc") {
    await sendCatalog(chatId, l, messageId);
    return "";
  }
  const it = ITEMS.find((i) => i.key === key);
  if (kind === "sp" && it) {
    const text = `<b>${esc(it.title[l])}</b>\n<i>${esc(it.price[l])}</i>\n\n${esc(it.text[l])}`;
    await tg("editMessageText", { chat_id: chatId, message_id: messageId, text, parse_mode: "HTML", reply_markup: { inline_keyboard: productKeyboard(it, l) } });
    return "";
  }
  if (kind === "sb" && it?.buy) {
    const now = new Date().toISOString();
    const lead: Lead = {
      id: Math.random().toString(36).slice(2, 10),
      createdAt: now,
      updatedAt: now,
      status: "invoiced",
      product: it.product,
      source: "telegram",
      name: tgName(from),
      tgChatId: Number(chatId),
      tgUsername: from.username,
      lang: l,
    };
    const url = paymentUrl(lead);
    if (!url) return "Not available";
    lead.invoiceUrl = url;
    if (kvEnabled()) await saveLead(lead); // admin gets the card when Stripe confirms payment
    await sendMessage(T.payText[l], [[{ text: T.pay[l], url }]], chatId);
    return "";
  }
  if (kind === "sr") {
    const product = key === "sample" ? "data:sample" : key;
    if (kvEnabled()) await kv("SET", `tgask:${chatId}`, product, "EX", 3600);
    await tg("sendMessage", {
      chat_id: chatId,
      text: T.ask[l],
      reply_markup: { keyboard: [[{ text: T.shareContact[l], request_contact: true }]], resize_keyboard: true, one_time_keyboard: true },
    });
    return "";
  }
  return null;
}

type InMsg = { text?: string; contact?: { phone_number: string; first_name?: string } };

/** Free text / shared contact from a customer: becomes a lead for the item they asked about. */
export async function handleCustomerMessage(msg: InMsg, chatId: string, from: From) {
  const l = pickLang(from.language_code);
  const pending = kvEnabled() ? await kv<string>("GET", `tgask:${chatId}`) : null;
  if (!pending && !msg.contact) {
    // Not answering a request prompt: just show the catalog again.
    await sendCatalog(chatId, l);
    return;
  }
  const [key, extra] = (pending || "other").split(":");
  const it = ITEMS.find((i) => i.key === key);
  const product: Product = it?.product ?? "other";
  const note = [
    extra === "sample" && "Free sample request",
    key === "custom" && "Custom database",
    it?.soon && "Notify at launch",
    key === "google" && "Free profile check",
    msg.text,
  ]
    .filter(Boolean)
    .join(" · ");
  const emailMatch = msg.text?.match(/[\w.+-]+@[\w-]+\.[\w.]+/);
  const phoneMatch = msg.text?.match(/\+?\d[\d\s-]{7,}\d/);
  await notifyNewLead({
    product,
    source: "telegram",
    name: tgName(from),
    phone: msg.contact?.phone_number || phoneMatch?.[0],
    email: emailMatch?.[0],
    message: note || undefined,
    lang: l,
    tgChatId: Number(chatId),
    tgUsername: from.username,
  });
  if (kvEnabled()) await kv("DEL", `tgask:${chatId}`);
  await tg("sendMessage", { chat_id: chatId, text: T.thanks[l], reply_markup: { remove_keyboard: true } });
}

/** Tell the customer in Telegram that their payment arrived. */
export async function notifyCustomerPaid(lead: Lead) {
  if (!lead.tgChatId) return;
  const l = pickLang(lead.lang);
  await sendMessage(lead.product === "data" ? T.paidData[l] : T.paid[l], undefined, String(lead.tgChatId));
}
