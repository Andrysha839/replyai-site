import { NextResponse } from "next/server";
import { addEvent, clientUrl, saveClient } from "@/lib/clients";
import { clientFromParams, notifyClientAction } from "@/lib/portal";
import { CheckoutSession, stripe, stripeConfigured } from "@/lib/stripe";

export async function POST(_req: Request, { params }: { params: Promise<{ token: string }> }) {
  const r = await clientFromParams(params);
  if ("error" in r) return r.error;
  const c = r.client;
  if (c.payment.status === "paid") return NextResponse.json({ error: "already_paid" }, { status: 409 });
  if (!c.payment.amountCents) return NextResponse.json({ error: "no_price" }, { status: 409 });
  if (!stripeConfigured) return NextResponse.json({ error: "stripe_off" }, { status: 503 });

  const venue = c.venue.name || c.name;
  const base = clientUrl(c);
  const meta = { kind: "client_portal", client_id: c.id };
  const items: Record<string, unknown> = {
    0: {
      quantity: 1,
      price_data: {
        currency: "eur",
        unit_amount: c.payment.amountCents,
        product_data: { name: `KADEX Menu — ${venue}`, description: "Menu digitale + QR + ordini WhatsApp" },
      },
    },
  };
  const monthly = c.payment.monthlyCents;
  if (monthly) {
    items[1] = {
      quantity: 1,
      price_data: {
        currency: "eur",
        unit_amount: monthly,
        recurring: { interval: "month" },
        product_data: { name: "KADEX Menu — hosting e assistenza" },
      },
    };
  }

  const session = await stripe<CheckoutSession>("POST", "/checkout/sessions", {
    mode: monthly ? "subscription" : "payment",
    line_items: items,
    allow_promotion_codes: true,
    client_reference_id: c.id,
    metadata: meta,
    ...(monthly ? { subscription_data: { metadata: meta } } : { payment_intent_data: { metadata: meta } }),
    locale: c.lang === "en" ? "en" : "it",
    success_url: `${base}?paid=1&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: base,
  });

  c.payment.status = "pending";
  c.payment.stripeSessionId = session.id;
  addEvent(c, "checkout_started");
  await saveClient(c);
  await notifyClientAction(c, "💳", "Відкрив сторінку оплати.");
  return NextResponse.json({ url: session.url });
}
