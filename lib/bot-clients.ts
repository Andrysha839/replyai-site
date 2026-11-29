// Telegram commands for KADEX Menu clients (portal kadex.vip/c/<token>).
import { createClient, euros, listClients, setLiveUrl, setPreviewUrl, setPrice, setStatus, STATUS_ORDER, STATUS_UA, type Client } from "./clients";
import { getLead, saveLead, waNumber } from "./leads";
import { editMessage, esc, sendMessage, type Keyboard } from "./telegram";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://kadex.vip";
const portalUrl = (c: Client) => `${SITE}/c/${c.token}`;

function waInvite(c: Client) {
  const n = waNumber(c.contact.whatsapp || c.venue.whatsapp);
  if (!n) return null;
  const text =
    c.lang === "en"
      ? `Hello! Here is your personal KADEX page for the menu: ${portalUrl(c)}\nUpload the menu photos there and follow each step.`
      : `Buongiorno! Ecco la vostra pagina personale KADEX per il menu: ${portalUrl(c)}\nLì potete caricare le foto del menu e seguire ogni passaggio.`;
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
}

export function renderClient(c: Client) {
  return [
    `<b>${esc(c.name)}</b>${c.city ? `, ${esc(c.city)}` : ""} · <i>${esc(STATUS_UA[c.status])}</i>`,
    c.payment.amountCents != null && `💶 ${euros(c.payment.amountCents)}${c.payment.monthlyCents ? ` + ${euros(c.payment.monthlyCents)}/міс` : ""} · оплата: ${c.payment.status}`,
    c.files.length ? `📎 файлів: ${c.files.length}` : null,
    c.requests.filter((r) => !r.done).length ? `✏️ правок: ${c.requests.filter((r) => !r.done).length}` : null,
    c.previewUrl && `👀 <a href="${esc(c.previewUrl)}">превʼю</a>`,
    c.liveUrl && `🌐 <a href="${esc(c.liveUrl)}">онлайн</a>`,
    `🆔 <code>${c.id}</code>`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function clientKeyboard(c: Client): Keyboard {
  const i = STATUS_ORDER.indexOf(c.status);
  const next = STATUS_ORDER[i + 1];
  const wa = waInvite(c);
  return [
    [
      ...(i > 0 ? [{ text: `◀ ${STATUS_UA[STATUS_ORDER[i - 1]]}`, callback_data: `cs:${c.id}:${i - 1}` }] : []),
      ...(next ? [{ text: `▶ ${STATUS_UA[next]}`, callback_data: `cs:${c.id}:${i + 1}` }] : []),
    ],
    [{ text: "🔗 Пульт клієнта", url: portalUrl(c) }, ...(wa ? [{ text: "💬 WhatsApp", url: wa }] : [])],
  ];
}

export const CLIENT_HELP = [
  "<b>Клієнти Menu</b>",
  "/new Назва, місто, whatsapp — новий клієнт + посилання",
  "/clients — список зі статусами",
  "/price ID 190 19 — ціна (разово, щомісяця)",
  "/preview ID https://… — превʼю для клієнта",
  "/live ID https://… — меню онлайн",
].join("\n");

async function reply(c: Client | null, done: string) {
  if (!c) return sendMessage("Клієнта не знайдено. ID видно в /clients.");
  return sendMessage(`${done}\n\n${renderClient(c)}`, clientKeyboard(c));
}

/** Returns true if the command was handled. */
export async function handleClientCommand(cmd: string, args: string): Promise<boolean> {
  const [id, a, b] = args.split(/\s+/);
  switch (cmd) {
    case "/new": {
      const [name, city, whatsapp] = args.split(",").map((s) => s.trim());
      if (!name) {
        await sendMessage("Формат: /new Pizzeria Roma, Ostiglia, 3331234567");
        return true;
      }
      const { client } = await createClient({ name, city, whatsapp });
      await reply(client, `✅ Клієнта створено. Надішли йому посилання на пульт (кнопка WhatsApp нижче):\n${esc(portalUrl(client))}`);
      return true;
    }
    case "/clients": {
      const list = (await listClients(30)).filter((c) => c.status !== "live");
      if (!list.length) await sendMessage("Активних клієнтів нема. /new Назва — створити.");
      for (const c of list.slice(0, 10)) await sendMessage(renderClient(c), clientKeyboard(c));
      return true;
    }
    case "/price": {
      const one = Math.round(Number(a) * 100);
      if (!id || !one) {
        await sendMessage("Формат: /price ID 190 19");
        return true;
      }
      await reply(await setPrice(id, one, b ? Math.round(Number(b) * 100) : undefined), "💶 Ціну оновлено");
      return true;
    }
    case "/preview":
    case "/live": {
      if (!id || !a?.startsWith("http")) {
        await sendMessage(`Формат: ${cmd} ID https://…`);
        return true;
      }
      const c = cmd === "/preview" ? await setPreviewUrl(id, a) : await setLiveUrl(id, a);
      await reply(c, cmd === "/preview" ? "👀 Превʼю додано, клієнт бачить його в пульті" : "🌐 Меню онлайн");
      return true;
    }
  }
  return false;
}

/** Callback "cs:<id>:<statusIndex>" from client cards. Returns toast text. */
export async function handleClientCallback(data: string, messageId?: number): Promise<string | null> {
  const [kind, id, idx] = data.split(":");
  if (kind === "cl") return leadToClient(id);
  if (kind !== "cs") return null;
  const status = STATUS_ORDER[Number(idx)];
  if (!status) return "?";
  const c = await setStatus(id, status);
  if (!c) return "Клієнта не знайдено";
  if (messageId) await editMessage(messageId, renderClient(c), clientKeyboard(c));
  return STATUS_UA[status];
}

/** "cl:<leadId>": create a portal client from an accepted Menu lead. */
async function leadToClient(leadId: string): Promise<string> {
  const lead = await getLead(leadId);
  if (!lead) return "Заявку не знайдено";
  const { client } = await createClient({
    name: lead.business || lead.name || "Cliente",
    city: lead.city,
    whatsapp: lead.phone,
    lang: lead.lang === "en" ? "en" : "it",
  });
  lead.message = [lead.message, `пульт: ${client.id}`].filter(Boolean).join(" · ");
  await saveLead(lead);
  await reply(client, `✅ Пульт створено для #${lead.id}`);
  return "Пульт створено";
}
