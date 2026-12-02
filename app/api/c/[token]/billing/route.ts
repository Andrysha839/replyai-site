import { NextResponse } from "next/server";
import { clientUrl } from "@/lib/clients";
import { clientFromParams } from "@/lib/portal";
import { stripe, stripeConfigured } from "@/lib/stripe";

// Stripe Customer Portal: клієнт сам змінює картку, бачить рахунки, скасовує підписку.
// Потрібно один раз увімкнути Customer Portal у Stripe → Settings → Billing → Customer portal.
export async function POST(_req: Request, { params }: { params: Promise<{ token: string }> }) {
  const r = await clientFromParams(params);
  if ("error" in r) return r.error;
  const c = r.client;
  const customer = c.payment.stripeCustomerId;
  if (!customer || !stripeConfigured) return NextResponse.json({ error: "no_customer" }, { status: 409 });
  try {
    const s = await stripe<{ url: string }>("POST", "/billing_portal/sessions", {
      customer,
      return_url: clientUrl(c),
    });
    return NextResponse.json({ url: s.url });
  } catch (e) {
    console.error("billing portal failed", e);
    return NextResponse.json({ error: "portal_failed" }, { status: 502 });
  }
}
