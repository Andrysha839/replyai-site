"use client";
import Link from "next/link";
import { useSite } from "./SiteShell";
import { legal } from "@/lib/legal";

export default function LegalView({ kind }: { kind: "privacy" | "terms" }) {
  const { lang, t, fallback, h } = useSite();
  const doc = legal[kind][lang] ?? legal[kind].en;
  return (
    <main className={`mx-auto max-w-[820px] px-6 pb-24 lg:px-10 ${fallback ? "pt-56" : "pt-44"}`}>
      <Link href={h("/")} className="text-[13px] tracking-[0.18em] text-white/50 transition hover:text-[#d7c6a5]">← {t.navHome}</Link>
      <h1 className="mt-8 text-4xl font-semibold tracking-[-0.04em] md:text-6xl">{doc.title}</h1>
      <p className="mt-4 text-sm text-white/40">{doc.updated}</p>
      <div className="mt-12 space-y-10">
        {doc.sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-xl font-medium">{s.h}</h2>
            <p className="mt-3 text-base leading-8 text-white/65">{s.p}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
