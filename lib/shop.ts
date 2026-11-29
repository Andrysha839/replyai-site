// Public side of the KADEX bot: anyone can browse products, buy via Stripe or leave a request.
import { addEvent, clientUrl, createClient, saveClient } from "./clients";
import { kv, kvEnabled } from "./kv";
import { notifyNewLead, paymentUrl, saveLead, type Lead, type Product } from "./leads";
import { esc, notifyAdmin, sendMessage, tg, type Keyboard } from "./telegram";

export type Lang = "en" | "uk" | "it" | "pl";
export const pickLang = (code?: string): Lang => {
  const c = (code || "").slice(0, 2).toLowerCase();
  return c === "uk" || c === "it" || c === "pl" ? c : "en";
};

type Item = {
  key: string;
  product: Product;
  price: Record<Lang, string>;
  title: Record<Lang, string>;
  text: Record<Lang, string>;
  buy?: boolean; // has a Stripe Payment Link
  soon?: boolean;
};

const ITEMS: Item[] = [
  {
    key: "menu",
    product: "menu",
    title: { en: "🍕 KADEX Menu", uk: "🍕 KADEX Menu", it: "🍕 KADEX Menu", pl: "🍕 KADEX Menu" },
    price: {
      en: "From €150 one-off · hosting from €15/month",
      uk: "Від €150 разово · хостинг від €15/міс",
      it: "Da 150 € una tantum · hosting da 15 €/mese",
      pl: "Od 150 € jednorazowo · hosting od 15 €/mies.",
    },
    text: {
      en: "Digital menu for restaurants, pizzerias and cafés. Guests scan a QR code, choose from their phone and the order arrives on your WhatsApp already written out. Set up for you, Italian and English.",
      uk: "Онлайн-меню для ресторанів, піцерій і кафе. Гість сканує QR, обирає з телефона, а замовлення приходить вам у WhatsApp уже готовим текстом. Налаштовуємо під ключ.",
      it: "Menu digitale per ristoranti, pizzerie e bar. Il cliente scansiona il QR, sceglie dal telefono e l'ordine vi arriva su WhatsApp già scritto. Lo prepariamo noi, in italiano e inglese.",
      pl: "Menu online dla restauracji, pizzerii i kawiarni. Gość skanuje kod QR, wybiera w telefonie, a zamówienie przychodzi na Twój WhatsApp jako gotowa wiadomość. Konfigurujemy za Ciebie.",
    },
  },
  {
    key: "google",
    product: "google",
    title: { en: "📍 Google Business Profile", uk: "📍 Профіль у Google", it: "📍 Profilo Google", pl: "📍 Profil firmy w Google" },
    price: { en: "Price on request", uk: "Ціна за запитом", it: "Prezzo su richiesta", pl: "Cena na zapytanie" },
    text: {
      en: "We set up or fix your Google Maps business profile: hours, photos, menu link, contacts, so customers find you and call.",
      uk: "Налаштуємо або виправимо профіль компанії в Google Maps: години, фото, меню, контакти, щоб клієнти вас знаходили й дзвонили.",
      it: "Creiamo o sistemiamo la vostra scheda su Google Maps: orari, foto, link al menu, contatti, così i clienti vi trovano e chiamano.",
      pl: "Założymy lub poprawimy profil firmy w Mapach Google: godziny, zdjęcia, menu, kontakt, żeby klienci Cię znajdowali.",
    },
  },
  {
    key: "data",
    product: "data",
    buy: true,
    title: { en: "📊 Poland Logistics Database", uk: "📊 База логістики Польщі", it: "📊 Database logistica Polonia", pl: "📊 Baza firm logistycznych w Polsce" },
    price: { en: "€49 · 250 companies", uk: "€49 · 250 компаній", it: "49 € · 250 aziende", pl: "49 € · 250 firm" },
    text: {
      en: "250 transport, forwarding and warehousing companies across Poland. Fields: company, phone, website, category, city, address. Spreadsheet delivered within 24 h after payment.",
      uk: "250 транспортних, експедиторських і складських компаній по всій Польщі. Поля: компанія, телефон, сайт, категорія, місто, адреса. Таблицю надсилаємо протягом 24 год після оплати.",
      it: "250 aziende di trasporto, spedizioni e magazzini in Polonia. Campi: azienda, telefono, sito, categoria, città, indirizzo. Foglio inviato entro 24 h dal pagamento.",
      pl: "250 firm transportowych, spedycyjnych i magazynowych w całej Polsce. Pola: firma, telefon, strona, kategoria, miasto, adres. Arkusz w ciągu 24 h od płatności.",
    },
  },
  {
    key: "custom",
    product: "data",
    title: { en: "🗂 Custom B2B database", uk: "🗂 База під замовлення", it: "🗂 Database B2B su misura", pl: "🗂 Baza B2B na zamówienie" },
    price: { en: "Price on request", uk: "Ціна за запитом", it: "Prezzo su richiesta", pl: "Cena na zapytanie" },
    text: {
      en: "Another country or industry? Tell us what you need. We confirm what can be collected, the price and timeline before any work starts.",
      uk: "Інша країна чи галузь? Напишіть, що потрібно. Ми підтвердимо, що можна зібрати, ціну й терміни до початку роботи.",
      it: "Un altro paese o settore? Diteci cosa vi serve. Confermiamo cosa si può raccogliere, prezzo e tempi prima di iniziare.",
      pl: "Inny kraj lub branża? Napisz, czego potrzebujesz. Potwierdzimy zakres, cenę i termin przed rozpoczęciem.",
    },
  },
  {
    key: "replyai",
    product: "replyai",
    soon: true,
    title: { en: "🤖 ReplyAI", uk: "🤖 ReplyAI", it: "🤖 ReplyAI", pl: "🤖 ReplyAI" },
    price: { en: "Coming soon", uk: "Скоро", it: "In arrivo", pl: "Wkrótce" },
    text: {
      en: "Instagram auto-replies for small businesses: prices, hours, availability answered while you are busy. In development.",
      uk: "Автовідповіді в Instagram для малого бізнесу: ціни, години, наявність, поки ви зайняті. У розробці.",
      it: "Risposte automatiche su Instagram per piccole attività: prezzi, orari, disponibilità mentre siete occupati. In sviluppo.",
      pl: "Automatyczne odpowiedzi na Instagramie dla małych firm: ceny, godziny, dostępność. W przygotowaniu.",
    },
  },
  {
    key: "turniflow",
    product: "turniflow",
    soon: true,
    title: { en: "🗓 TurniFlow", uk: "🗓 TurniFlow", it: "🗓 TurniFlow", pl: "🗓 TurniFlow" },
    price: { en: "Coming soon", uk: "Скоро", it: "In arrivo", pl: "Wkrótce" },
    text: {
      en: "Shift schedules for small teams: monthly plan, shift swaps and day-off requests from the phone. In development.",
      uk: "Графіки змін для малих команд: план на місяць, обмін змінами й вихідні з телефона. У розробці.",
      it: "Turni per piccoli team: piano mensile, cambi turno e richieste di ferie dal telefono. In sviluppo.",
      pl: "Grafiki zmian dla małych zespołów: plan miesięczny, zamiany i wolne z telefonu. W przygotowaniu.",
    },
  },
];

