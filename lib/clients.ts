// Клієнти KADEX Menu: спільна схема для клієнтського пульта (kadex.vip/c/<token>)
// і Telegram-бота Андрія. Ключі в Redis:
//   client:{id}          -> JSON Client
//   clienttoken:{token}  -> id
//   clients (zset)       -> id, score = createdAt
import { randomBytes } from "crypto";
import { kvGet, kvJson, kvSet, kvSetJson, zadd, zrange } from "./kv";

export type ClientStatus =
  | "new" // чекаємо дані й фото меню
  | "in_progress" // меню отримано, Андрій робить
  | "review" // превʼю готове, клієнт дивиться
  | "changes" // клієнт попросив правки
  | "awaiting_payment" // клієнт схвалив, чекаємо оплату
  | "paid" // оплачено, Андрій публікує
  | "live"; // меню онлайн

export const STATUS_ORDER: ClientStatus[] = [
  "new",
  "in_progress",
  "review",
  "changes",
  "awaiting_payment",
  "paid",
  "live",
];

export const STATUS_UA: Record<ClientStatus, string> = {
  new: "чекаємо дані",
  in_progress: "в роботі",
  review: "превʼю у клієнта",
  changes: "правки",
  awaiting_payment: "чекаємо оплату",
  paid: "оплачено",
  live: "онлайн",
};

export type FileKind = "menu" | "logo" | "photo";

export type ClientFile = {
  id: string;
  kind: FileKind;
  pathname: string; // шлях у приватному Vercel Blob
  name: string;
  contentType: string;
  size: number;
  uploadedAt: string;
};

export type ChangeRequest = { id: string; text: string; at: string; done: boolean };

export type ClientEvent = { type: string; at: string; data?: Record<string, unknown> };

export type Client = {
  id: string;
  token: string;
  name: string;
  city?: string;
  lang: "it" | "en";
  status: ClientStatus;
  contact: { whatsapp?: string; email?: string; person?: string };
  venue: {
    name?: string;
    address?: string;
    hours?: string;
    whatsapp?: string;
    instagram?: string;
    notes?: string;
  };
  files: ClientFile[];
  requests: ChangeRequest[];
  previewUrl?: string; // посилання на превʼю меню, ставить Андрій
  liveUrl?: string; // фінальне посилання на меню
  menuStyle?: "trattoria" | "moderno" | "notte"; // обране клієнтом оформлення
  menuCheck?: { issues: { where: string; note: string }[]; verified: boolean; at: string }; // результат перевірки ШІ
  menuSlug?: string; // slug опублікованого меню (menu:{slug}), яке клієнт може редагувати сам
  payment: {
    amountCents?: number; // разова оплата, напр. 19000 = €190
    monthlyCents?: number; // підписка (хостинг/підтримка), напр. 1900 = €19/міс
    currency: "eur";
    status: "none" | "pending" | "paid";
    stripeSessionId?: string;
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
    paidAt?: string;
  };
  subscription?: { active: boolean; nextDueAt?: string };
  reminders?: { lastPaymentReminderAt?: string; count?: number };
  approvedAt?: string;
  events: ClientEvent[];
  createdAt: string;
  updatedAt: string;
};

/** Публічна частина, яку бачить клієнт у браузері (без внутрішніх полів). */
export type PublicClient = Omit<Client, "id" | "events" | "reminders" | "contact" | "token" | "files"> & {
  files: Omit<ClientFile, "pathname">[];
};

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.kadex.vip";

const newId = (bytes = 6) => randomBytes(bytes).toString("hex");
const now = () => new Date().toISOString();

export function clientUrl(c: Pick<Client, "token">): string {
  return `${SITE}/c/${c.token}`;
}

export function isValidToken(token: string): boolean {
  return /^[A-Za-z0-9_-]{24,64}$/.test(token);
}

export async function getClient(id: string): Promise<Client | null> {
  return kvJson<Client>(`client:${id}`);
}

export async function getClientByToken(token: string): Promise<Client | null> {
  if (!isValidToken(token)) return null;
  const id = await kvGet(`clienttoken:${token}`);
  return id ? getClient(id) : null;
}

export async function saveClient(c: Client): Promise<Client> {
  c.updatedAt = now();
  if (c.events.length > 200) c.events = c.events.slice(-200);
  await kvSetJson(`client:${c.id}`, c);
  return c;
}

export async function listClients(limit = 50): Promise<Client[]> {
  const ids = await zrange("clients", 0, limit - 1, true);
  const all = await Promise.all(ids.map(getClient));
  return all.filter((c): c is Client => Boolean(c));
}

