import { createHmac, timingSafeEqual } from "node:crypto";
import { recordPayment } from "@/lib/leads";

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
    if (s.payment_status === "paid" || s.payment_status === "no_payment_required") {
      await recordPayment({
        sessionId: s.id,
        leadId: s.client_reference_id,
        amount: s.amount_total,
        currency: s.currency,
        email: s.customer_details?.email,
        name: s.customer_details?.name,
        phone: s.customer_details?.phone,
        product: s.amount_total === 4900 ? "data" : "other",
      });
    }
  }
  return Response.json({ received: true });
}
