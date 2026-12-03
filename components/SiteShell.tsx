"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { translations } from "@/lib/content";
import { LANGS, RTL, TRANSLATED, abbrOf, detectBrowserLang } from "@/lib/langs";

type Ctx = { lang: string; t: any; fallback: boolean; h: (path: string) => string };
const SiteCtx = createContext<Ctx>({ lang: "en", t: translations.en, fallback: false, h: (p) => p });
export const useSite = () => useContext(SiteCtx);

const HOW_LABEL: Record<string, string> = {
  uk: "ЯК ЦЕ ПРАЦЮЄ", it: "COME FUNZIONA", pl: "JAK TO DZIAŁA", de: "SO FUNKTIONIERT ES", fr: "COMMENT ÇA MARCHE",
  es: "CÓMO FUNCIONA", pt: "COMO FUNCIONA", nl: "HOE HET WERKT", zh: "运作方式", ar: "كيف يعمل", ja: "仕組み",
};

const SOCIAL = {
  x: "https://x.com/KadexVIP",
  ig: "https://www.instagram.com/kadex.vip",
  fb: "https://www.facebook.com/Kadex.vip/",
};

export default function SiteShell({ children, urlLang }: { children: React.ReactNode; urlLang: string }) {
  const router = useRouter();
  const pathname = usePathname();
  // lang = мова вибору користувача (для кнопок); content = мова сторінки з URL
  const [chosen, setChosen] = useState(urlLang);
  const lang = chosen;
  const [native, setNative] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [globeOpen, setGlobeOpen] = useState(false);
  const [ruScreen, setRuScreen] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const globeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (localStorage.getItem("access_denied") === "true") {
      setBlocked(true);
      return;
    }
    setNative(detectBrowserLang());
    // Якщо користувач обрав мову без повного перекладу, лишаємось на англійській сторінці з його вибором
    const saved = localStorage.getItem("selected_lang");
    if (saved && saved !== "ru" && !TRANSLATED.includes(saved) && LANGS.some((l) => l.code === saved) && urlLang === "en") {
      setChosen(saved);
    } else {
      setChosen(urlLang);
      localStorage.setItem("selected_lang", urlLang);
    }
  }, [urlLang]);

  useEffect(() => {
    document.documentElement.lang = urlLang;
  }, [urlLang]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (globeRef.current && !globeRef.current.contains(e.target as Node)) setGlobeOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const goLang = (code: string) => {
    const next = pathname.replace(/^\/[^/]+/, `/${code}`);
    if (next !== pathname) router.push(next);
  };

  const choose = (code: string) => {
    setGlobeOpen(false);
    setMenuOpen(false);
    setChosen(code);
    localStorage.setItem("selected_lang", code);
    if (TRANSLATED.includes(code)) {
      document.cookie = `selected_lang=${code}; path=/; max-age=31536000; samesite=lax`;
      goLang(code);
    } else {
      goLang("en");
    }
  };

  const t = translations[urlLang] ?? translations.en;
  const fallback = !TRANSLATED.includes(lang);
  const h = (path: string) => (path === "/" ? `/${urlLang}` : `/${urlLang}${path}`);

  if (blocked) {
    return (
      <main className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0b0f19] p-6 text-center font-sans text-white">
        <img src="/fuckrussia.jpg" alt="" className="mb-6 w-full max-w-[450px] rounded-xl shadow-2xl" />
        <h1 className="mb-3 text-2xl font-bold text-[#ff3333] md:text-3xl">Русский военный корабль, иди нахуй!</h1>
        <p className="max-w-md text-base text-[#a0aec0]">Доступ до платформи KADEX назавжди заблоковано.</p>
      </main>
    );
  }

  if (ruScreen) {
    return (
      <main className="fixed inset-0 z-[99999] overflow-y-auto bg-[#0b0f19] p-6 text-center font-sans text-white">
        <div className="mx-auto flex min-h-full max-w-xl flex-col items-center justify-center py-10">
          <img src="/fuckrussia.jpg" alt="" className="mb-6 w-full max-w-[450px] rounded-xl shadow-2xl" />
          <h1 className="mb-6 text-2xl font-bold text-[#ff3333] md:text-3xl">Русский военный корабль, иди нахуй!</h1>
          <div className="space-y-4 text-left text-base leading-7 text-[#c7d0dc]">
            <p>
              <b className="text-white">Our position.</b> KADEX is made in Ukraine. Russia is waging a war of aggression against our country, so we do not offer
              this site in the language of the aggressor state. This is a protest against the war, not hatred of ordinary people.
            </p>
            <p>
              <b className="text-white">Наша позиція.</b> KADEX створено в Україні. Росія веде агресивну війну проти нашої країни, тому ми не пропонуємо сайт
              мовою держави-агресора. Це протест проти війни, а не ненависть до звичайних людей.
            </p>
          </div>
          <p className="mt-8 text-xl font-semibold">Are you Russian? / Чи ви росіянин?</p>
          <div className="mt-5 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => {
                localStorage.setItem("access_denied", "true");
                setBlocked(true);
              }}
              className="border border-[#ff3333] px-6 py-3 text-base text-[#ff3333] transition hover:bg-[#ff3333] hover:text-white"
            >
              Так / Yes
            </button>
            <button
              onClick={() => setRuScreen(false)}
              className="bg-white px-6 py-3 text-base font-medium text-black transition hover:bg-[#d7c6a5]"
            >
              Ні / No
            </button>
          </div>
        </div>
      </main>
    );
  }

  // Швидкий перемикач: рідна мова / EN (для англійської лише EN)
  const left = lang !== "en" ? lang : native !== "en" ? native : null;
  const quick = left ? [left, "en"] : ["en"];

  const eu = LANGS.filter((l) => l.region === "eu");
  const world = LANGS.filter((l) => l.region === "world");
  const row = (l: (typeof LANGS)[number]) => (
    <button
      key={l.code}
      onClick={() => choose(l.code)}
      className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-base transition hover:bg-white/[0.06] ${
        lang === l.code ? "text-[#d7c6a5]" : "text-white/75"
      }`}
    >
      <span>{l.name}</span>
      <span className="text-[12px] tracking-[0.1em] text-white/35">
        {lang === l.code ? "✓" : TRANSLATED.includes(l.code) ? "●" : "EN"}
      </span>
    </button>
  );

  const langControls = (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1 border border-white/25 bg-white/[0.02] px-3 py-2 text-[13px] tracking-[0.12em]">
        {quick.map((c, i) => (
          <span key={c} className="flex items-center gap-1">
            {i > 0 && <span className="text-white/20">/</span>}
            <button
              onClick={() => choose(c)}
              className={`transition ${lang === c ? "font-medium text-[#d7c6a5]" : "text-white/60 hover:text-white"}`}
            >
              {abbrOf(c)}
            </button>
          </span>
        ))}
      </div>
      <div className="relative" ref={globeRef}>
        <button
          onClick={() => setGlobeOpen(!globeOpen)}
          aria-label={t.langTitle}
          aria-expanded={globeOpen}
          className="flex h-[38px] w-[38px] items-center justify-center border border-white/25 bg-white/[0.02] transition hover:border-[#d7c6a5]"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-[#d7c6a5]" strokeWidth="1.5">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
          </svg>
        </button>
        {globeOpen && (
          <div className="absolute right-0 top-[46px] z-[60] max-h-[70vh] w-[260px] overflow-y-auto border border-white/15 bg-[#161816] shadow-2xl">
            <div className="px-4 pb-1 pt-3 text-[12px] tracking-[0.25em] text-[#d7c6a5]">{t.langEurope}</div>
            {eu.map(row)}
            <div className="px-4 pb-1 pt-4 text-[12px] tracking-[0.25em] text-[#d7c6a5]">{t.langWorld}</div>
            {world.map(row)}
            <div className="mt-2 border-t border-white/10">
              <button
                onClick={() => {
                  setGlobeOpen(false);
                  setMenuOpen(false);
                  setRuScreen(true);
                }}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-base text-[#ff5a5a] transition hover:bg-[#ff3333]/10"
              >
                <span>Русский</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#ff5a5a] text-[13px] font-bold">!</span>
              </button>
            </div>
            <div className="border-t border-white/10 px-4 py-2 text-[12px] text-white/35">● {t.langOnly}</div>
          </div>
        )}
      </div>
    </div>
  );

  const link = "text-[13px] tracking-[0.12em] text-white/60 transition hover:text-white";

  return (
    <SiteCtx.Provider value={{ lang: urlLang, t, fallback, h }}>
      <div dir={RTL.includes(urlLang) ? "rtl" : "ltr"} className="min-h-screen bg-[#111211] text-[#f1eee7] selection:bg-[#d7c6a5] selection:text-black">
        <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#111211]/90 backdrop-blur-xl">
          <div className="mx-auto flex h-[78px] max-w-[1400px] items-center justify-between px-6 lg:px-10">
            <Link href={h("/")} className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-white/20 bg-white/[0.03]">
                <span className="text-lg font-bold tracking-[-0.08em]">K</span>
              </div>
              <div>
                <div className="text-[18px] font-semibold tracking-[0.16em]">KADEX</div>
                <div className="text-[10px] tracking-[0.14em] text-white/40">{t.brandSub}</div>
              </div>
            </Link>

            <div className="flex items-center gap-3 sm:gap-6">
              <nav className="hidden items-center gap-10 md:flex">
                <Link href={h("/#products")} className={link}>{t.navSolutions}</Link>
                <Link href={h("/about")} className={link}>{t.navAbout}</Link>
                <Link href={h("/#contact")} className="border border-white/20 px-5 py-3 text-[13px] tracking-[0.14em] transition hover:border-white/50">{t.navContact}</Link>
              </nav>
              {langControls}
              <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden" aria-label="Menu">
                <div className="space-y-1.5">
                  <span className="block h-px w-6 bg-white" />
                  <span className="block h-px w-6 bg-white" />
                  <span className="block h-px w-4 bg-white" />
                </div>
              </button>
            </div>
          </div>
          {menuOpen && (
            <div className="border-t border-white/10 bg-[#111211] px-6 py-8 text-base md:hidden">
              <div className="flex flex-col gap-6">
                <Link href={h("/")} onClick={() => setMenuOpen(false)}>{t.navHome}</Link>
                <Link href={h("/#products")} onClick={() => setMenuOpen(false)}>{t.navSolutions}</Link>
                <Link href={h("/about")} onClick={() => setMenuOpen(false)}>{t.navAbout}</Link>
                <Link href={h("/#contact")} onClick={() => setMenuOpen(false)}>{t.navContact}</Link>
              </div>
            </div>
          )}
        </header>

        {fallback && (
          <div className="fixed left-0 right-0 top-[78px] z-40 bg-[#d7c6a5] px-6 py-2 text-center text-[13px] text-[#111211]">
            {translations.en.langNotice}
          </div>
        )}

        {children}

        <footer className="border-t border-white/10 bg-[#111211]">
          <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-10 px-6 py-12 md:flex-row md:items-start lg:px-10">
            <div className="flex flex-col gap-6">
              <div>
                <div className="text-xl font-semibold tracking-[0.16em]">KADEX</div>
                <div className="mt-2 text-[13px] tracking-[0.2em] text-white/40">{t.brandSub}</div>
              </div>
              <div className="flex items-center gap-3">
                {[
                  ["Twitter", SOCIAL.x, "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"],
                  ["Instagram", SOCIAL.ig, "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"],
                  ["Facebook", SOCIAL.fb, "M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"],
                ].map(([label, href, d]) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-9 w-9 items-center justify-center border border-white/15 bg-white/[0.02] transition hover:border-[#d7c6a5]">
                    <svg className="h-3.5 w-3.5 fill-[#d7c6a5]" viewBox="0 0 24 24"><path d={d} /></svg>
                  </a>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-8 text-[13px] tracking-[0.15em] text-white/50">
              <Link href={h("/#products")} className="hover:text-white">{t.navSolutions}</Link>
              <Link href={h("/about")} className="hover:text-white">{t.navAbout}</Link>
              <Link href={h("/how-it-works")} className="hover:text-white">{HOW_LABEL[lang] ?? "HOW IT WORKS"}</Link>
              <Link href={h("/privacy")} className="hover:text-white">{t.navPrivacy}</Link>
              <Link href={h("/terms")} className="hover:text-white">{t.navTerms}</Link>
              <a href="mailto:hello@kadex.vip" className="hover:text-white">HELLO@KADEX.VIP</a>
            </div>
            <div className="flex flex-col items-start gap-1 md:items-end">
              <div className="font-mono text-[13px] uppercase tracking-[0.25em] text-white/40">MADE IN UKRAINE</div>
              <div className="text-[13px] tracking-[0.15em] text-white/35">© {new Date().getFullYear()} KADEX</div>
            </div>
          </div>
        </footer>
      </div>
    </SiteCtx.Provider>
  );
}
