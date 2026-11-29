// WhatsApp Cloud API (Meta) helpers. No SDK, plain Graph API calls.
// Env: WHATSAPP_TOKEN (system user token), WHATSAPP_PHONE_NUMBER_ID,
//      WHATSAPP_APP_SECRET (webhook signature), WHATSAPP_VERIFY_TOKEN (any string),
//      WHATSAPP_API_VERSION (optional, default v23.0)
import { createHmac, timingSafeEqual } from "node:crypto";

export const waEnabled = () => Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);

const api = () => `https://graph.facebook.com/${process.env.WHATSAPP_API_VERSION || "v23.0"}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`;

/** Cut to WhatsApp's per-field limits (counted in characters, emoji included). */
export const clip = (s: string, max: number) => {
  const chars = Array.from(s);
  return chars.length <= max ? s : chars.slice(0, max - 1).join("") + "…";
};

/** Telegram-style HTML (<b>) → WhatsApp markup (*bold*). */
export const toWa = (s: string) =>
  s.replace(/<\/?b>/g, "*").replace(/<\/?i>/g, "_").replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

export type WaButton = { id: string; title: string };
export type WaRow = { id: string; title: string; description?: string };

export type WaResult = { ok: boolean; error?: string };

async function send(to: string, body: Record<string, unknown>): Promise<WaResult> {
  if (!waEnabled()) return { ok: false, error: "WhatsApp не налаштовано" };
  const res = await fetch(api(), {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", recipient_type: "individual", to, ...body }),
    cache: "no-store",
  });
  if (res.ok) return { ok: true };
  const data = (await res.json().catch(() => ({}))) as { error?: { message?: string; code?: number } };
  const error = data.error?.code === 131047 ? "минуло 24 год від останнього повідомлення клієнта" : data.error?.message || String(res.status);
  console.error(`WhatsApp send failed: ${error}`);
  return { ok: false, error };
}

export const sendText = (to: string, text: string) =>
  send(to, { type: "text", text: { body: clip(text, 4096), preview_url: false } });

/** Up to 3 reply buttons. */
export const sendButtons = (to: string, text: string, buttons: WaButton[], footer?: string) =>
  send(to, {
    type: "interactive",
    interactive: {
      type: "button",
      body: { text: clip(text, 1024) },
      ...(footer ? { footer: { text: clip(footer, 60) } } : {}),
      action: { buttons: buttons.slice(0, 3).map((b) => ({ type: "reply", reply: { id: b.id, title: clip(b.title, 20) } })) },
    },
  });

/** List message: one button that opens up to 10 rows. */
export const sendList = (to: string, text: string, button: string, rows: WaRow[], section = "KADEX") =>
  send(to, {
    type: "interactive",
    interactive: {
      type: "list",
      body: { text: clip(text, 1024) },
      action: {
        button: clip(button, 20),
        sections: [
          {
            title: clip(section, 24),
            rows: rows.slice(0, 10).map((r) => ({
              id: r.id,
              title: clip(r.title, 24),
              ...(r.description ? { description: clip(r.description, 72) } : {}),
            })),
          },
        ],
      },
    },
  });

/** One link button (e.g. Stripe payment). */
export const sendLink = (to: string, text: string, label: string, url: string) =>
  send(to, {
    type: "interactive",
    interactive: { type: "cta_url", body: { text: clip(text, 1024) }, action: { name: "cta_url", parameters: { display_text: clip(label, 20), url } } },
  });

export async function markRead(messageId: string) {
  if (!waEnabled()) return;
  await fetch(api(), {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", status: "read", message_id: messageId }),
    cache: "no-store",
  }).catch(() => undefined);
}

/** Meta signs webhook bodies with the app secret: X-Hub-Signature-256: sha256=<hex>. */
export function verifySignature(payload: string, header: string | null) {
  const secret = process.env.WHATSAPP_APP_SECRET;
  if (!secret || !header?.startsWith("sha256=")) return false;
  const expected = createHmac("sha256", secret).update(payload).digest();
  const got = Buffer.from(header.slice(7), "hex");
  return got.length === expected.length && timingSafeEqual(got, expected);
}
