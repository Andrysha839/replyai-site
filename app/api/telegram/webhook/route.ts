import { adminChatId, answerCallback, esc, sendMessage } from "@/lib/telegram";
import { CLIENT_HELP, handleClientCallback, handleClientCommand } from "@/lib/bot-clients";
import { applyAction, latestLeads, leadKeyboard, PRODUCT_LABEL, renderLead, summaryText, type Action } from "@/lib/leads";

type Update = {
  message?: { chat: { id: number }; text?: string };
  callback_query?: { id: string; data?: string; message?: { chat: { id: number }; message_id: number } };
};

const HELP = [
  "<b>KADEX пульт</b>",
  "/leads — відкриті заявки й замовлення",
  "/summary — зведення за добу",
  "/help — ця довідка",
  "",
  "Нові заявки з сайту й оплати Stripe приходять сюди самі. Щоранку о 8:00 — зведення.",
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
    if (String(cq.message?.chat.id) !== admin) {
      await answerCallback(cq.id, "Немає доступу");
      return Response.json({ ok: true });
    }
    const clientToast = await handleClientCallback(cq.data || "", cq.message?.message_id);
    const [action, id] = (cq.data || "").split(":");
    const toast = clientToast ?? (id ? await applyAction(action as Action, id) : "?");
    await answerCallback(cq.id, toast);
    return Response.json({ ok: true });
  }

  const msg = update.message;
  if (!msg?.text) return Response.json({ ok: true });
  const chatId = String(msg.chat.id);
  const text = msg.text.trim();
  const cmd = text.split(/[\s@]/)[0].toLowerCase();
  const args = text.slice(text.split(/\s/)[0].length).trim();

  // Not the admin: only tell them their chat id (needed once for setup), nothing else.
  if (chatId !== admin) {
    if (cmd === "/start" || cmd === "/id") {
      await sendMessage(`Ваш chat id: <code>${esc(chatId)}</code>`, undefined, chatId);
    }
    return Response.json({ ok: true });
  }

  if (await handleClientCommand(cmd, args)) {
    // handled
  } else if (cmd === "/summary") {
    await sendMessage(await summaryText());
  } else if (cmd === "/leads") {
    const open = (await latestLeads(50)).filter((l) => ["new", "accepted", "invoiced", "paid"].includes(l.status));
    if (!open.length) await sendMessage("Відкритих заявок нема 👌");
    for (const l of open.slice(0, 10)) await sendMessage(renderLead(l), leadKeyboard(l));
    if (open.length > 10) await sendMessage(`…і ще ${open.length - 10}. Найстаріші: ${open.slice(10).map((l) => `#${l.id} ${PRODUCT_LABEL[l.product]}`).join(", ")}`);
  } else {
    await sendMessage(`${HELP}\n\n${CLIENT_HELP}`);
  }
  return Response.json({ ok: true });
}
