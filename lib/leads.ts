// Leads from the site form + orders paid via Stripe, managed from the Telegram bot.
import { kv, kvEnabled, kvGetJson, kvSetJson, zadd, zlatest, zrangeByScore } from "./kv";
import { editMessage, esc, sendDocument, sendMessage, tgEnabled, type Keyboard } from "./telegram";

export type Product = "menu" | "google" | "site" | "replyai" | "turniflow" | "data" | "other";
export type LeadStatus = "new" | "accepted" | "rejected" | "invoiced" | "paid" | "done";
export type LeadFile = { name: string; url?: string; data?: Blob; type?: string };

export type Lead = {
  id: string;
  createdAt: string;
  updatedAt: string;
  status: LeadStatus;
  product: Product;
  name?: string;
  business?: string;
  city?: string;
  phone?: string;
  email?: string;
  message?: string;
  lang?: string;
  files?: { name: string; url?: string }[];
  source: "form" | "stripe" | "telegram" | "whatsapp";
  tgChatId?: number;
  waId?: string; // WhatsApp bot customer (digits with country code)
  tgUsername?: string;
  amount?: number; // cents
  currency?: string;
  invoiceUrl?: string;
  paidAt?: string;
  tgMessageId?: number;
};

export const PRODUCT_LABEL: Record<Product, string> = {
  menu: "KADEX Menu",
  google: "Google-профіль",
  site: "Сайт-візитка",
  replyai: "ReplyAI",
  turniflow: "TurniFlow",
  data: "B2B-база",
  other: "Інше",
};

const STATUS_LABEL: Record<LeadStatus, string> = {
  new: "🆕 Нова",
  accepted: "✅ Прийнята",
  rejected: "❌ Відхилена",
  invoiced: "💳 Рахунок надіслано",
  paid: "💰 Оплачено",
  done: "📦 Виконано",
};

// Stripe Payment Links per product. Poland DB link is already public on the site.
const PAYMENT_LINKS: Partial<Record<Product, string | undefined>> = {
  data: process.env.STRIPE_LINK_DATA || "https://buy.stripe.com/4gM7sKdy31Og7yf4XgbZe00",
  menu: process.env.STRIPE_LINK_MENU,
  google: process.env.STRIPE_LINK_GOOGLE,
  site: process.env.STRIPE_LINK_SITE,
  replyai: process.env.STRIPE_LINK_REPLYAI,
  turniflow: process.env.STRIPE_LINK_TURNIFLOW,
};

const newId = () => Math.random().toString(36).slice(2, 10);
const key = (id: string) => `lead:${id}`;

export const getLead = (id: string) => kvGetJson<Lead>(key(id));

export async function saveLead(lead: Lead) {
  lead.updatedAt = new Date().toISOString();
  await kvSetJson(key(lead.id), lead);
}

/** Digits only, Italian mobile without prefix gets +39. */
export function waNumber(phone?: string) {
  if (!phone) return "";
  let d = phone.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.length === 10 && d.startsWith("3")) d = "39" + d;
  return d;
}

export function paymentUrl(lead: Lead) {
  const base = PAYMENT_LINKS[lead.product];
  if (!base) return null;
  const u = new URL(base);
  u.searchParams.set("client_reference_id", lead.id);
  if (lead.email) u.searchParams.set("prefilled_email", lead.email);
  return u.toString();
}

