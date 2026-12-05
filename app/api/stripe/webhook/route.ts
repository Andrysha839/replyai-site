import { createHmac, timingSafeEqual } from "node:crypto";
import { recordPayment } from "@/lib/leads";
import { euros, getClient, markPaid } from "@/lib/clients";
import { notifyClientAction } from "@/lib/portal";

// Stripe → Developers → Webhooks → endpoint https://kadex.vip/api/stripe/webhook
// event: checkout.session.completed. Signing secret → STRIPE_WEBHOOK_SECRET.

function verify(payload: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = Number(parts.t);
  const sigs = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - t) > 600) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${payload}`).digest();
  return sigs.some((s) => {
    const b = Buffer.from(s, "hex");
    return b.length === expected.length && timingSafeEqual(b, expected);
  });
}

type Session = {
  id: string;
  client_reference_id?: string | null;
  amount_total?: number | null;
  currency?: string | null;
  payment_status?: string;
  customer?: string | null;
  subscription?: string | null;
  metadata?: Record<string, string> | null;
  custom_fields?: { key: string; text?: { value?: string | null } | null }[];
  customer_details?: { email?: string | null; name?: string | null; phone?: string | null } | null;
};

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const payload = await req.text();
  if (!secret || !verify(payload, req.headers.get("stripe-signature"), secret)) {
    return new Response("bad signature", { status: 400 });
  }
  const event = JSON.parse(payload) as { type: string; data: { object: Session } };
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const s = event.data.object;
    const paid = s.payment_status === "paid" || s.payment_status === "no_payment_required";
    if (paid && s.metadata?.kind === "client_portal" && s.metadata.client_id) {
      // Оплата з клієнтського пульта kadex.vip/c/<token>
      const before = await getClient(s.metadata.client_id);
      const c = await markPaid(s.metadata.client_id, {
        sessionId: s.id,
        customerId: s.customer || undefined,
        subscriptionId: s.subscription || undefined,
        amountCents: s.amount_total || undefined,
      });
      if (c && before?.payment.status !== "paid") {
        await notifyClientAction(c, "💶", `Оплатив ${euros(s.amount_total ?? undefined)}.`);
      }
    } else if (paid) {
      await recordPayment({
        sessionId: s.id,
        leadId: s.client_reference_id,
        amount: s.amount_total,
        currency: s.currency,
        email: s.customer_details?.email,
        name: s.customer_details?.name,
        phone: s.customer_details?.phone,
        business: s.custom_fields?.[0]?.text?.value, // єдине кастомне поле: назва закладу (ключ залежить від того, де створене)
        product: s.amount_total === 9900 || s.amount_total === 15000 ? "menu" : s.amount_total === 4900 ? "data" : "other",
      });
    }
  }
  if (event.type === "invoice.payment_failed") {
    // Підписка KADEX Menu (хостинг/підтримка): картка не пройшла
    const inv = event.data.object as unknown as {
      customer_email?: string | null;
      amount_due?: number;
      subscription_details?: { metadata?: Record<string, string> } | null;
      parent?: { subscription_details?: { metadata?: Record<string, string> } } | null;
    };
    const meta = inv.parent?.subscription_details?.metadata || inv.subscription_details?.metadata;
    const c = meta?.kind === "client_portal" && meta.client_id ? await getClient(meta.client_id) : null;
    if (c) {
      await notifyClientAction(c, "⚠️", `Не пройшла оплата підписки ${euros(inv.amount_due)}. Stripe сам повторить спробу й надішле клієнту лист.`);
    }
  }
  return Response.json({ received: true });
}
