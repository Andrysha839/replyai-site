// KADEX Menu: підписи інтерфейсу гостя. Мови як на сайті (lib/langs.ts); якщо повного перекладу немає, показуємо англійську.
import { LANGS, TRANSLATED, detectBrowserLang } from "./langs";

export type UiStr = {
  order: string; // кнопка «Замовити у WhatsApp»
  yourName: string;
  pickupTime: string;
  previewTitle: string;
  previewNote: string;
  demoBanner: string;
  demoDays: string;
  demoCta: string;
  language: string;
  originalNote: string; // коли переклад страв відсутній
};

export const UI: Record<string, UiStr> = {
  it: { order: "Ordina su WhatsApp", yourName: "Il suo nome", pickupTime: "Ritiro alle… (es. 20:30)", previewTitle: "Anteprima WhatsApp: così vi arriva l'ordine", previewNote: "Nel menu reale questo messaggio si apre su WhatsApp, già scritto, sul numero del locale.", demoBanner: "DEMO – KADEX · menu di prova", demoDays: ", visibile 7 giorni", demoCta: "Lo voglio · da 99 €", language: "Lingua", originalNote: "Descrizioni nella lingua del locale" },
  en: { order: "Order on WhatsApp", yourName: "Your name", pickupTime: "Pickup at… (e.g. 8:30 pm)", previewTitle: "WhatsApp preview: this is how the order reaches the restaurant", previewNote: "In the real menu this message opens in WhatsApp, already written, to the restaurant's number.", demoBanner: "DEMO – KADEX · sample menu", demoDays: ", online for 7 days", demoCta: "I want this · from €99", language: "Language", originalNote: "Descriptions in the restaurant's language" },
  uk: { order: "Замовити у WhatsApp", yourName: "Ваше імʼя", pickupTime: "Забрати о… (напр. 20:30)", previewTitle: "Перегляд WhatsApp: так замовлення приходить закладу", previewNote: "У справжньому меню це повідомлення відкривається у WhatsApp, уже написане, на номер закладу.", demoBanner: "ДЕМО – KADEX · пробне меню", demoDays: ", онлайн 7 днів", demoCta: "Хочу таке · від 99 €", language: "Мова", originalNote: "Описи мовою закладу" },
  pl: { order: "Zamów przez WhatsApp", yourName: "Imię", pickupTime: "Odbiór o… (np. 20:30)", previewTitle: "Podgląd WhatsApp: tak zamówienie trafia do lokalu", previewNote: "W prawdziwym menu ta wiadomość otwiera się w WhatsApp, gotowa, na numer lokalu.", demoBanner: "DEMO – KADEX · menu próbne", demoDays: ", online 7 dni", demoCta: "Chcę to · od 99 €", language: "Język", originalNote: "Opisy w języku lokalu" },
  de: { order: "Über WhatsApp bestellen", yourName: "Ihr Name", pickupTime: "Abholung um… (z. B. 20:30)", previewTitle: "WhatsApp-Vorschau: So kommt die Bestellung im Lokal an", previewNote: "Im echten Menü öffnet sich diese Nachricht fertig geschrieben in WhatsApp an die Nummer des Lokals.", demoBanner: "DEMO – KADEX · Beispielmenü", demoDays: ", 7 Tage online", demoCta: "Das will ich · ab 99 €", language: "Sprache", originalNote: "Beschreibungen in der Sprache des Lokals" },
  fr: { order: "Commander sur WhatsApp", yourName: "Votre nom", pickupTime: "Retrait à… (ex. 20h30)", previewTitle: "Aperçu WhatsApp : voici comment la commande arrive au restaurant", previewNote: "Dans le vrai menu, ce message s'ouvre dans WhatsApp, déjà rédigé, vers le numéro du restaurant.", demoBanner: "DÉMO – KADEX · menu d'essai", demoDays: ", en ligne 7 jours", demoCta: "Je le veux · dès 99 €", language: "Langue", originalNote: "Descriptions dans la langue du restaurant" },
  es: { order: "Pedir por WhatsApp", yourName: "Su nombre", pickupTime: "Recogida a las… (p. ej. 20:30)", previewTitle: "Vista previa de WhatsApp: así llega el pedido al local", previewNote: "En el menú real este mensaje se abre en WhatsApp, ya escrito, al número del local.", demoBanner: "DEMO – KADEX · menú de prueba", demoDays: ", en línea 7 días", demoCta: "Lo quiero · desde 99 €", language: "Idioma", originalNote: "Descripciones en el idioma del local" },
  pt: { order: "Pedir pelo WhatsApp", yourName: "O seu nome", pickupTime: "Levantamento às… (ex. 20:30)", previewTitle: "Pré-visualização do WhatsApp: assim o pedido chega ao restaurante", previewNote: "No menu real esta mensagem abre no WhatsApp, já escrita, para o número do restaurante.", demoBanner: "DEMO – KADEX · menu de teste", demoDays: ", online 7 dias", demoCta: "Quero este · desde 99 €", language: "Idioma", originalNote: "Descrições no idioma do restaurante" },
  nl: { order: "Bestel via WhatsApp", yourName: "Uw naam", pickupTime: "Ophalen om… (bijv. 20:30)", previewTitle: "WhatsApp-voorbeeld: zo komt de bestelling bij het restaurant aan", previewNote: "In het echte menu opent dit bericht kant-en-klaar in WhatsApp naar het nummer van het restaurant.", demoBanner: "DEMO – KADEX · voorbeeldmenu", demoDays: ", 7 dagen online", demoCta: "Ik wil dit · vanaf € 99", language: "Taal", originalNote: "Beschrijvingen in de taal van het restaurant" },
  zh: { order: "通过 WhatsApp 点餐", yourName: "您的姓名", pickupTime: "取餐时间…（如 20:30）", previewTitle: "WhatsApp 预览：订单就是这样发送给餐厅的", previewNote: "在正式菜单中，此消息会预先写好，并在 WhatsApp 中发送到餐厅的号码。", demoBanner: "演示 – KADEX · 示例菜单", demoDays: "，在线 7 天", demoCta: "我想要 · 99 € 起", language: "语言", originalNote: "菜品说明为餐厅所用语言" },
  ar: { order: "اطلب عبر واتساب", yourName: "اسمك", pickupTime: "الاستلام في… (مثال 20:30)", previewTitle: "معاينة واتساب: هكذا يصل الطلب إلى المطعم", previewNote: "في القائمة الحقيقية تُفتح هذه الرسالة في واتساب جاهزة إلى رقم المطعم.", demoBanner: "عرض تجريبي – KADEX · قائمة نموذجية", demoDays: "، متاحة 7 أيام", demoCta: "أريد هذا · من 99 €", language: "اللغة", originalNote: "الأوصاف بلغة المطعم" },
  ja: { order: "WhatsAppで注文", yourName: "お名前", pickupTime: "受け取り時間…（例 20:30）", previewTitle: "WhatsAppプレビュー：注文はこのように店に届きます", previewNote: "実際のメニューでは、このメッセージが作成済みの状態でお店の番号宛にWhatsAppで開きます。", demoBanner: "デモ – KADEX · サンプルメニュー", demoDays: "、7日間公開", demoCta: "これが欲しい · 99€から", language: "言語", originalNote: "説明は店舗の言語です" },
};

export const uiFor = (lang: string): UiStr => UI[lang] ?? UI.en;
export const hasUi = (lang: string) => TRANSLATED.includes(lang);

/** Мова гостя: збережена вибрана (спільна з сайтом) або мова браузера. */
export function guestLang(): string {
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q && LANGS.some((l) => l.code === q)) return q;
    const s = localStorage.getItem("selected_lang");
    if (s && LANGS.some((l) => l.code === s) && s !== "ru") return s;
  } catch {}
  return detectBrowserLang();
}
export const saveGuestLang = (code: string) => {
  try { localStorage.setItem("selected_lang", code); } catch {}
};