function waText(lead: Lead) {
  const who = lead.business ? ` ${lead.business}` : "";
  const en = lead.product === "data" || (lead.lang && !["it", "uk", "ua", "ru"].includes(lead.lang));
  if (lead.status === "invoiced" && lead.invoiceUrl) {
    return en
      ? `Hello! Thank you for your order with KADEX. Here is the secure payment link (Stripe): ${lead.invoiceUrl}\nAs soon as the payment arrives, we start working.`
      : `Buongiorno${who}! Grazie per aver scelto KADEX. Ecco il link per il pagamento sicuro (Stripe): ${lead.invoiceUrl}\nAppena arriva il pagamento iniziamo a lavorare.`;
  }
  if (lead.status === "paid" || lead.status === "done") {
    return en
      ? `Hello! Payment received, thank you. We are on it and will get back to you shortly.`
      : `Buongiorno${who}! Pagamento ricevuto, grazie. Ci mettiamo subito al lavoro e vi aggiorniamo a breve.`;
  }
  return en
    ? `Hello! This is KADEX, thank you for your request (${PRODUCT_LABEL[lead.product]}). Can we talk for a couple of minutes?`
    : `Buongiorno${who}! Sono di KADEX, grazie per la richiesta su ${PRODUCT_LABEL[lead.product]}. Le preparo una proposta: possiamo sentirci due minuti qui su WhatsApp?`;
}

export function waLink(lead: Lead) {
  const n = waNumber(lead.phone);
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(waText(lead))}` : null;
}

export function renderLead(lead: Lead) {
  const lines = [
    `<b>${STATUS_LABEL[lead.status]}</b> · ${esc(PRODUCT_LABEL[lead.product])} · #${lead.id}`,
    lead.business && `🏠 ${esc(lead.business)}${lead.city ? `, ${esc(lead.city)}` : ""}`,
    lead.name && lead.name !== lead.business && `👤 ${esc(lead.name)}`,
    lead.phone && `📱 ${esc(lead.phone)}`,
    lead.email && `✉️ ${esc(lead.email)}`,
    lead.source === "telegram" && `✈️ Telegram${lead.tgUsername ? ` @${esc(lead.tgUsername)}` : ""}`,
    lead.waId && `🟢 WhatsApp-бот KADEX`,
    lead.message && `💬 ${esc(lead.message)}`,
    lead.amount != null && `💶 ${(lead.amount / 100).toFixed(2)} ${esc((lead.currency || "eur").toUpperCase())}`,
    lead.files?.length && `📎 файлів: ${lead.files.length}`,
    lead.invoiceUrl && `🔗 <a href="${esc(lead.invoiceUrl)}">посилання на оплату</a>`,
    `🕒 ${new Date(lead.createdAt).toLocaleString("uk-UA", { timeZone: "Europe/Rome" })}`,
    (lead.waId || lead.tgChatId) && `<i>↩️ Відповідь реплаєм на цю картку піде клієнту в бот.</i>`,
  ];
  return lines.filter(Boolean).join("\n");
}

export function leadKeyboard(lead: Lead): Keyboard {
  const wa = waLink(lead);
  const waBtn = [
    ...(wa ? [{ text: "💬 WhatsApp", url: wa }] : []),
    ...(lead.tgUsername ? [{ text: "✈️ Telegram", url: `https://t.me/${lead.tgUsername}` }] : []),
  ];
  switch (lead.status) {
    case "new":
      return [[{ text: "✅ Прийняти", callback_data: `a:${lead.id}` }, { text: "❌ Відхилити", callback_data: `r:${lead.id}` }], waBtn];
    case "accepted":
      return [[{ text: "💳 Виставити рахунок", callback_data: `i:${lead.id}` }, ...waBtn], [{ text: "💰 Оплачено (вручну)", callback_data: `p:${lead.id}` }]];
    case "invoiced":
      return [
        lead.waId || lead.tgChatId
          ? [{ text: "📤 Надіслати оплату в бот", callback_data: `s:${lead.id}` }]
          : [...(wa ? [{ text: "💬 Надіслати оплату у WhatsApp", url: wa }] : [])],
        [{ text: "💰 Оплачено (вручну)", callback_data: `p:${lead.id}` }],
      ];
    case "paid":
      return [[{ text: lead.product === "data" ? "📦 Базу надіслано" : "📦 Виконано", callback_data: `d:${lead.id}` }, ...waBtn]];
    default:
      return [];
  }
}

