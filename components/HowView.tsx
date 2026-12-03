"use client";
import Link from "next/link";
import { useSite } from "./SiteShell";
import { howItWorks } from "@/lib/howItWorks";
import HowDiagram from "./HowDiagram";

export default function HowView() {
  const { lang, t, fallback, h } = useSite();
  const doc = howItWorks[lang] ?? howItWorks.en;
  return (
    <main className={`mx-auto max-w-[820px] px-6 pb-24 lg:px-10 ${fallback ? "pt-56" : "pt-44"}`}>
      <Link href={h("/")} className="text-[13px] tracking-[0.18em] text-white/50 transition hover:text-[#d7c6a5]">← {t.navHome}</Link>
      <h1 className="mt-8 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">{doc.title}</h1>
      <p className="mt-4 text-sm text-white/40">{doc.updated}</p>
      <p className="mt-8 text-lg leading-8 text-white/75">{doc.intro}</p>
      <HowDiagram lang={lang} />
      <div className="mt-12 space-y-10">
        {doc.sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-xl font-medium">{s.h}</h2>
            {s.p.map((p) => (
              <p key={p} className="mt-3 text-base leading-8 text-white/65">{p}</p>
            ))}
          </section>
        ))}
      </div>
      <div className="mt-14 flex flex-wrap gap-6 text-[13px] tracking-[0.15em] text-white/50">
        <Link href={h("/privacy")} className="hover:text-white">{t.navPrivacy}</Link>
        <Link href={h("/terms")} className="hover:text-white">{t.navTerms}</Link>
      </div>
    </main>
  );
}
