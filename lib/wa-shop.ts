// WhatsApp channel of the public shop. Same catalog, leads and Stripe links as the Telegram bot;
// only the presentation differs (WhatsApp lists and reply buttons, *bold* markup, short labels).
import { kv, kvEnabled } from "./kv";
import { getLead, notifyNewLead, paymentUrl, saveLead, type Lead, type Product } from "./leads";
import { ITEMS, T, type Item, type Lang } from "./catalog";
import { esc, tg, adminChatId } from "./telegram";
import { markRead, sendButtons, sendLink, sendList, sendText, toWa, type WaButton } from "./whatsapp";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://kadex.vip";
const DAY = 24 * 3600;

/** Language from the phone's country code; the customer can switch by sending EN / IT / UA / PL. */
export async function waLang(waId: string): Promise<Lang> {
  const saved = kvEnabled() ? await kv<string>("GET", `walang:${waId}`) : null;
  if (saved === "en" || saved === "uk" || saved === "it" || saved === "pl") return saved;
  if (waId.startsWith("39")) return "it";
  if (waId.startsWith("380")) return "uk";
  if (waId.startsWith("48")) return "pl";
  return "en";
}

// WhatsApp limits: list row title 24 chars, reply button 20 chars.
const SHORT: Record<string, Partial<Record<Lang, string>>> = {
  google: { en: "📍 Google Profile", uk: "📍 Профіль у Google", it: "📍 Profilo Google", pl: "📍 Profil Google" },
  data: { en: "📊 Poland DB · 250", uk: "📊 База Польщі · 250", it: "📊 DB Polonia · 250", pl: "📊 Baza Polska · 250" },
  custom: { en: "🗂 Custom database", uk: "🗂 База на замовлення", it: "🗂 Database su misura", pl: "🗂 Baza na zamówienie" },
};
const shortTitle = (it: Item, l: Lang) => SHORT[it.key]?.[l] ?? it.title[l];

const B = {
  request: { en: "✉️ Send request", uk: "✉️ Залишити заявку", it: "✉️ Invia richiesta", pl: "✉️ Zapytanie" },
  sample: { en: "🎁 Free sample", uk: "🎁 Пробний зразок", it: "🎁 Campione gratis", pl: "🎁 Darmowa próbka" },
  notify: { en: "🔔 Notify me", uk: "🔔 Повідомити", it: "🔔 Avvisami", pl: "🔔 Powiadom mnie" },
  check: { en: "🔍 Free check", uk: "🔍 Аудит профілю", it: "🔍 Verifica gratis", pl: "🔍 Darmowa analiza" },
  back: { en: "← Products", uk: "← Продукти", it: "← Prodotti", pl: "← Produkty" },
  choose: { en: "Choose", uk: "Обрати", it: "Scegli", pl: "Wybierz" },
  pay: { en: "💳 Pay (Stripe)", uk: "💳 Оплатити", it: "💳 Paga (Stripe)", pl: "💳 Zapłać (Stripe)" },
} satisfies Record<string, Record<Lang, string>>;

const TX = {
  ask: {
    en: "Write in one message: business name, city and what you need. Add an email if you prefer email. Your WhatsApp number is already attached.",
    uk: "Напишіть одним повідомленням: назва бізнесу, місто й що потрібно. Можете додати email. Ваш номер WhatsApp ми вже бачимо.",
    it: "Scrivete in un messaggio: nome dell'attività, città e cosa vi serve. Se preferite, aggiungete un'email. Il vostro numero WhatsApp lo vediamo già.",
    pl: "Napisz w jednej wiadomości: nazwa firmy, miasto i czego potrzebujesz. Możesz dodać email. Twój numer WhatsApp już widzimy.",
  },
  askSample: {
    en: "Send the email where we should send the free sample (25 rows).",
    uk: "Напишіть email, куди надіслати безкоштовний зразок (25 рядків).",
    it: "Scrivete l'email a cui inviare il campione gratuito (25 righe).",
    pl: "Podaj email, na który wyślemy darmową próbkę (25 wierszy).",
  },
  received: {
    en: "Thanks, we got your message and will reply here soon.",
    uk: "Дякуємо, повідомлення отримали, скоро відповімо тут.",
    it: "Grazie, abbiamo ricevuto il messaggio e rispondiamo qui a breve.",
    pl: "Dziękujemy, otrzymaliśmy wiadomość i wkrótce odpowiemy tutaj.",
  },
  lang: {
    en: "Language: English. Send IT, UA or PL to switch.",
    uk: "Мова: українська. Надішліть EN, IT або PL, щоб змінити.",
    it: "Lingua: italiano. Scrivete EN, UA o PL per cambiare.",
    pl: "Język: polski. Wyślij EN, IT lub UA, aby zmienić.",
  },
} satisfies Record<string, Record<Lang, string>>;

