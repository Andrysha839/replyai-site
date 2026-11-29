import { sendMessage, tgEnabled } from "@/lib/telegram";
import { summaryText } from "@/lib/leads";
import { kvEnabled } from "@/lib/kv";
import { runClientReminders } from "@/lib/reminders";

// Vercel Cron (vercel.json) calls this daily; Vercel sends Authorization: Bearer <CRON_SECRET>.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("forbidden", { status: 403 });
  }
  if (tgEnabled()) await sendMessage(await summaryText());
  // Нагадування по клієнтах KADEX Menu (оплата, превʼю, фото меню)
  const reminders = tgEnabled() && kvEnabled() ? await runClientReminders() : 0;
  return Response.json({ ok: true, reminders });
}
