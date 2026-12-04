"use client";

import Link from "next/link";
import { useSite } from "@/components/SiteShell";
import { ProductCard } from "@/components/ProductCta";
import ContactForm from "@/components/ContactForm";
import BusinessPicker, { useBusiness } from "@/components/BusinessPicker";
import WhatsAppButton from "@/app/WhatsAppButton";
import { BUSINESSES, getPack } from "@/lib/businesses";

const X: Record<string, { soon: string; reply: string }> = {
  en: { soon: "COMING SOON", reply: "A real person replies, usually within a day. No obligation." },
  uk: { soon: "СКОРО", reply: "Відповідає жива людина, зазвичай протягом дня. Без зобовʼязань." },
  it: { soon: "IN ARRIVO", reply: "Risponde una persona vera, di solito entro un giorno. Senza impegno." },
  pl: { soon: "WKRÓTCE", reply: "Odpowiada prawdziwa osoba, zwykle w ciągu dnia. Bez zobowiązań." },
};

export default function HomeView() {
  const { t, lang, fallback, h } = useSite();
  const business = useBusiness();
  const biz = BUSINESSES.find((b) => b.id === business);
  const ui = getPack(lang).ui;
  const x = X[lang] ?? X.en;
  const all: any[] = t.solutionsList;
  const recommended = biz ? biz.rec.map((slug) => all.find((p) => p.slug === slug)).filter(Boolean) : all;
  const rest = biz ? all.filter((p) => !biz.rec.includes(p.slug)) : [];
  return (
    <main id="top">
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
        <div className={`relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-24 lg:px-10 lg:pb-32 ${fallback ? "pt-52" : "pt-40"}`}>
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px w-12 bg-[#d7c6a5]" />
            <span className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">{t.heroSub}</span>
          </div>
          <h1 className="max-w-[1050px] text-[clamp(2.75rem,11vw,9rem)] font-semibold leading-[0.82] tracking-[-0.07em]">
            {t.heroTitle[0]}
            <br />
            <span className="text-[#d7c6a5]">{t.heroTitle[1]}</span>
            <br />
            {t.heroTitle[2]}
          </h1>
          <div className="mt-12 flex max-w-[650px] flex-col gap-8 md:flex-row md:items-end">
            <p className="text-base leading-7 text-white/60">{t.heroDesc}</p>
            <Link href={h("/#products")} className="group flex shrink-0 items-center gap-5">
              <span className="flex h-14 w-14 items-center justify-center border border-white/25 transition group-hover:bg-[#d7c6a5] group-hover:text-black">→</span>
              <span className="text-[13px] tracking-[0.18em]">{t.exploreBtn}</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#151614]">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 lg:grid-cols-[1fr_2fr] lg:px-10 lg:py-32">
          <span className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">{t.whatWeBuild}</span>
          <div>
            <h2 className="max-w-[900px] text-3xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">{t.whatWeBuildTitle}</h2>
            <p className="mt-8 max-w-[720px] text-base leading-8 text-white/55">{t.whatWeBuildDesc}</p>
          </div>
        </div>
      </section>

      <section id="products" className="scroll-mt-20 bg-[#181917]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="mb-16">
            <span className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">{t.solutionsSection}</span>
            <h2 className="mt-5 max-w-[900px] text-5xl font-medium tracking-[-0.05em] md:text-7xl">{t.solutionsTitle}</h2>
          </div>
          <BusinessPicker />
          {biz && <h3 className="mb-6 text-[13px] tracking-[0.3em] text-[#d7c6a5]">{ui.recommended}</h3>}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {recommended.filter((p: any) => !p.soon).map((p: any) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
          {recommended.some((p: any) => p.soon) && (
            <details className="mt-10 group">
              <summary className="cursor-pointer text-[13px] tracking-[0.3em] text-white/50 hover:text-white">{x.soon} ({recommended.filter((p: any) => p.soon).length}) +</summary>
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {recommended.filter((p: any) => p.soon).map((p: any) => (
                  <ProductCard key={p.slug} p={p} />
                ))}
              </div>
            </details>
          )}
          {rest.length > 0 && (
            <>
              <h3 className="mb-6 mt-16 text-[13px] tracking-[0.3em] text-white/50">{ui.more}</h3>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((p: any) => (
                  <ProductCard key={p.slug} p={p} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
          <div>
            <span className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">{t.aboutSection}</span>
            <h2 className="mt-6 text-5xl font-medium tracking-[-0.05em] md:text-7xl">{t.aboutTitle}</h2>
          </div>
          <div className="flex flex-col justify-between gap-10">
            <p className="text-lg leading-8 text-white/60">{t.aboutDesc}</p>
            <Link href={h("/about")} className="inline-flex w-fit items-center gap-2 border-b border-white/30 pb-1 text-[13px] tracking-[0.18em] transition hover:border-[#d7c6a5] hover:text-[#d7c6a5]">
              {t.aboutLink} <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 border-t border-white/10 bg-[#d7c6a5] text-[#111211]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <span className="text-[13px] tracking-[0.3em] opacity-70">{t.ctaHeader}</span>
              <h2 className="mt-6 max-w-[900px] break-words text-4xl font-medium tracking-[-0.06em] sm:text-5xl lg:text-6xl xl:text-7xl">{t.ctaTitle}</h2>
              <p className="mt-6 max-w-[560px] text-base leading-7 opacity-75">{t.ctaDesc}</p>
              <a href="mailto:hello@kadex.vip" className="mt-4 inline-block border-b border-[#111211]/40 pb-1 text-base font-medium tracking-[0.04em] hover:border-[#111211]">hello@kadex.vip</a>
              <p className="mt-4 max-w-[560px] text-sm opacity-70">{x.reply}</p>
              <div className="mt-4"><WhatsAppButton lang={lang} /></div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
