"use client";
// Спільна оболонка сторінок продукту KADEX Menu у стилі головного сайту: темний фон, пісочний акцент, квадратні кути.
import { createContext, useContext, useEffect, useState } from "react";
import { LANGS, RTL, TRANSLATED } from "@/lib/langs";
import { guestLang, saveGuestLang } from "@/lib/menuI18n";
import { pageStr } from "@/lib/menuPages";

const Ctx = createContext({ lang: "en", setLang: (_: string) => {} });
export const useMenuLang = () => useContext(Ctx);

export const btnMain = "block w-full bg-[#d7c6a5] px-5 py-4 text-center text-[14px] font-medium tracking-[0.12em] text-[#111211] transition hover:bg-[#e6d8bb] uppercase";
export const btnLine = "block w-full border border-white/25 px-5 py-4 text-center text-[14px] tracking-[0.12em] text-[#f1eee7] transition hover:border-[#d7c6a5] uppercase";
export const inputCls = "w-full border border-white/20 bg-white/[0.03] px-4 py-3.5 text-base text-[#f1eee7] placeholder:text-white/35 focus:border-[#d7c6a5] focus:outline-none";

export default function MenuShell({ children, product = "MENU" }: { children: React.ReactNode; product?: string }) {
  const [lang, setLangState] = useState("it");
  useEffect(() => setLangState(guestLang()), []);
  const setLang = (c: string) => { setLangState(c); saveGuestLang(c); };
  return (
    <Ctx.Provider value={{ lang, setLang }}>
      <div dir={RTL.includes(lang) ? "rtl" : "ltr"} lang={lang} className="min-h-screen bg-[#111211] text-[#f1eee7] selection:bg-[#d7c6a5] selection:text-black" style={{ fontFamily: "var(--font-geist-sans), Arial, sans-serif" }}>
        <header className="border-b border-white/10">
          <div className="mx-auto flex h-[68px] max-w-xl items-center justify-between px-5">
            <a href="/" className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-white/20 bg-white/[0.03] text-base font-bold tracking-[-0.08em]">K</span>
              <span>
                <span className="block text-[16px] font-semibold tracking-[0.16em]">KADEX</span>
                <span className="block text-[10px] tracking-[0.2em] text-[#d7c6a5]">{product}</span>
              </span>
            </a>
            <select aria-label="Language" value={lang} onChange={(e) => setLang(e.target.value)} className="border border-white/25 bg-[#161816] px-2 py-2 text-[13px] tracking-[0.1em] text-[#f1eee7]">
              {LANGS.map((l) => <option key={l.code} value={l.code}>{l.abbr} · {l.name}{TRANSLATED.includes(l.code) ? " ●" : ""}</option>)}
            </select>
          </div>
        </header>
        <div className="mx-auto max-w-xl px-5 py-10">{children}</div>
        <footer className="border-t border-white/10 px-5 py-8 text-center text-[12px] tracking-[0.18em] text-white/35">
          KADEX · MADE IN UKRAINE ·{" "}
          <a href="/it/privacy" className="hover:text-white">PRIVACY</a> · <a href="/it/terms" className="hover:text-white">TERMS</a>
        </footer>
      </div>
    </Ctx.Provider>
  );
}
export { pageStr };
