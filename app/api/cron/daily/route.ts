import { sendMessage, tgEnabled } from "@/lib/telegram";
import { summaryText } from "@/lib/leads";

// Vercel Cron (vercel.json) calls this daily; Vercel sends Authorization: Bearer <CRON_SECRET>.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("forbidden", { status: 403 });
  }
  if (tgEnabled()) await sendMessage(await summaryText());
  return Response.json({ ok: true });
}
