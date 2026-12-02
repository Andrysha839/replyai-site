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
  // Public menu for everyone; admin menu only in the admin chat.
  await tg("setMyCommands", { commands: [{ command: "start", description: "KADEX products" }] });
  const admin = process.env.TELEGRAM_CHAT_ID;
  if (admin) {
    await tg("setMyCommands", {
      scope: { type: "chat", chat_id: admin },
      commands: [
        { command: "leads", description: "Відкриті заявки" },
        { command: "summary", description: "Зведення за добу" },
        { command: "shop", description: "Каталог як у клієнтів" },
        { command: "help", description: "Довідка" },
      ],
    });
  }
  // Mini App: the bot's menu button opens the KADEX app (kadex.vip/tg) for everyone.
  await tg("setChatMenuButton", { menu_button: { type: "web_app", text: "KADEX", web_app: { url: `${url.origin}/tg` } } });
  await tg("setMyDescription", {
    description: "KADEX: digital menus for restaurants, Google Business profiles, B2B company databases. Browse, buy or send a request right here.",
  });
  await tg("setMyShortDescription", { short_description: "KADEX products: browse, buy, ask. kadex.vip" });
  return Response.json({
    webhook: webhook ? `OK → ${hook}` : "failed (check token)",
    chatIdSet: Boolean(process.env.TELEGRAM_CHAT_ID),
    next: process.env.TELEGRAM_CHAT_ID ? "Напишіть боту /help. Якщо змінювали TELEGRAM_CHAT_ID, відкрийте цю сторінку ще раз." : "Напишіть боту /id, скопіюйте chat id у TELEGRAM_CHAT_ID, Redeploy і відкрийте цю сторінку ще раз",
  });
}