/** Re-render the lead's Telegram card in place. */
/** Remember which lead a Telegram message belongs to, so Andrii can reply to it. */
export async function linkTgMessage(messageId: number | undefined, leadId: string) {
  if (messageId && kvEnabled()) await kv("SET", `tgmsg:${messageId}`, leadId, "EX", 60 * 60 * 24 * 30);
}

export async function refreshCard(lead: Lead) {
  if (lead.tgMessageId) await editMessage(lead.tgMessageId, renderLead(lead), leadKeyboard(lead));
}

export type NewLeadInput = Omit<Partial<Lead>, "files" | "id" | "status"> & { product: Product; files?: LeadFile[] };

/** Called by the site form: stores the lead and sends a card with buttons to Telegram. */
export async function notifyNewLead(input: NewLeadInput): Promise<Lead | null> {
  if (!tgEnabled()) return null;
  const now = new Date().toISOString();
  const { files, ...rest } = input;
  const lead: Lead = {
    source: "form",
    ...rest,
    id: newId(),
    createdAt: now,
    updatedAt: now,
    status: "new",
    files: files?.map((f) => ({ name: f.name, url: f.url })),
  };
  const msg = await sendMessage(renderLead(lead), leadKeyboard(lead));
  lead.tgMessageId = msg?.message_id;
  if (kvEnabled()) {
    await saveLead(lead);
    await zadd("leads", Date.now(), lead.id);
    await linkTgMessage(lead.tgMessageId, lead.id);
  }
  for (const f of files ?? []) {
    try {
      const file = f.data ?? f.url;
      if (file) await sendDocument(file, f.name, `#${lead.id}`, lead.tgMessageId);
    } catch (e) {
      console.error("file send failed", e);
    }
  }
  return lead;
}

export type Action = "a" | "r" | "i" | "p" | "d" | "s";

/** Handles a button press. Returns a short toast text for Telegram. */
export async function applyAction(action: Action, id: string): Promise<string> {
  const lead = await getLead(id);
  if (!lead) return kvEnabled() ? "Заявку не знайдено" : "Немає бази (Upstash). Статуси не зберігаються.";
  switch (action) {
    case "a":
      lead.status = "accepted";
      break;
    case "r":
      lead.status = "rejected";
      break;
    case "i": {
      const url = paymentUrl(lead);
      if (!url) return `Немає Payment Link для ${PRODUCT_LABEL[lead.product]}. Додай STRIPE_LINK_${lead.product.toUpperCase()} у Vercel.`;
      lead.invoiceUrl = url;
      lead.status = "invoiced";
      break;
    }
    case "p":
      lead.status = "paid";
      lead.paidAt = new Date().toISOString();
      break;
    case "d":
      lead.status = "done";
      break;
    case "s":
      return (await import("./wa-shop")).sendInvoiceToCustomer(lead);
  }
  await saveLead(lead);
  await refreshCard(lead);
  return STATUS_LABEL[lead.status];
}