const startButtons = (l: Lang): WaButton[] => [
  { id: "c", title: T.products[l] },
  { id: "r:other", title: B.request[l] },
];

export async function sendWaStart(to: string, l: Lang) {
  return sendButtons(to, `${toWa(T.about[l])}\n\n🌐 ${SITE.replace(/^https?:\/\//, "")}`, startButtons(l), TX.lang[l]);
}

export async function sendWaCatalog(to: string, l: Lang) {
  return sendList(
    to,
    toWa(T.welcome[l]),
    B.choose[l],
    [
      ...ITEMS.map((it) => ({ id: `p:${it.key}`, title: shortTitle(it, l), description: it.price[l] })),
      { id: "a", title: T.aboutBtn[l] },
    ],
    T.products[l],
  );
}

async function sendWaProduct(to: string, it: Item, l: Lang) {
  const buttons: WaButton[] = [];
  if (it.buy) buttons.push({ id: `b:${it.key}`, title: `${T.buy[l]} · ${it.price[l].split(" · ")[0]}` });
  if (it.key === "data") buttons.push({ id: "r:sample", title: B.sample[l] });
  if (!it.buy) buttons.push({ id: `r:${it.key}`, title: it.soon ? B.notify[l] : it.key === "google" ? B.check[l] : B.request[l] });
  buttons.push({ id: "c", title: B.back[l] });
  return sendButtons(to, `*${it.title[l]}*\n_${it.price[l]}_\n\n${it.text[l]}`, buttons);
}

/** Recent lead of this customer, so follow-up messages land on the same Telegram card. */
const lastLeadKey = (waId: string) => `walead:${waId}`;
async function rememberLead(waId: string, leadId: string) {
  if (kvEnabled()) await kv("SET", lastLeadKey(waId), leadId, "EX", 7 * DAY);
}

/** Forward a customer's follow-up to Andrii's Telegram, threaded under the lead card. */
async function forwardToAdmin(lead: Lead, name: string, text: string) {
  const sent = await tg<{ message_id: number }>("sendMessage", {
    chat_id: adminChatId(),
    text: `💬 <b>WhatsApp</b> #${lead.id} · ${esc(name)} (+${esc(lead.waId)})\n${esc(text)}\n\n<i>Відповідь реплаєм піде клієнту у WhatsApp.</i>`,
    parse_mode: "HTML",
    ...(lead.tgMessageId ? { reply_parameters: { message_id: lead.tgMessageId, allow_sending_without_reply: true } } : {}),
  });
  if (sent && kvEnabled()) await kv("SET", `tgmsg:${sent.message_id}`, lead.id, "EX", 30 * DAY);
}

async function startPurchase(waId: string, name: string, it: Item, l: Lang) {
  const now = new Date().toISOString();
  const lead: Lead = {
    id: Math.random().toString(36).slice(2, 10),
    createdAt: now,
    updatedAt: now,
    status: "invoiced",
    product: it.product,
    source: "whatsapp",
    name,
    phone: `+${waId}`,
    waId,
    lang: l,
  };
  const url = paymentUrl(lead);
  if (!url) return sendText(waId, TX.received[l]);
  lead.invoiceUrl = url;
  if (kvEnabled()) {
    await saveLead(lead); // Andrii gets the card when Stripe confirms the payment
    await rememberLead(waId, lead.id);
  }
  return sendLink(waId, T.payText[l], B.pay[l], url);
}

async function createLead(waId: string, name: string, key: string, text: string, l: Lang) {
  const it = ITEMS.find((i) => i.key === key);
  const product: Product = key === "sample" ? "data" : it?.product ?? "other";
  const note = [
    key === "sample" && "Free sample request",
    key === "custom" && "Custom database",
    it?.soon && "Notify at launch",
    key === "google" && "Free profile check",
    text,
  ]
    .filter(Boolean)
    .join(" · ");
  const lead = await notifyNewLead({
    product,
    source: "whatsapp",
    name,
    phone: `+${waId}`,
    waId,
    email: text.match(/[\w.+-]+@[\w-]+\.[\w.]+/)?.[0],
    message: note || undefined,
    lang: l,
  });
  if (lead) await rememberLead(waId, lead.id);
}

const GREETING = /^(hi|hello|hey|ciao|salve|buongiorno|buonasera|привіт|вітаю|добрий день|cześć|czesc|dzień dobry|dzien dobry|menu|меню|start|\/start|info)[!.\s]*$/i;
const LANGS: Record<string, Lang> = { en: "en", it: "it", ua: "uk", uk: "uk", pl: "pl" };

export type WaIncoming = {
  id: string;
  from: string; // wa_id, digits with country code
  type: string;
  text?: { body: string };
  interactive?: { button_reply?: { id: string }; list_reply?: { id: string } };
  button?: { payload?: string; text?: string };
};

