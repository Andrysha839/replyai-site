// Мови сайту. translated = є повний переклад; решта поки показує англійську.
export type Lang = { code: string; abbr: string; name: string; region: "eu" | "world" };

export const LANGS: Lang[] = [
  { code: "sq", abbr: "AL", name: "Shqip", region: "eu" },
  { code: "be", abbr: "BY", name: "Беларуская", region: "eu" },
  { code: "bs", abbr: "BA", name: "Bosanski", region: "eu" },
  { code: "bg", abbr: "BG", name: "Български", region: "eu" },
  { code: "ca", abbr: "CAT", name: "Català", region: "eu" },
  { code: "hr", abbr: "HR", name: "Hrvatski", region: "eu" },
  { code: "cs", abbr: "CZ", name: "Čeština", region: "eu" },
  { code: "da", abbr: "DK", name: "Dansk", region: "eu" },
  { code: "de", abbr: "DE", name: "Deutsch", region: "eu" },
  { code: "et", abbr: "EE", name: "Eesti", region: "eu" },
  { code: "en", abbr: "EN", name: "English", region: "eu" },
  { code: "es", abbr: "ES", name: "Español", region: "eu" },
  { code: "fr", abbr: "FR", name: "Français", region: "eu" },
  { code: "ga", abbr: "IE", name: "Gaeilge", region: "eu" },
  { code: "el", abbr: "GR", name: "Ελληνικά", region: "eu" },
  { code: "is", abbr: "IS", name: "Íslenska", region: "eu" },
  { code: "it", abbr: "IT", name: "Italiano", region: "eu" },
  { code: "lv", abbr: "LV", name: "Latviešu", region: "eu" },
  { code: "lt", abbr: "LT", name: "Lietuvių", region: "eu" },
  { code: "hu", abbr: "HU", name: "Magyar", region: "eu" },
  { code: "mk", abbr: "MK", name: "Македонски", region: "eu" },
  { code: "mt", abbr: "MT", name: "Malti", region: "eu" },
  { code: "nl", abbr: "NL", name: "Nederlands", region: "eu" },
  { code: "no", abbr: "NO", name: "Norsk", region: "eu" },
  { code: "pl", abbr: "PL", name: "Polski", region: "eu" },
  { code: "pt", abbr: "PT", name: "Português", region: "eu" },
  { code: "ro", abbr: "RO", name: "Română", region: "eu" },
  { code: "sr", abbr: "RS", name: "Српски", region: "eu" },
  { code: "sk", abbr: "SK", name: "Slovenčina", region: "eu" },
  { code: "sl", abbr: "SI", name: "Slovenščina", region: "eu" },
  { code: "fi", abbr: "FI", name: "Suomi", region: "eu" },
  { code: "sv", abbr: "SE", name: "Svenska", region: "eu" },
  { code: "tr", abbr: "TR", name: "Türkçe", region: "eu" },
  { code: "uk", abbr: "UA", name: "Українська", region: "eu" },
  { code: "ar", abbr: "AR", name: "العربية", region: "world" },
  { code: "zh", abbr: "CN", name: "中文", region: "world" },
  { code: "hi", abbr: "IN", name: "हिन्दी", region: "world" },
  { code: "id", abbr: "ID", name: "Bahasa Indonesia", region: "world" },
  { code: "ja", abbr: "JP", name: "日本語", region: "world" },
  { code: "ko", abbr: "KR", name: "한국어", region: "world" },
  { code: "fa", abbr: "IR", name: "فارسی", region: "world" },
  { code: "th", abbr: "TH", name: "ไทย", region: "world" },
  { code: "vi", abbr: "VN", name: "Tiếng Việt", region: "world" },
  { code: "he", abbr: "IL", name: "עברית", region: "world" },
];

export const TRANSLATED = ["en", "uk", "it", "pl", "de", "fr", "es", "pt", "nl", "zh", "ar", "ja"];
export const RTL = ["ar", "he", "fa"];

export function abbrOf(code: string) {
  return LANGS.find((l) => l.code === code)?.abbr ?? code.toUpperCase();
}

// Мова браузера -> код з нашого списку (nb/nn -> no). Російська ніколи не підставляється автоматично.
export function detectBrowserLang(): string {
  const raw = (typeof navigator !== "undefined" && navigator.language ? navigator.language : "en").slice(0, 2).toLowerCase();
  const c = raw === "nb" || raw === "nn" ? "no" : raw;
  return LANGS.some((l) => l.code === c) ? c : "en";
}
