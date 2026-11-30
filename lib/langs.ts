// Мови сайту. translated = є повний переклад; решта поки показує англійську.
export type Lang = { code: string; abbr: string; name: string; region: "eu" | "world" };

export const LANGS: Lang[] = [
  { code: "sq", abbr: "SQI", name: "Shqip", region: "eu" },
  { code: "be", abbr: "BEL", name: "Беларуская", region: "eu" },
  { code: "bs", abbr: "BOS", name: "Bosanski", region: "eu" },
  { code: "bg", abbr: "BUL", name: "Български", region: "eu" },
  { code: "ca", abbr: "CAT", name: "Català", region: "eu" },
  { code: "hr", abbr: "HRV", name: "Hrvatski", region: "eu" },
  { code: "cs", abbr: "CES", name: "Čeština", region: "eu" },
  { code: "da", abbr: "DAN", name: "Dansk", region: "eu" },
  { code: "de", abbr: "DEU", name: "Deutsch", region: "eu" },
  { code: "et", abbr: "EST", name: "Eesti", region: "eu" },
  { code: "en", abbr: "ENG", name: "English", region: "eu" },
  { code: "es", abbr: "SPA", name: "Español", region: "eu" },
  { code: "fr", abbr: "FRA", name: "Français", region: "eu" },
  { code: "ga", abbr: "GLE", name: "Gaeilge", region: "eu" },
  { code: "el", abbr: "ELL", name: "Ελληνικά", region: "eu" },
  { code: "is", abbr: "ISL", name: "Íslenska", region: "eu" },
  { code: "it", abbr: "ITA", name: "Italiano", region: "eu" },
  { code: "lv", abbr: "LAV", name: "Latviešu", region: "eu" },
  { code: "lt", abbr: "LIT", name: "Lietuvių", region: "eu" },
  { code: "hu", abbr: "HUN", name: "Magyar", region: "eu" },
  { code: "mk", abbr: "MKD", name: "Македонски", region: "eu" },
  { code: "mt", abbr: "MLT", name: "Malti", region: "eu" },
  { code: "nl", abbr: "NLD", name: "Nederlands", region: "eu" },
  { code: "no", abbr: "NOR", name: "Norsk", region: "eu" },
  { code: "pl", abbr: "POL", name: "Polski", region: "eu" },
  { code: "pt", abbr: "POR", name: "Português", region: "eu" },
  { code: "ro", abbr: "RON", name: "Română", region: "eu" },
  { code: "sr", abbr: "SRP", name: "Српски", region: "eu" },
  { code: "sk", abbr: "SLK", name: "Slovenčina", region: "eu" },
  { code: "sl", abbr: "SLV", name: "Slovenščina", region: "eu" },
  { code: "fi", abbr: "FIN", name: "Suomi", region: "eu" },
  { code: "sv", abbr: "SWE", name: "Svenska", region: "eu" },
  { code: "tr", abbr: "TUR", name: "Türkçe", region: "eu" },
  { code: "uk", abbr: "UKR", name: "Українська", region: "eu" },
  { code: "ar", abbr: "ARA", name: "العربية", region: "world" },
  { code: "zh", abbr: "ZHO", name: "中文", region: "world" },
  { code: "hi", abbr: "HIN", name: "हिन्दी", region: "world" },
  { code: "id", abbr: "IND", name: "Bahasa Indonesia", region: "world" },
  { code: "ja", abbr: "JPN", name: "日本語", region: "world" },
  { code: "ko", abbr: "KOR", name: "한국어", region: "world" },
  { code: "fa", abbr: "FAS", name: "فارسی", region: "world" },
  { code: "th", abbr: "THA", name: "ไทย", region: "world" },
  { code: "vi", abbr: "VIE", name: "Tiếng Việt", region: "world" },
  { code: "he", abbr: "HEB", name: "עברית", region: "world" },
];

export const TRANSLATED = ["en", "uk", "it", "pl"];

export function abbrOf(code: string) {
  return LANGS.find((l) => l.code === code)?.abbr ?? code.toUpperCase();
}

// Мова браузера -> код з нашого списку (nb/nn -> no). Російська ніколи не підставляється автоматично.
export function detectBrowserLang(): string {
  const raw = (typeof navigator !== "undefined" && navigator.language ? navigator.language : "en").slice(0, 2).toLowerCase();
  const c = raw === "nb" || raw === "nn" ? "no" : raw;
  return LANGS.some((l) => l.code === c) ? c : "en";
}