const T = {
  welcome: {
    en: "Hi! This is <b>KADEX</b>: practical tools for small businesses. Pick a product to see details, buy or send a request.",
    uk: "Вітаємо! Це <b>KADEX</b>: практичні інструменти для малого бізнесу. Оберіть продукт, щоб побачити деталі, купити чи залишити заявку.",
    it: "Ciao! Questo è <b>KADEX</b>: strumenti pratici per piccole attività. Scegli un prodotto per vedere i dettagli, acquistare o inviare una richiesta.",
    pl: "Cześć! To <b>KADEX</b>: praktyczne narzędzia dla małych firm. Wybierz produkt, aby zobaczyć szczegóły, kupić lub wysłać zapytanie.",
  },
  about: {
    en: "<b>About KADEX</b>\nKADEX is a small independent brand of practical tools for small businesses: digital menus for restaurants, Google Business profiles and B2B company databases. Clear prices upfront, honest about what is ready and what is still in development. We work with clients in any country.",
    uk: "<b>Про KADEX</b>\nKADEX — невеликий незалежний бренд практичних інструментів для малого бізнесу: онлайн-меню для ресторанів, профілі в Google і B2B-бази компаній. Чесні ціни наперед і чесно про те, що вже готове, а що ще в розробці. Працюємо з клієнтами з будь-якої країни.",
    it: "<b>Chi è KADEX</b>\nKADEX è un piccolo marchio indipendente di strumenti pratici per piccole attività: menu digitali per ristoranti, profili Google e database di aziende B2B. Prezzi chiari subito e onestà su cosa è pronto e cosa è in sviluppo. Lavoriamo con clienti in ogni paese.",
    pl: "<b>O KADEX</b>\nKADEX to mała niezależna marka praktycznych narzędzi dla małych firm: menu online dla restauracji, profile firm w Google i bazy firm B2B. Jasne ceny z góry i uczciwie o tym, co gotowe, a co w przygotowaniu. Pracujemy z klientami z każdego kraju.",
  },
  demo: { en: "🎨 Get a free demo", uk: "🎨 Отримати безкоштовне демо", it: "🎨 Demo gratuita", pl: "🎨 Darmowe demo" },
  demoText: {
    en: "Here is your personal KADEX page. Upload photos or a PDF of your menu there and fill in the venue details. Within 24 h you'll get a demo of your menu (with a watermark) to review. Up to 2 rounds of changes, then you approve and pay. The page is private, don't share the link.",
    uk: "Ось ваша особиста сторінка KADEX. Завантажте туди фото або PDF меню й дані закладу. Протягом 24 год отримаєте демо вашого меню (з водяним знаком) на перегляд. До 2 раундів правок, потім підтвердження й оплата. Сторінка приватна, не діліться посиланням.",
    it: "Ecco la vostra pagina personale KADEX. Caricate foto o PDF del menu e i dati del locale. Entro 24 h riceverete una demo del vostro menu (con filigrana) da controllare. Fino a 2 giri di modifiche, poi approvate e pagate. La pagina è privata, non condividete il link.",
    pl: "Oto Twoja prywatna strona KADEX. Wgraj zdjęcia lub PDF menu i dane lokalu. W ciągu 24 h dostaniesz demo menu (ze znakiem wodnym) do sprawdzenia. Do 2 rund poprawek, potem akceptacja i płatność. Strona jest prywatna, nie udostępniaj linku.",
  },
  openPage: { en: "📂 Open my page", uk: "📂 Відкрити мою сторінку", it: "📂 Apri la mia pagina", pl: "📂 Otwórz moją stronę" },
  products: { en: "🛍 Products", uk: "🛍 Продукти", it: "🛍 Prodotti", pl: "🛍 Produkty" },
  aboutBtn: { en: "ℹ️ About us", uk: "ℹ️ Про нас", it: "ℹ️ Chi siamo", pl: "ℹ️ O nas" },
  check: { en: "🔍 Free profile check", uk: "🔍 Безкоштовна перевірка профілю", it: "🔍 Verifica gratuita del profilo", pl: "🔍 Darmowa analiza profilu" },
  buy: { en: "💳 Buy", uk: "💳 Купити", it: "💳 Acquista", pl: "💳 Kup" },
  pay: { en: "💳 Pay securely (Stripe)", uk: "💳 Оплатити (Stripe)", it: "💳 Paga in sicurezza (Stripe)", pl: "💳 Zapłać bezpiecznie (Stripe)" },
  request: { en: "✉️ Send a request", uk: "✉️ Залишити заявку", it: "✉️ Invia richiesta", pl: "✉️ Wyślij zapytanie" },
  sample: { en: "🎁 Free sample (25 rows)", uk: "🎁 Безкоштовний зразок (25 рядків)", it: "🎁 Campione gratuito (25 righe)", pl: "🎁 Darmowa próbka (25 wierszy)" },
  notify: { en: "🔔 Notify me", uk: "🔔 Повідомити про запуск", it: "🔔 Avvisami", pl: "🔔 Powiadom mnie" },
  back: { en: "← All products", uk: "← Усі продукти", it: "← Tutti i prodotti", pl: "← Wszystkie produkty" },
  site: { en: "🌐 kadex.vip", uk: "🌐 kadex.vip", it: "🌐 kadex.vip", pl: "🌐 kadex.vip" },
  payText: {
    en: "Here is your payment link. Enter the email where we should send the spreadsheet. You'll get a confirmation here once the payment arrives.",
    uk: "Ось посилання на оплату. Вкажіть email, куди надіслати таблицю. Щойно оплата пройде, тут прийде підтвердження.",
    it: "Ecco il link di pagamento. Inserite l'email a cui inviare il foglio. Qui riceverete la conferma appena arriva il pagamento.",
    pl: "Oto link do płatności. Podaj email, na który wyślemy arkusz. Potwierdzenie przyjdzie tutaj po zaksięgowaniu płatności.",
  },
  ask: {
    en: "Send your contact (button below) or type your WhatsApp / email and a short note in one message: business name, city, what you need.",
    uk: "Надішліть контакт (кнопка нижче) або напишіть одним повідомленням WhatsApp / email і коротко: назва бізнесу, місто, що потрібно.",
    it: "Inviate il contatto (pulsante sotto) oppure scrivete in un messaggio WhatsApp / email e una breve nota: nome attività, città, cosa vi serve.",
    pl: "Wyślij kontakt (przycisk poniżej) albo napisz w jednej wiadomości WhatsApp / email i krótko: nazwa firmy, miasto, czego potrzebujesz.",
  },
  shareContact: { en: "📱 Share my contact", uk: "📱 Надіслати контакт", it: "📱 Invia il mio contatto", pl: "📱 Udostępnij kontakt" },
  thanks: {
    en: "Thank you! We got your request and will reply within a day.",
    uk: "Дякуємо! Заявку отримали, відповімо протягом доби.",
    it: "Grazie! Abbiamo ricevuto la richiesta e rispondiamo entro un giorno.",
    pl: "Dziękujemy! Otrzymaliśmy zapytanie i odpowiemy w ciągu doby.",
  },
  paid: {
    en: "✅ Payment received, thank you! We'll get back to you shortly.",
    uk: "✅ Оплату отримано, дякуємо! Скоро звʼяжемося.",
    it: "✅ Pagamento ricevuto, grazie! Vi ricontattiamo a breve.",
    pl: "✅ Płatność otrzymana, dziękujemy! Wkrótce się odezwiemy.",
  },
  paidData: {
    en: "✅ Payment received, thank you! The spreadsheet will arrive at your email within 24 h.",
    uk: "✅ Оплату отримано, дякуємо! Таблиця прийде на ваш email протягом 24 год.",
    it: "✅ Pagamento ricevuto, grazie! Il foglio arriverà alla vostra email entro 24 h.",
    pl: "✅ Płatność otrzymana, dziękujemy! Arkusz przyjdzie na Twój email w ciągu 24 h.",
  },
} satisfies Record<string, Record<Lang, string>>;

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://kadex.vip";

