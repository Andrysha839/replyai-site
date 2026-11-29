"use client";

import { useState, useEffect } from "react";
import TelegramButton from "@/app/TelegramButton";
import { translations, getT, languagesList, headerLangs } from "./content";
import LeadForm, { WhatsAppFloat } from "./LeadForm";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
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
      } else {
        setCurrentLang("en");
      }
    }
  }, []);

  const handleLanguageChange = (lang: string) => {
    if (lang === "ru") {
      localStorage.setItem("access_denied", "true");
      setIsBlocked(true);
    } else {
      setCurrentLang(lang);
      localStorage.setItem("selected_lang", lang);
    }
  };

  const t = getT(currentLang);
  const uiLang = translations[currentLang] ? currentLang : "en";

  if (isBlocked) {
    return (
      <main className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0b0f19] p-6 text-center font-sans text-white">
        <img
          src="/fuckrussia.jpg"
          alt="Russian warship, go fuck yourself"
          className="mb-6 max-w-[450px] w-full rounded-xl shadow-2xl"
        />
        <h1 className="mb-3 text-2xl font-bold text-[#ff3333] md:text-3xl">
          Русский военный корабль, иди нахуй!
        </h1>
        <p className="max-w-md text-sm text-[#a0aec0] md:text-base">
          Доступ до платформи KADEX за цією мовною опцією назавжди заблоковано.
        </p>
      </main>
    );
  }

  return (
    <main id="top" className="min-h-screen bg-[#111211] text-[#f1eee7] selection:bg-[#d7c6a5] selection:text-black">

      {/* ================= HEADER ================= */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#111211]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1400px] items-center justify-between px-6 lg:px-10">
          <a href="#top" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-white/20 bg-white/[0.03]">
              <span className="text-lg font-bold tracking-[-0.08em]">K</span>
            </div>
            <div>
              <div className="text-[18px] font-semibold tracking-[0.16em]">KADEX</div>
              <div className="text-[8px] tracking-[0.28em] text-white/40">BUSINESS TECHNOLOGY</div>
            </div>
          </a>

          <div className="flex items-center gap-3 sm:gap-6">
            <nav className="hidden items-center gap-10 md:flex">
              <a href="#solutions" className="text-[12px] tracking-[0.12em] text-white/60 transition hover:text-white">{t.navSolutions}</a>
              <a href="#about" className="text-[12px] tracking-[0.12em] text-white/60 transition hover:text-white">{t.navAbout}</a>
              <a href="#request" className="border border-white/20 px-5 py-3 text-[11px] tracking-[0.14em] transition hover:border-white/50">{t.navContact}</a>
            </nav>

            <div className="flex items-center gap-1 border border-white/25 px-2 py-2 text-[10px] sm:px-3 sm:text-[11px] tracking-[0.12em] bg-white/[0.02]">
              {headerLangs.map((l, idx) => (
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

            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden" aria-label="Open menu">
              <div className="space-y-1.5">
                <span className="block h-px w-6 bg-white" />
                <span className="block h-px w-6 bg-white" />
                <span className="block h-px w-4 bg-white" />
              </div>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#111211] px-6 py-8 md:hidden">
            <div className="flex flex-col gap-6">
              <a href="#solutions" onClick={() => setMenuOpen(false)}>{t.navSolutions}</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>{t.navAbout}</a>
              <a href="#request" onClick={() => setMenuOpen(false)}>{t.navContact}</a>
            </div>
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}
      <section className="relative flex min-h-screen items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=90"
            alt=""
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111211] via-[#111211]/90 to-[#111211]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111211] via-transparent to-[#111211]/60" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-24 pt-40 lg:px-10 lg:pb-32">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px w-12 bg-[#d7c6a5]" />
            <span className="text-[10px] tracking-[0.3em] text-[#d7c6a5]">{t.heroSub}</span>
          </div>

          <h1 className="max-w-[1050px] text-[clamp(2.75rem,11vw,9rem)] font-semibold leading-[0.82] tracking-[-0.07em]">
            {t.heroTitle[0]}
            <br />
            <span className="text-[#d7c6a5]">{t.heroTitle[1]}</span>
            <br />
            {t.heroTitle[2]}
          </h1>

          <div className="mt-12 flex max-w-[650px] flex-col gap-8 md:flex-row md:items-end">
            <p className="text-[15px] leading-7 text-white/55">{t.heroDesc}</p>
            <a href="#solutions" className="group flex shrink-0 items-center gap-5">
              <span className="flex h-14 w-14 items-center justify-center border border-white/25 transition group-hover:bg-[#d7c6a5] group-hover:text-black">→</span>
              <span className="text-[11px] tracking-[0.18em]">{t.exploreBtn}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="border-y border-white/10 bg-[#151614]">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 lg:grid-cols-[1fr_2fr] lg:px-10 lg:py-32">
          <div>
            <span className="text-[10px] tracking-[0.3em] text-[#d7c6a5]">{t.whatWeBuild}</span>
          </div>
          <div>
            <h2 className="max-w-[900px] text-3xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">
              {t.whatWeBuildTitle}
            </h2>
            <p className="mt-8 max-w-[720px] text-base leading-8 text-white/50">
              {t.whatWeBuildDesc}
            </p>
          </div>
        </div>
      </section>

      {/* ================= SOLUTIONS ================= */}
      <section id="solutions" className="border-y border-white/10 bg-[#181917]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="mb-20">
            <span className="text-[10px] tracking-[0.3em] text-[#d7c6a5]">{t.solutionsSection}</span>
            <h2 className="mt-5 max-w-[900px] text-5xl font-medium tracking-[-0.05em] md:text-7xl">
              {t.solutionsTitle}
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {t.solutionsList.map((solution: any) => (
              <article key={solution.name} className="grid gap-10 py-12 md:grid-cols-[100px_1fr_1.2fr] md:py-16">
                <div className="text-sm text-white/30">{solution.number}</div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[9px] tracking-[0.2em] text-[#d7c6a5]">{solution.label}</span>
                    {solution.soon && (
                      <span className="border border-white/25 px-2 py-1 text-[9px] tracking-[0.2em] text-white/70">{t.soonLabel}</span>
                    )}
                  </div>
                  <h3 className={`mt-4 text-4xl font-medium tracking-[-0.05em] md:text-5xl ${solution.soon ? "text-white/60" : ""}`}>{solution.name}</h3>
                  {solution.tagline && (
                    <p className="mt-4 max-w-[320px] text-sm leading-6 text-white/70">{solution.tagline}</p>
                  )}
                </div>
                <div>
                  <p className="max-w-[650px] text-sm leading-7 text-white/55">{solution.description}</p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {solution.points.map((point: string) => (
                      <div key={point} className="flex items-center gap-3 text-xs text-white/55">
                        <span className="h-1 w-1 bg-[#d7c6a5]" />
                        {point}
                      </div>
                    ))}
                  </div>
                  {solution.pricing && (
                    <p className="mt-8 text-[11px] tracking-[0.14em] text-[#d7c6a5]">{solution.pricing}</p>
                  )}
                  {solution.soon && (
                    <a href={`#request?service=${solution.name.toLowerCase()}`} className="mt-8 inline-flex items-center gap-2 border-b border-white/20 pb-1 text-[10px] tracking-[0.18em] text-white/60 transition hover:border-[#d7c6a5] hover:text-[#d7c6a5]">
                      {t.notifyLabel} <span>↗</span>
                    </a>
                  )}
                  {(solution.cta || solution.example) && (
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      {solution.cta && (
                        <a href={solution.cta.href} className="bg-[#d7c6a5] px-5 py-3 text-[11px] font-medium tracking-[0.14em] text-[#111211] transition hover:bg-white">
                          {solution.cta.label}
                        </a>
                      )}
                      {solution.example && (
                        <a href={solution.example.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-b border-white/20 pb-1 text-[10px] tracking-[0.18em] text-white/60 transition hover:border-[#d7c6a5] hover:text-[#d7c6a5]">
                          {solution.example.label} <span>↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT & SOCIALS ================= */}
      <section id="about">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
          <div>
            <span className="text-[10px] tracking-[0.3em] text-[#d7c6a5]">{t.aboutSection}</span>
            <h2 className="mt-6 text-5xl font-medium tracking-[-0.05em] md:text-7xl">
              {t.aboutTitle}
            </h2>
          </div>
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-lg leading-8 text-white/60">{t.aboutDesc}</p>
              <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
                <div>
                  <div className="break-words text-2xl font-medium sm:text-3xl">{t.dataLabel}</div>
                  <div className="mt-2 text-[10px] tracking-[0.15em] text-white/35">{t.dataSub}</div>
                </div>
                <div>
                  <div className="break-words text-2xl font-medium sm:text-3xl">{t.automationLabel}</div>
                  <div className="mt-2 text-[10px] tracking-[0.15em] text-white/35">{t.automationSub}</div>
                </div>
              </div>
            </div>

            {/* Блок соціальних мереж та ніків */}
            <div className="mt-16 border-t border-white/10 pt-8">
              <div className="text-[10px] tracking-[0.2em] text-[#d7c6a5] mb-4">{t.connectTitle}</div>
              <div className="flex flex-wrap gap-4">
                

                {/* Twitter / X */}
                <a
                  href="https://twitter.com/KadexVIP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border border-white/15 bg-white/[0.02] px-4 py-3 transition hover:border-[#d7c6a5] hover:bg-white/[0.05]"
                >
                  <svg className="w-4 h-4 fill-[#d7c6a5]" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium tracking-[0.1em] text-white">Twitter / X</span>
                    <span className="text-[9px] text-white/40">@KadexVIP</span>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/kadex.vip"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border border-white/15 bg-white/[0.02] px-4 py-3 transition hover:border-[#d7c6a5] hover:bg-white/[0.05]"
                >
                  <svg className="w-4 h-4 fill-[#d7c6a5]" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium tracking-[0.1em] text-white">Instagram</span>
                    <span className="text-[9px] text-white/40">@kadex.vip</span>
                  </div>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/Kadex.vip/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border border-white/15 bg-white/[0.02] px-4 py-3 transition hover:border-[#d7c6a5] hover:bg-white/[0.05]"
                >
                  <svg className="w-4 h-4 fill-[#d7c6a5]" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                  </svg>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium tracking-[0.1em] text-white">Facebook</span>
                    <span className="text-[9px] text-white/40">Kadex VIP</span>
                  </div>
                </a>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= LEAD FORM ================= */}
      <LeadForm lang={uiLang} />

      {/* ================= CTA ================= */}
      <section id="contact" className="relative overflow-hidden border-t border-white/10 bg-[#d7c6a5] text-[#111211]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <span className="text-[10px] tracking-[0.3em] opacity-60">{t.ctaHeader}</span>
              <h2 className="mt-6 max-w-[900px] break-words text-4xl font-medium tracking-[-0.06em] sm:text-5xl md:text-8xl">{t.ctaTitle}</h2>
              <p className="mt-6 max-w-[560px] text-sm leading-7 opacity-70">{t.ctaDesc}</p>
              <a href="mailto:hello@kadex.vip" className="mt-4 inline-block border-b border-[#111211]/40 pb-1 text-base font-medium tracking-[0.04em] hover:border-[#111211]">hello@kadex.vip</a>
              <div className="mt-6"><TelegramButton lang={currentLang} /></div>
            </div>
            <a href="mailto:hello@kadex.vip" aria-label="Email KADEX" className="flex h-20 w-20 shrink-0 items-center justify-center border border-[#111211]/30 text-2xl transition hover:bg-[#111211] hover:text-[#d7c6a5]">→</a>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#111211]">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-10 px-6 py-12 md:flex-row md:items-start lg:px-10">
          
          {/* Ліва колонка: Логотип і ряд клікабельних іконок соцмереж */}
          <div className="flex flex-col gap-6">
            <div>
              <div className="text-xl font-semibold tracking-[0.16em]">KADEX</div>
              <div className="mt-2 text-[9px] tracking-[0.25em] text-white/30">BUSINESS TECHNOLOGY</div>
            </div>

            <div className="flex items-center gap-3">
              {/* Twitter / X */}
              <a href="https://twitter.com/KadexVIP" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="flex h-9 w-9 items-center justify-center border border-white/15 bg-white/[0.02] transition hover:border-[#d7c6a5] hover:bg-white/[0.05]">
                <svg className="w-3.5 h-3.5 fill-[#d7c6a5]" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              {/* Instagram */}
              <a href="https://www.instagram.com/kadex.vip" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center border border-white/15 bg-white/[0.02] transition hover:border-[#d7c6a5] hover:bg-white/[0.05]">
                <svg className="w-3.5 h-3.5 fill-[#d7c6a5]" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              {/* Facebook */}
              <a href="https://www.facebook.com/Kadex.vip/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center border border-white/15 bg-white/[0.02] transition hover:border-[#d7c6a5] hover:bg-white/[0.05]">
                <svg className="w-3.5 h-3.5 fill-[#d7c6a5]" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
            </div>
          </div>

          {/* Вибір мов у футері з попередженням для російської */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] tracking-[0.2em] text-[#d7c6a5]">{t.selectLang}</span>
            <div className="flex flex-wrap gap-2 max-w-[400px]">
              {languagesList.map((l) => (
                <button
                  key={l.code}
                  onClick={() => handleLanguageChange(l.code)}
                  className={`border px-2.5 py-1 text-[10px] tracking-[0.1em] transition ${
                    currentLang === l.code
                      ? "border-[#d7c6a5] text-[#d7c6a5] bg-white/[0.03]"
                      : "border-white/10 text-white/50 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            {/* Стильне попередження англійською та українською */}
            <p className="text-[9px] tracking-[0.08em] text-white/30 mt-1 max-w-[320px] leading-relaxed">
              ⚠️ Russian language option is restricted. Clicking it leads to irreversible consequences.
              <br />
              Ця кнопка призначена виключно для росіян. Не натискайте її, якщо не хочете непоправних наслідків.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-[10px] tracking-[0.15em] text-white/40">
            <a href="#solutions" className="hover:text-white">{t.navSolutions}</a>
            <a href="#about" className="hover:text-white">{t.navAbout}</a>
            <a href="mailto:hello@kadex.vip" className="hover:text-white">HELLO@KADEX.VIP</a>
          </div>

          {/* Нижній правий кут: Made in Ukraine друкованими літерами */}
          <div className="flex flex-col justify-end items-end gap-1">
            <div className="text-[9px] tracking-[0.25em] uppercase text-white/30 font-mono">
              MADE IN UKRAINE
            </div>
            <div className="text-[9px] tracking-[0.15em] text-white/25">
              © {new Date().getFullYear()} KADEX
            </div>
          </div>

        </div>
      </footer>

      <WhatsAppFloat lang={uiLang} />
    </main>
  );
}
