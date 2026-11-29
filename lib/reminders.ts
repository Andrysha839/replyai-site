// Щоденні нагадування (викликає /api/cron/daily).
// Клієнтам нічого не шлемо автоматично (WhatsApp без згоди не можна, email не збираємо):
// Андрій отримує в Telegram готовий текст італійською і кнопку wa.me, одне натискання.
import { Client, clientUrl, euros, listClients, saveClient } from "./clients";
import { Button, esc, notifyAdmin } from "./telegram";

const DAY = 24 * 60 * 60 * 1000;
const MAX_REMINDERS = 3;

function daysSince(iso?: string) {
  return iso ? (Date.now() - new Date(iso).getTime()) / DAY : Infinity;
}

function lastActivity(c: Client) {
  return c.events.length ? c.events[c.events.length - 1].at : c.createdAt;
}

function waLink(c: Client, text: string): string | null {
  const num = (c.contact.whatsapp || c.venue.whatsapp || "").replace(/[^\d]/g, "");
  if (num.length < 8) return null;
  const full = num.startsWith("39") || num.length > 10 ? num : `39${num}`;
  return `https://wa.me/${full}?text=${encodeURIComponent(text)}`;
}

type Plan = { why: string; msg: string };

function planFor(c: Client): Plan | null {
  const url = clientUrl(c);
  const idle = daysSince(lastActivity(c));
  if (c.status === "awaiting_payment" && c.payment.amountCents && daysSince(c.approvedAt) >= 2) {
    return {
      why: `схвалив ${Math.floor(daysSince(c.approvedAt))} дн. тому, не оплатив ${euros(c.payment.amountCents)}`,
      msg: `Buongiorno! Il vostro menu digitale è pronto ✅ Per metterlo online manca solo il pagamento, potete farlo qui con la carta: ${url} Per qualsiasi domanda scrivetemi pure. Grazie!`,
    };
  }
  if (c.status === "review" && idle >= 3) {
    return {
      why: `превʼю чекає ${Math.floor(idle)} дн., клієнт не відповів`,
      msg: `Buongiorno! Avete avuto modo di vedere l'anteprima del menu? Se va bene basta approvarla qui, altrimenti scrivete cosa cambiare: ${url}`,
    };
  }
  if (c.status === "new" && c.files.length === 0 && idle >= 3) {
    return {
      why: `${Math.floor(idle)} дн. без фото меню`,
      msg: `Buongiorno! Per preparare il menu digitale ci serve solo una foto del menu attuale. Potete caricarla qui dal telefono, ci vuole un minuto: ${url}`,
    };
  }
  return null;
}

/** Повертає кількість надісланих нагадувань. */
export async function runClientReminders(): Promise<number> {
  const clients = await listClients(200);
  let sent = 0;
  for (const c of clients) {
    const plan = planFor(c);
    if (!plan) continue;
    const r = (c.reminders ||= {});
    if ((r.count || 0) >= MAX_REMINDERS || daysSince(r.lastPaymentReminderAt) < 3) continue;

    const wa = waLink(c, plan.msg);
    const buttons: Button[][] = [];
    if (wa) buttons.push([{ text: "Надіслати в WhatsApp", url: wa }]);
    buttons.push([{ text: "Відкрити пульт клієнта", url: clientUrl(c) }]);
    await notifyAdmin(
      `⏰ <b>${esc(c.venue.name || c.name)}</b>: ${esc(plan.why)}.\n\nТекст для клієнта:\n<code>${esc(plan.msg)}</code>` +
        (wa ? "" : "\n\n(Номера WhatsApp немає, скопіюй текст вручну.)"),
      buttons,
    );
    r.lastPaymentReminderAt = new Date().toISOString();
    r.count = (r.count || 0) + 1;
    await saveClient(c);
    sent++;
  }
  return sent;
}