export type From = { id: number; first_name?: string; last_name?: string; username?: string; language_code?: string };

const catalogKeyboard = (l: Lang): Keyboard => [
  ...ITEMS.map((it) => [{ text: `${it.title[l]} · ${it.price[l].split(" · ")[0]}`, callback_data: `sp:${it.key}` }]),
  [{ text: T.aboutBtn[l], callback_data: "sa" }],
];

const startKeyboard = (l: Lang): Keyboard => [
  [{ text: T.products[l], callback_data: "sc" }],
  [{ text: T.site[l], url: SITE }],
];

/** /start: about us + Products button. */
export async function sendStart(chatId: string, l: Lang) {
  return sendMessage(T.about[l], startKeyboard(l), chatId);
}

export async function sendCatalog(chatId: string, l: Lang, editId?: number) {
  if (editId) {
    return tg("editMessageText", { chat_id: chatId, message_id: editId, text: T.welcome[l], parse_mode: "HTML", reply_markup: { inline_keyboard: catalogKeyboard(l) } });
  }
  return sendMessage(T.welcome[l], catalogKeyboard(l), chatId);
}

function productKeyboard(it: Item, l: Lang): Keyboard {
  const rows: Keyboard = [];
  if (it.buy) rows.push([{ text: `${T.buy[l]} · ${it.price[l].split(" · ")[0]}`, callback_data: `sb:${it.key}` }]);
  if (it.key === "data") rows.push([{ text: T.sample[l], callback_data: `sr:sample` }]);
  if (it.key === "menu") rows.push([{ text: T.demo[l], callback_data: "sd:menu" }]);
  else if (!it.buy) rows.push([{ text: it.soon ? T.notify[l] : it.key === "google" ? T.check[l] : T.request[l], callback_data: `sr:${it.key}` }]);
  rows.push([{ text: T.back[l], callback_data: "sc" }]);
  return rows;
}

