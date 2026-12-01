"use client";

import { useState, useEffect } from "react";
import TelegramButton from "@/app/TelegramButton";
import { PAYMENT_LINKS, dataLangs, dataTexts, getDataT } from "@/lib/dataContent";

// Окрема сторінка B2B-баз (відкривається на replyai.vip)
export default function DataPage() {
  const [isBlocked, setIsBlocked] = useState(false);
  const [currentLang, setCurrentLang] = useState("en");

  useEffect(() => {
    if (localStorage.getItem("access_denied") === "true") {
      setIsBlocked(true);
      return;
    }
    const savedLang = localStorage.getItem("selected_lang");
    if (savedLang) {
      setCurrentLang(savedLang);
    } else {
      const browserLang = navigator.language ? navigator.language.slice(0, 2).toLowerCase() : "en";
      if (["uk", "it", "en", "pl"].includes(browserLang)) {
        setCurrentLang(browserLang);
        localStorage.setItem("selected_lang", browserLang);
      }
    }
  }, []);

  const handleLanguageChange = (lang: string) => {
    setCurrentLang(lang);
    localStorage.setItem("selected_lang", lang);
  };

  const t = getDataT(currentLang);
  const uiLang = dataTexts[currentLang] ? currentLang : "en";

  if (isBlocked) {
    return (
      <main className="fixed inset-0 flex items-center justify-center bg-[#0b0f19] p-6 text-center text-white">
        <p className="max-w-md text-sm text-[#a0aec0]">Доступ заблоковано.</p>
      </main>
    );
  }

  return (
    <main id="top" className="min-h-screen bg-[#111211] text-[#f1eee7] selection:bg-[#d7c6a5] selection:text-black">
      {/* ================= HEADER ================= */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#111211]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1400px] items-center justify-between px-6 lg:px-10">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-white/20 bg-white/[0.03]">
              <span className="text-lg font-bold tracking-[-0.08em]">K</span>
            </div>
            <div>
              <div className="text-[18px] font-semibold tracking-[0.16em]">KADEX</div>
              <div className="text-[8px] tracking-[0.28em] text-white/40">{t.dataBrand}</div>
            </div>
          </a>
          <div className="flex items-center gap-3 sm:gap-6">
            <a href="#contact" className="hidden border border-white/20 px-5 py-3 text-[11px] tracking-[0.14em] transition hover:border-white/50 md:inline-block">{t.navContact}</a>
            <div className="flex items-center gap-1 border border-white/25 bg-white/[0.02] px-2 py-2 text-[10px] tracking-[0.12em] sm:px-3 sm:text-[11px]">
              {dataLangs.map((l, idx) => (
                <span key={l.code} className="flex items-center gap-1">
                  {idx > 0 && <span className="text-white/20">/</span>}
                  <button
                    onClick={() => handleLanguageChange(l.code)}
                    className={`uppercase transition ${uiLang === l.code ? "font-medium text-[#d7c6a5]" : "text-white/60 hover:text-white"}`}
                  >
                    {l.label}
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ================= PRODUCTS ================= */}
      <section id="products">
        <div className="mx-auto max-w-[1400px] px-6 pb-24 pt-36 lg:px-10 lg:pb-32 lg:pt-44">
          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] tracking-[0.3em] text-[#d7c6a5]">{t.productsSection}</span>
              <h1 className="mt-5 text-5xl font-medium tracking-[-0.05em] md:text-7xl">{t.productsTitle}</h1>
            </div>
            <p className="max-w-[400px] text-sm leading-7 text-white/45">{t.productsDesc}</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {t.productsList.map((product: { title: string; image: string; category: string; meta: string; description: string; details?: string; href: string }, i: number) => (
              <article key={product.title} className="group overflow-hidden border border-white/10 bg-[#181917]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute left-6 top-6 border border-white/20 bg-black/40 px-3 py-2 backdrop-blur">
                    <span className="text-[9px] tracking-[0.2em]">{product.category}</span>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-[9px] tracking-[0.2em] text-[#d7c6a5]">{product.meta}</span>
                    <h2 className="mt-3 max-w-[600px] text-3xl font-medium tracking-[-0.04em] md:text-4xl">{product.title}</h2>
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <p className="max-w-[600px] text-sm leading-7 text-white/50">{product.description}</p>
                  {product.details && (
                    <p className="mt-4 max-w-[600px] text-xs leading-6 text-white/40">{product.details}</p>
                  )}
                  {i === 0 ? (
                    <div className="mt-8 flex flex-wrap items-center gap-5">
                      <a href={PAYMENT_LINKS.plFull} target="_blank" rel="noopener noreferrer" className="bg-[#d7c6a5] px-5 py-3 text-[11px] font-medium tracking-[0.14em] text-[#111211] transition hover:bg-white">
                        {t.buyLabel}
                      </a>
                      <a href={product.href} className="inline-flex items-center gap-2 border-b border-white/20 pb-1 text-[10px] tracking-[0.18em] text-white/60 transition hover:border-[#d7c6a5] hover:text-[#d7c6a5]">
                        {t.sampleLabel} <span>↗</span>
                      </a>
                    </div>
                  ) : (
                    <a href={product.href} className="mt-8 inline-flex items-center gap-4 border-b border-white/20 pb-2 text-[10px] tracking-[0.18em] transition hover:border-[#d7c6a5] hover:text-[#d7c6a5]">
                      {t.viewDatabase} <span>↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="border-t border-white/10 bg-[#d7c6a5] text-[#111211]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
          <span className="text-[10px] tracking-[0.3em] opacity-60">{t.ctaHeader}</span>
          <h2 className="mt-6 text-4xl font-medium tracking-[-0.06em] sm:text-5xl md:text-7xl">{t.ctaTitle}</h2>
          <p className="mt-6 max-w-[560px] text-sm leading-7 opacity-70">{t.dataCta}</p>
          <a href="mailto:hello@kadex.vip" className="mt-4 inline-block border-b border-[#111211]/40 pb-1 text-base font-medium tracking-[0.04em] hover:border-[#111211]">hello@kadex.vip</a>
              <div className="mt-6"><TelegramButton lang={currentLang} /></div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-[10px] tracking-[0.18em] text-white/35">
        © {new Date().getFullYear()} KADEX · HELLO@KADEX.VIP
      </footer>
    </main>
  );
}
