// "Open in Telegram" link to the KADEX bot. Hidden until NEXT_PUBLIC_TELEGRAM_BOT (bot username) is set.
const BOT = process.env.NEXT_PUBLIC_TELEGRAM_BOT?.replace(/^@/, "");

const LABEL: Record<string, string> = {
  en: "Open in Telegram",
  uk: "Відкрити в Telegram",
  it: "Apri su Telegram",
  pl: "Otwórz w Telegramie",
};

export default function TelegramButton({ lang = "en", className = "" }: { lang?: string; className?: string }) {
  if (!BOT) return null;
  return (
    <a
      href={`https://t.me/${BOT}?start=site`}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 border border-[#111211]/30 px-5 py-3 text-[11px] font-medium tracking-[0.14em] transition hover:bg-[#111211] hover:text-[#d7c6a5] ${className}`}
    >
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9.04 15.47 8.9 19.5c.4 0 .58-.17.79-.38l1.9-1.82 3.94 2.88c.72.4 1.24.19 1.43-.67l2.6-12.18c.25-1.08-.4-1.5-1.1-1.24L3.17 11.9c-1.05.41-1.04 1-.18 1.27l3.9 1.22 9.06-5.7c.43-.26.82-.12.5.17" />
      </svg>
      {(LABEL[lang] || LABEL.en).toUpperCase()}
    </a>
  );
}
