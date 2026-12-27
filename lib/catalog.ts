// KADEX product catalog and customer-facing texts, shared by all channels
// (Telegram bot now, WhatsApp later). Channel code only decides how to show them.
import type { Product } from "./leads";

export type Lang = "en" | "uk" | "it" | "pl";
export const pickLang = (code?: string): Lang => {
  const c = (code || "").slice(0, 2).toLowerCase();
  return c === "uk" || c === "it" || c === "pl" ? c : "en";
};

export type Item = {
  key: string;
  product: Product;
  price: Record<Lang, string>;
  title: Record<Lang, string>;
  text: Record<Lang, string>;
  buy?: boolean; // has a Stripe Payment Link
  soon?: boolean;
};

export const ITEMS: Item[] = [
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
    title: { en: "🗓 KADEX Shifts", uk: "🗓 KADEX Shifts", it: "🗓 KADEX Shifts", pl: "🗓 KADEX Shifts" },
    price: {
      en: "€9/month per venue · up to 30 employees",
      uk: "9 €/міс за заклад · до 30 працівників",
      it: "9 €/mese per locale · fino a 30 dipendenti",
      pl: "9 €/mies. za lokal · do 30 pracowników",
    },
    text: {
      en: "Weekly shift schedule: you write it from your phone, each employee sees only their own shifts through a private link, and you send it on WhatsApp.",
      uk: "Тижневий графік змін: складаєте з телефона, кожен працівник бачить лише свої зміни за приватним посиланням, графік надсилаєте у WhatsApp.",
      it: "Turni settimanali: li scrivete dal telefono, ogni dipendente vede solo i propri turni da un link privato e li inviate su WhatsApp.",
      pl: "Grafik tygodniowy: wpisujesz z telefonu, każdy pracownik widzi tylko swoje zmiany pod prywatnym linkiem, wysyłasz na WhatsApp.",
    },
  },
];

export const T = {
  welcome: {
    en: "Hi! This is <b>KADEX</b>: practical tools for small businesses. Pick a product to see details, buy or send a request.",
    uk: "Вітаємо! Це <b>KADEX</b>: практичні інструменти для малого бізнесу. Оберіть продукт, щоб побачити деталі, купити чи залишити заявку.",
    it: "Ciao! Questo è <b>KADEX</b>: strumenti pratici per piccole attività. Scegli un prodotto per vedere i dettagli, acquistare o inviare una richiesta.",
    pl: "Cześć! To <b>KADEX</b>: praktyczne narzędzia dla małych firm. Wybierz produkt, aby zobaczyć szczegóły, kupić lub wysłać zapytanie.",
  },
  about: {
    en: "<b>About KADEX</b>\nKADEX is a small independent brand of practical tools for small businesses: digital menus for restaurants, Google Business profiles. Clear prices upfront, honest about what is ready and what is still in development. We work with clients in any country.",
    uk: "<b>Про KADEX</b>\nKADEX — невеликий незалежний бренд практичних інструментів для малого бізнесу: онлайн-меню для ресторанів, профілі в Google. Чесні ціни наперед і чесно про те, що вже готове, а що ще в розробці. Працюємо з клієнтами з будь-якої країни.",
    it: "<b>Chi è KADEX</b>\nKADEX è un piccolo marchio indipendente di strumenti pratici per piccole attività: menu digitali per ristoranti, profili Google. Prezzi chiari subito e onestà su cosa è pronto e cosa è in sviluppo. Lavoriamo con clienti in ogni paese.",
    pl: "<b>O KADEX</b>\nKADEX to mała niezależna marka praktycznych narzędzi dla małych firm: menu online dla restauracji, profile firm w Google. Jasne ceny z góry i uczciwie o tym, co gotowe, a co w przygotowaniu. Pracujemy z klientami z każdego kraju.",
  },
  openApp: { en: "📱 Open KADEX app", uk: "📱 Відкрити застосунок KADEX", it: "📱 Apri l'app KADEX", pl: "📱 Otwórz aplikację KADEX" },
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

