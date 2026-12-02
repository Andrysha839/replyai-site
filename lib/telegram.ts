// Telegram Bot API helpers. Admin-only bot: messages go to TELEGRAM_CHAT_ID.
// Env: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, TELEGRAM_WEBHOOK_SECRET

export type Button = { text: string; callback_data?: string; url?: string; web_app?: { url: string } };
export type Keyboard = Button[][];

export const tgEnabled = () => Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
export const adminChatId = () => process.env.TELEGRAM_CHAT_ID || "";

export async function tg<T = unknown>(method: string, payload: Record<string, unknown>): Promise<T | null> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return null;
  let data: { ok: boolean; result?: T; description?: string };
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    data = await res.json();
  } catch (e) {
    console.error(`Telegram ${method} network error`, e);
    return null; // a Telegram outage must not break site forms or Stripe webhooks
  }
  if (!data.ok) {
    console.error(`Telegram ${method} failed: ${data.description}`);
    return null;
  }
  return data.result ?? null;
}

const markup = (keyboard?: Keyboard) =>
  keyboard && keyboard.length ? { inline_keyboard: keyboard } : { inline_keyboard: [] };

/** Escape text for Telegram HTML parse mode. */
export const esc = (s: unknown) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function sendMessage(text: string, keyboard?: Keyboard, chatId = adminChatId()) {
  if (!chatId) return null;
  return tg<{ message_id: number }>("sendMessage", {
    chat_id: chatId,
    text,
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
    reply_markup: markup(keyboard),
  });
}

/** Shortcut other parts of the site can use for any admin notification. */
export const notifyAdmin = (text: string, keyboard?: Keyboard) => sendMessage(text, keyboard);

export async function editMessage(messageId: number, text: string, keyboard?: Keyboard, chatId = adminChatId()) {
  return tg("editMessageText", {
    chat_id: chatId,
    message_id: messageId,
    text,
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
    reply_markup: markup(keyboard),
  });
}

/** Send a file: public URL (Telegram downloads it) or Blob from memory (form upload). */
export async function sendDocument(file: string | Blob, filename = "file", caption?: string, replyTo?: number) {
  if (typeof file === "string") {
    return tg("sendDocument", {
      chat_id: adminChatId(),
      document: file,
      caption,
      parse_mode: "HTML",
      ...(replyTo ? { reply_parameters: { message_id: replyTo, allow_sending_without_reply: true } } : {}),
    });
  }
  return sendDocumentFile(file, filename, caption, replyTo);
}

export async function answerCallback(id: string, text?: string) {
  return tg("answerCallbackQuery", { callback_query_id: id, text });
}

/** Send a file from memory (form upload) as multipart. */
export async function sendDocumentFile(file: Blob, filename: string, caption?: string, replyTo?: number) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = adminChatId();
  if (!token || !chatId) return null;
  const form = new FormData();
  form.append("chat_id", chatId);
  form.append("document", file, filename);
  if (caption) form.append("caption", caption);
  if (replyTo) form.append("reply_parameters", JSON.stringify({ message_id: replyTo, allow_sending_without_reply: true }));
  const res = await fetch(`https://api.telegram.org/bot${token}/sendDocument`, { method: "POST", body: form });
  const data = (await res.json()) as { ok: boolean; description?: string };
  if (!data.ok) console.error(`Telegram sendDocument failed: ${data.description}`);
  return data.ok;
}
