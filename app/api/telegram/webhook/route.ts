import { adminChatId, answerCallback, sendMessage } from "@/lib/telegram";
import { applyAction, latestLeads, leadKeyboard, PRODUCT_LABEL, renderLead, summaryText, type Action } from "@/lib/leads";
import { kv, kvEnabled } from "@/lib/kv";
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
  if (cmd === "/summary") {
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
