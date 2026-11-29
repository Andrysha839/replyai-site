// Мінімальний клієнт Stripe API через fetch (без SDK).
// STRIPE_SECRET_KEY: у превʼю лише тестовий ключ sk_test_..., live лише після «так» Андрія.

const KEY = process.env.STRIPE_SECRET_KEY;
export const stripeConfigured = Boolean(KEY);
export const stripeTestMode = Boolean(KEY?.startsWith("sk_test_") || KEY?.startsWith("rk_test_"));

function encode(obj: Record<string, unknown>, prefix = "", out: string[] = []): string[] {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === "object") encode(v as Record<string, unknown>, key, out);
    else out.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(v))}`);
  }
  return out;
}

export async function stripe<T = Record<string, unknown>>(
  method: "GET" | "POST",
  path: string,
  params?: Record<string, unknown>,
): Promise<T> {
  if (!KEY) throw new Error("STRIPE_SECRET_KEY is not set");
  const body = params ? encode(params).join("&") : undefined;
  const url = `https://api.stripe.com/v1${path}${method === "GET" && body ? `?${body}` : ""}`;
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${KEY}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: method === "POST" ? body : undefined,
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Stripe ${path}: ${data?.error?.message || res.status}`);
  return data as T;
}

export type CheckoutSession = {
  id: string;
  url: string | null;
  status: string;
  payment_status: "paid" | "unpaid" | "no_payment_required";
  client_reference_id: string | null;
  customer: string | null;
  subscription: string | null;
  amount_total: number | null;
  metadata: Record<string, string>;
};