const tgName = (f: From) => [f.first_name, f.last_name].filter(Boolean).join(" ") || f.username || "Telegram";

/** Public callbacks: sc (catalog), sp:<key> (product), sb:<key> (buy), sr:<key> (request). */
export async function handleShopCallback(data: string, chatId: string, messageId: number, from: From): Promise<string | null> {
  const [kind, key] = data.split(":");
  const l = pickLang(from.language_code);
  if (kind === "sa") {
    await tg("editMessageText", { chat_id: chatId, message_id: messageId, text: T.about[l], parse_mode: "HTML", reply_markup: { inline_keyboard: startKeyboard(l) } });
    return "";
  }
  if (kind === "sc") {
    await sendCatalog(chatId, l, messageId);
    return "";
  }
  const it = ITEMS.find((i) => i.key === key);
  if (kind === "sp" && it) {
    const text = `<b>${esc(it.title[l])}</b>\n<i>${esc(it.price[l])}</i>\n\n${esc(it.text[l])}`;
    await tg("editMessageText", { chat_id: chatId, message_id: messageId, text, parse_mode: "HTML", reply_markup: { inline_keyboard: productKeyboard(it, l) } });
    return "";
  }
  if (kind === "sb" && it?.buy) {
    const now = new Date().toISOString();
    const lead: Lead = {
      id: Math.random().toString(36).slice(2, 10),
      createdAt: now,
      updatedAt: now,
      status: "invoiced",
      product: it.product,
      source: "telegram",
      name: tgName(from),
      tgChatId: Number(chatId),
      tgUsername: from.username,
      lang: l,
    };
    const url = paymentUrl(lead);
    if (!url) return "Not available";
    lead.invoiceUrl = url;
    if (kvEnabled()) await saveLead(lead); // admin gets the card when Stripe confirms payment
    await sendMessage(T.payText[l], [[{ text: T.pay[l], url }]], chatId);
    return "";
  }
  if (kind === "sd") {
    if (!kvEnabled()) return "Not available";
    // One portal per Telegram user: reuse if it already exists.
    const existing = await kv<string>("GET", `tgclient:${chatId}`);
    let url: string;
    let clientId: string;
    if (existing) {
      const [id, token] = existing.split(":");
      clientId = id;
      url = clientUrl({ token });
    } else {
      const { client, url: u } = await createClient({ name: tgName(from), lang: l === "it" ? "it" : "en" });
      addEvent(client, "telegram", { chatId: Number(chatId), username: from.username });
      await saveClient(client);
      await kv("SET", `tgclient:${chatId}`, `${client.id}:${client.token}`);
      await kv("SET", `clienttg:${client.id}`, chatId);
      clientId = client.id;
      url = u;
      await notifyAdmin(
        `🎨 <b>Демо-запит з Telegram</b> · KADEX Menu\n👤 ${esc(tgName(from))}${from.username ? ` @${esc(from.username)}` : ""}\n🆔 <code>${clientId}</code>`,
        [[{ text: "🔗 Пульт клієнта", url }, ...(from.username ? [{ text: "✈️ Telegram", url: `https://t.me/${from.username}` }] : [])]],
      );
    }
    await sendMessage(T.demoText[l], [[{ text: T.openPage[l], url }]], chatId);
    return "";
  }
  if (kind === "sr") {
    const product = key === "sample" ? "data:sample" : key;
    if (kvEnabled()) await kv("SET", `tgask:${chatId}`, product, "EX", 3600);
    await tg("sendMessage", {
      chat_id: chatId,
      text: T.ask[l],
      reply_markup: { keyboard: [[{ text: T.shareContact[l], request_contact: true }]], resize_keyboard: true, one_time_keyboard: true },
    });
    return "";
  }
  return null;
}

