import { tg } from "@/lib/telegram";

// Open once in the browser after deploy:
//   https://kadex.vip/api/telegram/setup?secret=<TELEGRAM_WEBHOOK_SECRET>
// Points the bot's webhook to this site and sets the command menu.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (!secret || url.searchParams.get("secret") !== secret) return new Response("forbidden", { status: 403 });
  if (!process.env.TELEGRAM_BOT_TOKEN) return new Response("TELEGRAM_BOT_TOKEN is not set", { status: 500 });

  const hook = `${url.origin}/api/telegram/webhook`;
  const webhook = await tg("setWebhook", {
    url: hook,
    secret_token: secret,
    allowed_updates: ["message", "callback_query"],
    drop_pending_updates: true,
  });
  await tg("setMyCommands", {
    commands: [
      { command: "leads", description: "Відкриті заявки" },
      { command: "clients", description: "Клієнти Menu" },
      { command: "new", description: "Новий клієнт Menu" },
      { command: "summary", description: "Зведення за добу" },
      { command: "help", description: "Довідка" },
    ],
  });
  return Response.json({
    webhook: webhook ? `OK → ${hook}` : "failed (check token)",
    chatIdSet: Boolean(process.env.TELEGRAM_CHAT_ID),
    next: process.env.TELEGRAM_CHAT_ID ? "Напишіть боту /help" : "Напишіть боту /start, скопіюйте chat id у TELEGRAM_CHAT_ID і зробіть Redeploy",
  });
}