/** Stripe checkout completed: mark the matching lead paid, or create an order card. */
export async function recordPayment(p: {
  sessionId: string;
  leadId?: string | null;
  amount?: number | null;
  currency?: string | null;
  email?: string | null;
  name?: string | null;
  phone?: string | null;
  business?: string | null;
  product?: Product;
}) {
  if (kvEnabled()) {
    const seen = await kv("SET", `stripe:${p.sessionId}`, "1", "NX", "EX", 60 * 60 * 24 * 30);
    if (seen === null) return; // already processed (Stripe retries)
  }
  const now = new Date().toISOString();
  let lead = p.leadId ? await getLead(p.leadId) : null;
  if (lead) {
    Object.assign(lead, {
      status: "paid",
      paidAt: now,
      amount: p.amount ?? lead.amount,
      currency: p.currency ?? lead.currency,
      email: lead.email || p.email || undefined,
      phone: lead.phone || p.phone || undefined,
      business: lead.business || p.business || undefined,
    });
    await saveLead(lead);
    if (lead.tgMessageId) {
      await refreshCard(lead);
      await sendMessage(`💰 <b>Оплачено</b> #${lead.id} · ${esc(lead.business || lead.name || "")} · ${((p.amount ?? 0) / 100).toFixed(2)} ${esc((p.currency || "eur").toUpperCase())}`);
    } else {
      // Bought directly in a bot shop (Telegram or WhatsApp): first card for this order.
      const head = lead.product === "data" ? "\n⏰ Надіслати базу протягом 24 год." : "";
      lead.tgMessageId = (await sendMessage(renderLead(lead) + head, leadKeyboard(lead)))?.message_id;
      await linkTgMessage(lead.tgMessageId, lead.id);
    }
    if (lead.tgChatId) await (await import("./shop")).notifyCustomerPaid(lead);
    if (lead.waId) await (await import("./wa-shop")).notifyWaCustomerPaid(lead);
    await saveLead(lead);
  } else {
    lead = {
      id: newId(),
      createdAt: now,
      updatedAt: now,
      paidAt: now,
      status: "paid",
      source: "stripe",
      product: p.product ?? "data",
      name: p.name || undefined,
      business: p.business || undefined,
      email: p.email || undefined,
      phone: p.phone || undefined,
      amount: p.amount ?? undefined,
      currency: p.currency ?? undefined,
    };
    const head = lead.product === "data" ? "\n⏰ Надіслати базу протягом 24 год." : "";
    const msg = await sendMessage(renderLead(lead) + head, leadKeyboard(lead));
    lead.tgMessageId = msg?.message_id;
    if (kvEnabled()) {
      await saveLead(lead);
      await zadd("leads", Date.now(), lead.id);
    }
  }
  if ((lead.source === "telegram" || lead.source === "whatsapp") && kvEnabled()) await zadd("leads", Date.now(), lead.id);
  if (kvEnabled()) await zadd("payments", Date.now(), lead.id);
}

export async function latestLeads(count = 30): Promise<Lead[]> {
  const ids = await zlatest("leads", count);
  const leads = await Promise.all(ids.map(getLead));
  return leads.filter((l): l is Lead => Boolean(l));
}

export async function summaryText(): Promise<string> {
  if (!kvEnabled()) return "Немає бази (Upstash), зведення недоступне.";
  const since = Date.now() - 24 * 3600 * 1000;
  const newIds = await zrangeByScore("leads", since, "+inf");
  const paidIds = await zrangeByScore("payments", since, "+inf");
  const recent = await latestLeads(100);
  const paid = (await Promise.all(paidIds.map(getLead))).filter((l): l is Lead => Boolean(l));
  const sum = paid.reduce((s, l) => s + (l.amount ?? 0), 0) / 100;
  const open = recent.filter((l) => ["new", "accepted", "invoiced", "paid"].includes(l.status));
  const by = (s: LeadStatus) => open.filter((l) => l.status === s);
  const list = (ls: Lead[]) =>
    ls.slice(0, 8).map((l) => `  • #${l.id} ${esc(PRODUCT_LABEL[l.product])} · ${esc(l.business || l.name || l.email || "")}`).join("\n");
  const parts = [
    `<b>☀️ KADEX за добу</b>`,
    `Нових заявок: ${newIds.length} · Оплат: ${paid.length} (€${sum.toFixed(2)})`,
    by("new").length && `\n🆕 Чекають відповіді (${by("new").length}):\n${list(by("new"))}`,
    by("accepted").length && `\n✅ Прийняті, без рахунку (${by("accepted").length}):\n${list(by("accepted"))}`,
    by("invoiced").length && `\n💳 Чекають оплати (${by("invoiced").length}):\n${list(by("invoiced"))}`,
    by("paid").length && `\n📦 Оплачені, треба виконати (${by("paid").length}):\n${list(by("paid"))}`,
    !open.length && `\nВідкритих задач нема 👌`,
  ];
  return parts.filter(Boolean).join("\n");
}