type InMsg = { text?: string; contact?: { phone_number: string; first_name?: string } };

/** Free text / shared contact from a customer: becomes a lead for the item they asked about. */
export async function handleCustomerMessage(msg: InMsg, chatId: string, from: From) {
  const l = pickLang(from.language_code);
  const pending = kvEnabled() ? await kv<string>("GET", `tgask:${chatId}`) : null;
  if (!pending && !msg.contact) {
    // Not answering a request prompt: just show the catalog again.
    await sendCatalog(chatId, l);
    return;
  }
  const [key, extra] = (pending || "other").split(":");
  const it = ITEMS.find((i) => i.key === key);
  const product: Product = it?.product ?? "other";
  const note = [
    extra === "sample" && "Free sample request",
    key === "custom" && "Custom database",
    it?.soon && "Notify at launch",
    key === "google" && "Free profile check",
    msg.text,
  ]
    .filter(Boolean)
    .join(" · ");
  const emailMatch = msg.text?.match(/[\w.+-]+@[\w-]+\.[\w.]+/);
  const phoneMatch = msg.text?.match(/\+?\d[\d\s-]{7,}\d/);
  await notifyNewLead({
    product,
    source: "telegram",
    name: tgName(from),
    phone: msg.contact?.phone_number || phoneMatch?.[0],
    email: emailMatch?.[0],
    message: note || undefined,
    lang: l,
    tgChatId: Number(chatId),
    tgUsername: from.username,
  });
  if (kvEnabled()) await kv("DEL", `tgask:${chatId}`);
  await tg("sendMessage", { chat_id: chatId, text: T.thanks[l], reply_markup: { remove_keyboard: true } });
}

/** Tell the customer in Telegram that their payment arrived. */
export async function notifyCustomerPaid(lead: Lead) {
  if (!lead.tgChatId) return;
  const l = pickLang(lead.lang);
  await sendMessage(lead.product === "data" ? T.paidData[l] : T.paid[l], undefined, String(lead.tgChatId));
}