/** One incoming WhatsApp message from a customer. */
export async function handleWaMessage(m: WaIncoming, profileName?: string) {
  const waId = m.from;
  const name = profileName || `+${waId}`;
  await markRead(m.id);

  const choice = m.interactive?.button_reply?.id ?? m.interactive?.list_reply?.id ?? m.button?.payload;
  const text = (m.text?.body ?? m.button?.text ?? "").trim();

  if (choice) {
    const l = await waLang(waId);
    const [kind, key] = choice.split(":");
    if (kind === "c") return sendWaCatalog(waId, l);
    if (kind === "a") return sendWaStart(waId, l);
    const it = ITEMS.find((i) => i.key === key);
    if (kind === "p" && it) return sendWaProduct(waId, it, l);
    if (kind === "b" && it?.buy) return startPurchase(waId, name, it, l);
    if (kind === "r") {
      if (kvEnabled()) await kv("SET", `waask:${waId}`, key || "other", "EX", 3600);
      return sendText(waId, key === "sample" ? TX.askSample[l] : TX.ask[l]);
    }
    return sendWaStart(waId, l);
  }

  if (!text) {
    // Photo, voice, location…: not supported in the flow, Andrii sees it in the WhatsApp Manager.
    const l = await waLang(waId);
    return sendWaStart(waId, l);
  }

  const langSwitch = LANGS[text.toLowerCase()];
  if (langSwitch) {
    if (kvEnabled()) await kv("SET", `walang:${waId}`, langSwitch);
    return sendWaStart(waId, langSwitch);
  }

  const l = await waLang(waId);
  if (GREETING.test(text)) return sendWaStart(waId, l);

  // Answer to "send a request" / "free sample".
  const pending = kvEnabled() ? await kv<string>("GET", `waask:${waId}`) : null;
  if (pending) {
    await kv("DEL", `waask:${waId}`);
    await createLead(waId, name, pending, text, l);
    return sendButtons(waId, T.thanks[l], [{ id: "c", title: T.products[l] }]);
  }

  // Follow-up from someone who already has an open conversation: forward to Andrii only.
  const recentId = kvEnabled() ? await kv<string>("GET", lastLeadKey(waId)) : null;
  const recent = recentId ? await getLead(recentId) : null;
  if (recent) {
    await forwardToAdmin(recent, name, text);
    return;
  }

  // First free-text question: becomes a lead, customer gets a short auto-reply with the menu.
  await createLead(waId, name, "other", text, l);
  return sendButtons(waId, TX.received[l], startButtons(l));
}

/** Tell the customer in WhatsApp that their payment arrived (free inside the 24 h window). */
export async function notifyWaCustomerPaid(lead: Lead) {
  if (!lead.waId) return;
  const l = (["en", "uk", "it", "pl"].includes(lead.lang || "") ? lead.lang : "en") as Lang;
  await sendText(lead.waId, lead.product === "data" ? T.paidData[l] : T.paid[l]);
}

/** Andrii replied in Telegram to a lead card or forwarded message: deliver to the customer. */
export async function replyToCustomer(leadId: string, text: string): Promise<string> {
  const lead = await getLead(leadId);
  if (!lead) return "Заявку не знайдено";
  if (lead.waId) {
    const r = await sendText(lead.waId, text);
    return r.ok ? `✅ Надіслано у WhatsApp (+${lead.waId})` : `❌ Не надіслано у WhatsApp: ${r.error}`;
  }
  if (lead.tgChatId) {
    const r = await tg("sendMessage", { chat_id: lead.tgChatId, text });
    return r ? "✅ Надіслано клієнту в Telegram" : "❌ Не надіслано в Telegram";
  }
  return "У цієї заявки нема чату з ботом. Напиши клієнту через кнопку WhatsApp.";
}

/** Send the payment link to a bot customer (button «Надіслати оплату в бот»). */
export async function sendInvoiceToCustomer(lead: Lead): Promise<string> {
  if (!lead.invoiceUrl) return "Спершу виставити рахунок";
  const l = (["en", "uk", "it", "pl"].includes(lead.lang || "") ? lead.lang : "en") as Lang;
  if (lead.waId) {
    const r = await sendLink(lead.waId, T.payText[l], B.pay[l], lead.invoiceUrl);
    return r.ok ? "✅ Посилання надіслано у WhatsApp" : `❌ ${r.error}`;
  }
  if (lead.tgChatId) {
    const r = await tg("sendMessage", {
      chat_id: lead.tgChatId,
      text: T.payText[l],
      reply_markup: { inline_keyboard: [[{ text: T.pay[l], url: lead.invoiceUrl }]] },
    });
    return r ? "✅ Посилання надіслано в Telegram" : "❌ Не надіслано";
  }
  return "Нема чату з ботом";
}
