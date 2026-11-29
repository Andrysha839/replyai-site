// Заявки з сайту: єдина структура + канали доставки.
// Канали вмикаються змінними середовища у Vercel (жодних ключів у коді):
//   TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID  -> Telegram-пульт (тиждень 2)
//   RESEND_API_KEY + LEAD_EMAIL_TO (+ LEAD_EMAIL_FROM) -> пошта
//   LEAD_WEBHOOK_URL -> будь-який вебхук (напр. Google Apps Script -> таблиця)
// Якщо жоден канал не налаштований, API повертає 503 і форма показує запасні контакти.

export const SERVICES = ["menu", "replyai", "turniflow", "other"] as const;
export type Service = (typeof SERVICES)[number];

export const SERVICE_NAMES: Record<Service, string> = {
  menu: "KADEX Menu",
  replyai: "ReplyAI (waitlist)",
  turniflow: "TurniFlow (waitlist)",
  other: "Other",
};

export type LeadFile = { name: string; type: string; data: Buffer };

export type Lead = {
  id: string;
  createdAt: string;
  service: Service;
  venue: string;
  city: string;
  whatsapp: string;
  note: string;
  lang: string;
  source: string;
  files: LeadFile[];
};

export const MAX_FILES = 3;
export const MAX_TOTAL_BYTES = 4 * 1024 * 1024; // ліміт тіла запиту Vercel ~4.5 МБ
export const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "application/pdf"];

export function leadText(l: Lead): string {
  return [
    `🆕 Нова заявка ${l.id}`,
    `Послуга: ${SERVICE_NAMES[l.service]}`,
    `Заклад: ${l.venue}`,
    `Місто: ${l.city}`,
    `WhatsApp: ${l.whatsapp}`,
    l.note ? `Коментар: ${l.note}` : "",
    `Файлів: ${l.files.length}`,
    `Мова сайту: ${l.lang} · ${l.source}`,
    `Час: ${l.createdAt}`,
  ]
    .filter(Boolean)
    .join("\n");
}

type Notifier = { name: string; enabled: () => boolean; send: (l: Lead) => Promise<void> };

const telegram: Notifier = {
  name: "telegram",
  enabled: () => !!(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID),
  async send(l) {
    const base = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}`;
    const chat = process.env.TELEGRAM_CHAT_ID!;
    const wa = l.whatsapp.replace(/[^\d]/g, "");
    const r = await fetch(`${base}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chat,
        text: leadText(l),
        reply_markup: wa ? { inline_keyboard: [[{ text: "Написати у WhatsApp", url: `https://wa.me/${wa}` }]] } : undefined,
      }),
    });
    if (!r.ok) throw new Error(`telegram ${r.status}`);
    for (const f of l.files) {
      const fd = new FormData();
      fd.append("chat_id", chat);
      fd.append("caption", `${l.id} · ${l.venue}`);
      fd.append("document", new Blob([new Uint8Array(f.data)], { type: f.type }), f.name);
      await fetch(`${base}/sendDocument`, { method: "POST", body: fd });
    }
  },
};

const email: Notifier = {
  name: "email",
  enabled: () => !!(process.env.RESEND_API_KEY && process.env.LEAD_EMAIL_TO),
  async send(l) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_EMAIL_FROM || "KADEX <onboarding@resend.dev>",
        to: process.env.LEAD_EMAIL_TO!.split(",").map((s) => s.trim()),
        subject: `Заявка: ${SERVICE_NAMES[l.service]} · ${l.venue} (${l.city})`,
        text: leadText(l),
        attachments: l.files.map((f) => ({ filename: f.name, content: f.data.toString("base64") })),
      }),
    });
    if (!r.ok) throw new Error(`email ${r.status}`);
  },
};

const webhook: Notifier = {
  name: "webhook",
  enabled: () => !!process.env.LEAD_WEBHOOK_URL,
  async send(l) {
    const r = await fetch(process.env.LEAD_WEBHOOK_URL!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...l,
        serviceName: SERVICE_NAMES[l.service],
        files: l.files.map((f) => ({ name: f.name, type: f.type, base64: f.data.toString("base64") })),
      }),
    });
    if (!r.ok) throw new Error(`webhook ${r.status}`);
  },
};

export const notifiers: Notifier[] = [telegram, email, webhook];

/** Надсилає заявку в усі ввімкнені канали. true, якщо хоча б один спрацював. */
export async function deliverLead(l: Lead): Promise<{ delivered: boolean; configured: boolean }> {
  const active = notifiers.filter((n) => n.enabled());
  if (!active.length) return { delivered: false, configured: false };
  const results = await Promise.allSettled(active.map((n) => n.send(l)));
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[lead] ${active[i].name} failed`, l.id, r.reason);
  });
  return { delivered: results.some((r) => r.status === "fulfilled"), configured: true };
}
