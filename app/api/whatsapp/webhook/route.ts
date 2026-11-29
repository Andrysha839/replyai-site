import { kv, kvEnabled } from "@/lib/kv";
import { handleWaMessage, type WaIncoming } from "@/lib/wa-shop";
import { verifySignature } from "@/lib/whatsapp";

// Meta → WhatsApp → Configuration → Webhook:
//   Callback URL https://kadex.vip/api/whatsapp/webhook, Verify token = WHATSAPP_VERIFY_TOKEN,
//   subscribe to the "messages" field.

/** Meta's one-time verification handshake. */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const token = process.env.WHATSAPP_VERIFY_TOKEN;
  if (token && q.get("hub.mode") === "subscribe" && q.get("hub.verify_token") === token) {
    return new Response(q.get("hub.challenge") ?? "", { status: 200 });
  }
  return new Response("forbidden", { status: 403 });
}

type Payload = {
  entry?: {
    changes?: {
      field?: string;
      value?: {
        contacts?: { wa_id: string; profile?: { name?: string } }[];
        messages?: WaIncoming[];
      };
    }[];
  }[];
};

export async function POST(req: Request) {
  const raw = await req.text();
  if (!verifySignature(raw, req.headers.get("x-hub-signature-256"))) {
    return new Response("bad signature", { status: 401 });
  }
  const body = JSON.parse(raw) as Payload;
  for (const entry of body.entry ?? []) {
    for (const change of entry.changes ?? []) {
      const v = change.value;
      for (const m of v?.messages ?? []) {
        // Meta retries deliveries: handle every message once.
        if (kvEnabled()) {
          const fresh = await kv("SET", `wamsg:${m.id}`, "1", "NX", "EX", 60 * 60 * 24);
          if (fresh === null) continue;
        }
        const name = v?.contacts?.find((c) => c.wa_id === m.from)?.profile?.name;
        try {
          await handleWaMessage(m, name);
        } catch (e) {
          console.error("whatsapp message failed", e);
        }
      }
      // Status updates (sent/delivered/read) are ignored.
    }
  }
  return Response.json({ ok: true });
}
