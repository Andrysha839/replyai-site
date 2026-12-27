"use client";

import Link from "next/link";
import { useSite } from "./SiteShell";
import { ProductCard } from "./ProductCta";
import ProductIcon from "./ProductIcon";
import { useEffect, useState } from "react";
import { useBusiness } from "./BusinessPicker";
import { TERMS, TERMS_TITLE, type ServiceTerms } from "@/lib/serviceTerms";
import { TERMS_MORE, TITLE_MORE } from "@/lib/serviceTermsMore";
import { GROUP, TIMING_NOTE } from "@/lib/serviceTermsExtra";
import { markViewed, pickOthers, readViewed } from "@/lib/businesses";

const DEMO: Record<string, string> = {
  en: "View live demo", it: "Vedi un esempio dal vivo", uk: "Дивитись демо", pl: "Zobacz demo na żywo",
};

const DEMO_BEAUTY: Record<string, string> = { en: "Beauty salon demo", it: "Demo centro estetico", uk: "Демо б'юті-салону", pl: "Demo salonu beauty" };
const DEMO_AUTO: Record<string, string> = { en: "Auto repair demo", it: "Demo officina", uk: "Демо СТО", pl: "Demo warsztatu" };
const demoBtn = "border border-[#d7c6a5] px-6 py-3 text-[13px] font-medium tracking-[0.14em] text-[#d7c6a5] transition hover:bg-[#d7c6a5] hover:text-[#111211]";

export default function ProductView({ slug }: { slug: string }) {
  const { t, fallback, h, lang } = useSite();
  const business = useBusiness();
  const [viewed, setViewed] = useState<string[]>([]);
  useEffect(() => {
    setViewed(readViewed().filter((s) => s !== slug));
    markViewed(slug);
  }, [slug]);
  const p = t.solutionsList.find((x: any) => x.slug === slug);
  if (!p) return null;
  const tl = (["en", "uk", "it", "pl"].includes(lang) ? lang : "en") as "en" | "uk" | "it" | "pl";
  const terms: ServiceTerms | undefined = (TERMS_MORE[slug] as any)?.[lang] ?? TERMS[slug]?.[tl] ?? (slug === "group" ? (GROUP[lang] ?? GROUP.en) : undefined);
  const termsTitle = (TITLE_MORE as any)[lang] ?? TERMS_TITLE[tl];
  const allSlugs: string[] = t.solutionsList.map((x: any) => x.slug);
  const others = pickOthers(slug, allSlugs, business, viewed, 3)
    .map((s) => t.solutionsList.find((x: any) => x.slug === s))
    .filter(Boolean);
  return (
    <main className={`mx-auto max-w-[1100px] px-6 pb-24 lg:px-10 ${fallback ? "pt-56" : "pt-44"}`}>
      <Link href={h("/#products")} className="text-[13px] tracking-[0.18em] text-white/50 transition hover:text-[#d7c6a5]">{t.back}</Link>
      <div className="mt-10"><ProductIcon slug={p.slug} size={88} /></div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <span className="text-[13px] tracking-[0.2em] text-[#d7c6a5]">{p.label}</span>
        {p.soon && <span className="border border-white/25 px-2 py-1 text-[12px] tracking-[0.2em] text-white/70">{t.soonLabel}</span>}
      </div>
      <h1 className="mt-5 text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">{p.name}</h1>
      {p.tagline && <p className="mt-6 max-w-[700px] text-2xl leading-9 text-white/80">{p.tagline}</p>}
      <p className="mt-10 max-w-[760px] text-lg leading-8 text-white/60">{p.description}</p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {p.points.map((pt: string) => (
          <div key={pt} className="flex items-start gap-3 border border-white/10 bg-white/[0.02] p-5 text-base text-white/75">
            <span className="mt-2.5 h-1 w-1 shrink-0 bg-[#d7c6a5]" />
            {pt}
          </div>
        ))}
      </div>

      {p.forWho && (
        <div className="mt-14 border-t border-white/10 pt-10">
          <h2 className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">{t.forWhoTitle}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {p.forWho.map((w: string) => (
              <span key={w} className="border border-white/20 bg-white/[0.03] px-4 py-2 text-base text-white/80">{w}</span>
            ))}
          </div>
        </div>
      )}

      {(terms?.pricing || p.pricing) && !p.soon && <p className="mt-10 text-[13px] leading-6 tracking-[0.14em] text-[#d7c6a5]">{terms?.pricing ?? p.pricing}</p>}

      {terms && !p.soon && (
        <div className="mt-12 border-t border-white/10 pt-10">
          <h2 className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">{termsTitle}</h2>
          <ol className="mt-6 grid gap-3">
            {terms.steps.map((s, i) => (
              <li key={i} className="flex items-start gap-4 border border-white/10 bg-white/[0.02] p-5 text-base text-white/75">
                <span className="text-[#d7c6a5]">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <p className="mt-5 max-w-[760px] text-sm leading-7 text-white/50">{TIMING_NOTE[lang] ?? TIMING_NOTE.en}</p>
          {terms.note && <p className="mt-5 max-w-[760px] text-sm leading-7 text-white/50">{terms.note}</p>}
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-6">
        {p.cta && !p.soon && (
          <Link href={h(`/?p=${p.slug}#contact`)} className="bg-[#d7c6a5] px-6 py-3 text-[13px] font-medium tracking-[0.14em] text-[#111211] transition hover:bg-white">
            {p.cta.label}
          </Link>
        )}
        {p.slug === "menu" && (
          <a href="/m/demo" className="border border-[#d7c6a5] px-6 py-3 text-[13px] font-medium tracking-[0.14em] text-[#d7c6a5] transition hover:bg-[#d7c6a5] hover:text-[#111211]">
            {DEMO[lang] ?? DEMO.en}
          </a>
        )}
        {p.slug === "shifts" && (
          <a href="/s/o/demo/" className={demoBtn}>{DEMO[lang] ?? DEMO.en}</a>
        )}
        {p.slug === "group" && (
          <a href="/g/demo" className="border border-[#d7c6a5] px-6 py-3 text-[13px] font-medium tracking-[0.14em] text-[#d7c6a5] transition hover:bg-[#d7c6a5] hover:text-[#111211]">
            {DEMO[lang] ?? DEMO.en}
          </a>
        )}
        {p.slug === "services" && (
          <>
            <a href="/demo/beauty.html" className={demoBtn}>{DEMO_BEAUTY[lang] ?? DEMO_BEAUTY.en}</a>
            <a href="/demo/auto.html" className={demoBtn}>{DEMO_AUTO[lang] ?? DEMO_AUTO.en}</a>
          </>
        )}
        {p.soon && (
          <a
            href={`mailto:hello@kadex.vip?subject=${encodeURIComponent(p.name + " - launch")}`}
            className="inline-flex items-center gap-2 border-b border-white/25 pb-1 text-[13px] tracking-[0.18em] text-white/70 transition hover:border-[#d7c6a5] hover:text-[#d7c6a5]"
          >
            {t.notifyLabel} <span>↗</span>
          </a>
        )}
      </div>

      <h2 className="mb-8 mt-24 text-[13px] tracking-[0.3em] text-[#d7c6a5]">{t.otherProducts}</h2>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {others.map((o: any) => (
          <ProductCard key={o.slug} p={o} />
        ))}
      </div>
    </main>
  );
}
