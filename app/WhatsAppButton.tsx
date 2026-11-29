// "Write on WhatsApp" link to the KADEX WhatsApp bot. Hidden until NEXT_PUBLIC_WHATSAPP_NUMBER is set
// (bot number with country code, digits only, e.g. 393331234567).
const NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");

const LABEL: Record<string, string> = {
  en: "Write on WhatsApp",
  uk: "Написати у WhatsApp",
  it: "Scrivi su WhatsApp",
  pl: "Napisz na WhatsApp",
};
// First message the customer sends: the bot answers it with the KADEX menu.
const HELLO: Record<string, string> = { en: "Hi", uk: "Привіт", it: "Ciao", pl: "Cześć" };

export default function WhatsAppButton({ lang = "en", className = "" }: { lang?: string; className?: string }) {
  if (!NUMBER) return null;
  return (
    <a
      href={`https://wa.me/${NUMBER}?text=${encodeURIComponent(HELLO[lang] || HELLO.en)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 border border-[#111211]/30 px-5 py-3 text-[11px] font-medium tracking-[0.14em] transition hover:bg-[#111211] hover:text-[#d7c6a5] ${className}`}
    >
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2m0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24s8.24 3.7 8.24 8.24-3.7 8.24-8.24 8.24m4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.9.9 0 0 0-.66.31c-.23.25-.86.85-.86 2.07s.88 2.4 1.01 2.57c.12.17 1.74 2.66 4.22 3.73.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.29" />
      </svg>
      {(LABEL[lang] || LABEL.en).toUpperCase()}
    </a>
  );
}
