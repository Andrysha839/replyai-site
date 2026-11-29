import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getClientByToken, markPaid, toPublic } from "@/lib/clients";
import { CheckoutSession, stripe, stripeConfigured } from "@/lib/stripe";
import { notifyClientAction } from "@/lib/portal";
import { euros } from "@/lib/clients";
import Portal from "./Portal";

export const metadata: Metadata = {
  title: "KADEX Menu — Area cliente",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function ClientPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { token } = await params;
  let client = await getClientByToken(token);
  if (!client) notFound();

  // Повернення зі Stripe: перевіряємо сесію напряму (запасний варіант до webhook бота)
  const sp = await searchParams;
  const sessionId = typeof sp.session_id === "string" ? sp.session_id : undefined;
  if (sessionId && stripeConfigured && client.payment.status !== "paid") {
    try {
      const s = await stripe<CheckoutSession>("GET", `/checkout/sessions/${encodeURIComponent(sessionId)}`);
      if (s.client_reference_id === client.id && s.payment_status === "paid") {
        const updated = await markPaid(client.id, {
          sessionId: s.id,
          customerId: s.customer || undefined,
          subscriptionId: s.subscription || undefined,
          amountCents: s.amount_total || undefined,
        });
        if (updated) {
          client = updated;
          await notifyClientAction(client, "💶", `Оплатив ${euros(s.amount_total || undefined)}.`);
        }
      }
    } catch (e) {
      console.error("stripe session check failed", e);
    }
  }

  return <Portal token={token} client={toPublic(client)} justPaid={sp.paid === "1"} />;
}
