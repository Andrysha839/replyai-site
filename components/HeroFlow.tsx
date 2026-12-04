"use client";

const T: Record<string, { head: string; site: string; stats: string; items: string[]; done: string }> = {
  en: { head: "Imagine", site: "Website", stats: "Analytics", items: ["Online menu", "Contact base", "Auto-replies"], done: "set up for you" },
  uk: { head: "Уявіть", site: "Сайт", stats: "Аналітика", items: ["Онлайн-меню", "База контактів", "Автовідповіді"], done: "налаштовано за вас" },
  it: { head: "Immaginate", site: "Sito", stats: "Analisi", items: ["Menu online", "Database contatti", "Risposte automatiche"], done: "pronto per voi" },
  pl: { head: "Wyobraź sobie", site: "Strona", stats: "Analityka", items: ["Menu online", "Baza kontaktów", "Autoodpowiedzi"], done: "gotowe dla Ciebie" },
};

export default function HeroFlow({ lang }: { lang: string }) {
  const x = T[lang] ?? T.en;
  const bars = [40, 55, 45, 70, 60, 95, 80];
  return (
    <section className="mb-7 overflow-hidden border border-white/10 bg-[#151614]">
      <div className="px-4 py-6">
        <h2 className="mb-6 text-center text-3xl font-medium italic tracking-[-0.04em]">
          {x.head}
          <span className="text-[#d7c6a5]">:</span>
        </h2>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="kx-pop kx-float border border-white/15 bg-white/[0.04] p-2" style={{ animationDelay: ".1s" }}>
            <span className="mb-2 inline-block rounded-full bg-black px-2 py-0.5 text-[10px]">✓ {x.site}</span>
            <div className="h-16 bg-gradient-to-br from-[#d7c6a5]/30 to-transparent p-3">
              <div className="h-2 w-2/3 bg-white/60" />
              <div className="mt-2 h-2 w-1/2 bg-white/30" />
              <div className="mt-4 h-5 w-20 bg-[#d7c6a5]" />
            </div>
          </div>
          <div className="relative mx-auto h-24 w-24">
            <svg viewBox="0 0 100 100" className="absolute inset-0">
              <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="5" />
              <circle cx="50" cy="50" r="44" fill="none" stroke="#d7c6a5" strokeWidth="5" strokeLinecap="round" strokeDasharray="190 276" className="kx-spin" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-2xl font-semibold">K</div>
          </div>
          <div className="kx-pop kx-float border border-white/15 bg-white/[0.04] p-2" style={{ animationDelay: ".3s" }}>
            <span className="mb-2 inline-block rounded-full bg-black px-2 py-0.5 text-[10px]">✓ {x.stats}</span>
            <div className="flex h-16 items-end gap-1.5">
              {bars.map((b, i) => (
                <div key={i} className={`kx-bar flex-1 ${i === 5 ? "bg-[#d7c6a5]" : "bg-white/20"}`} style={{ height: `${b}%`, animationDelay: `${0.5 + i * 0.1}s` }} />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 grid gap-2">
          {x.items.map((it, i) => (
            <div key={it} className="flex items-center gap-3 border border-dashed border-white/25 p-3 text-sm">
              <span className="kx-check flex h-5 w-5 items-center justify-center rounded-full border border-white/40 text-xs" style={{ animationDelay: `${i * 1.2}s` }}>✓</span>
              <span className="text-white/80">{it}</span>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-base font-semibold"><span className="rounded bg-[#d7c6a5] px-3 py-1 text-[#111211]">KADEX</span> {x.done}</p>
      </div>
    </section>
  );
}