/** Створює клієнта й повертає особисте посилання (для бота: /new Назва). */
export async function createClient(input: {
  name: string;
  city?: string;
  lang?: "it" | "en";
  whatsapp?: string;
  amountCents?: number;
  monthlyCents?: number;
}): Promise<{ client: Client; url: string }> {
  const ts = now();
  const c: Client = {
    id: newId(),
    token: randomBytes(18).toString("base64url"), // 24 символи, ~144 біти
    name: input.name.trim(),
    city: input.city?.trim() || undefined,
    lang: input.lang || "it",
    status: "new",
    contact: { whatsapp: input.whatsapp },
    venue: { name: input.name.trim(), whatsapp: input.whatsapp },
    files: [],
    requests: [],
    payment: {
      currency: "eur",
      status: "none",
      amountCents: input.amountCents,
      monthlyCents: input.monthlyCents,
    },
    events: [{ type: "created", at: ts }],
    createdAt: ts,
    updatedAt: ts,
  };
  await kvSetJson(`client:${c.id}`, c);
  await kvSet(`clienttoken:${c.token}`, c.id);
  await zadd("clients", Date.now(), c.id);
  return { client: c, url: clientUrl(c) };
}

async function mutate(id: string, fn: (c: Client) => void): Promise<Client | null> {
  const c = await getClient(id);
  if (!c) return null;
  fn(c);
  return saveClient(c);
}

export function addEvent(c: Client, type: string, data?: Record<string, unknown>) {
  c.events.push({ type, at: now(), data });
}

// ---------- дії Андрія (бот) ----------

export const setStatus = (id: string, status: ClientStatus) =>
  mutate(id, (c) => {
    c.status = status;
    addEvent(c, "status", { status });
  });

/** Ставить посилання на превʼю й переводить клієнта в «review». */
export const setPreviewUrl = (id: string, url: string) =>
  mutate(id, (c) => {
    c.previewUrl = url;
    c.status = "review";
    addEvent(c, "preview", { url });
  });

/** slug меню з liveUrl виду https://kadex.vip/m/<slug>, якщо menuSlug не задано. */
export function menuSlugOf(c: Pick<Client, "menuSlug" | "liveUrl">): string | undefined {
  if (c.menuSlug) return c.menuSlug;
  const m = c.liveUrl?.match(/\/m\/([a-z0-9-]{3,60})(?:[/?#]|$)/);
  return m?.[1];
}

export const setLiveUrl = (id: string, url: string) =>
  mutate(id, (c) => {
    c.liveUrl = url;
    c.menuSlug = menuSlugOf({ liveUrl: url }) ?? c.menuSlug;
    c.status = "live";
    addEvent(c, "live", { url });
  });

/** Ціна в центах: setPrice(id, 19000, 1900) = €190 разово + €19/міс. */
export const setPrice = (id: string, amountCents: number, monthlyCents?: number) =>
  mutate(id, (c) => {
    c.payment.amountCents = amountCents;
    c.payment.monthlyCents = monthlyCents || undefined;
    addEvent(c, "price", { amountCents, monthlyCents });
  });

export const markRequestDone = (id: string, requestId: string) =>
  mutate(id, (c) => {
    const r = c.requests.find((x) => x.id === requestId);
    if (r) r.done = true;
    addEvent(c, "request_done", { requestId });
  });

/** Викликає Stripe webhook (або повернення з оплати). Ідемпотентно. */
export const markPaid = (
  id: string,
  info: { sessionId?: string; customerId?: string; subscriptionId?: string; amountCents?: number } = {},
) =>
  mutate(id, (c) => {
    if (c.payment.status === "paid") return;
    c.payment.status = "paid";
    c.payment.paidAt = now();
    if (info.sessionId) c.payment.stripeSessionId = info.sessionId;
    if (info.customerId) c.payment.stripeCustomerId = info.customerId;
    if (info.subscriptionId) {
      c.payment.stripeSubscriptionId = info.subscriptionId;
      c.subscription = { active: true };
    }
    if (c.status === "awaiting_payment" || c.status === "review" || c.status === "changes") c.status = "paid";
    addEvent(c, "paid", { amountCents: info.amountCents });
  });

// ---------- публічне представлення ----------

export function toPublic(c: Client): PublicClient {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { id, events, reminders, contact, token, files, ...rest } = c;
  return {
    ...rest,
    menuSlug: menuSlugOf(c),
    files: files.map(({ pathname, ...f }) => f), // eslint-disable-line @typescript-eslint/no-unused-vars
  };
}

export function euros(cents?: number): string {
  if (cents == null) return "";
  const v = cents / 100;
  return `€${Number.isInteger(v) ? v : v.toFixed(2)}`;
}
