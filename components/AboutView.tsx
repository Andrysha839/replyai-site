"use client";

import Link from "next/link";
import { useSite } from "@/components/SiteShell";

export default function AboutView() {
  const { t, fallback, h } = useSite();
  return (
    <main className={`mx-auto max-w-[1100px] px-6 pb-24 lg:px-10 ${fallback ? "pt-56" : "pt-44"}`}>
      <span className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">{t.storyKicker}</span>
      <h1 className="mt-6 text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">{t.storyTitle}</h1>
      <p className="mt-10 max-w-[800px] text-xl leading-9 text-white/70">{t.storyIntro}</p>

      <div className="mt-20 divide-y divide-white/10 border-y border-white/10">
        {t.storyBlocks.map((b: any, i: number) => (
          <div key={b.title} className="grid gap-6 py-10 md:grid-cols-[100px_1fr_1.6fr]">
            <div className="text-sm text-white/35">{String(i + 1).padStart(2, "0")}</div>
            <h2 className="text-2xl font-medium tracking-[-0.03em]">{b.title}</h2>
            <p className="text-base leading-8 text-white/60">{b.text}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-20 text-[13px] tracking-[0.3em] text-[#d7c6a5]">{t.storyValuesTitle}</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {t.storyValues.map((v: any) => (
          <div key={v.title} className="border border-white/10 bg-white/[0.02] p-7">
            <h3 className="text-2xl font-medium">{v.title}</h3>
            <p className="mt-3 text-base leading-7 text-white/60">{v.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 flex flex-wrap gap-6">
        <Link href={h("/#products")} className="bg-[#d7c6a5] px-6 py-3 text-[13px] font-medium tracking-[0.14em] text-[#111211] transition hover:bg-white">{t.exploreBtn}</Link>
        <a href="mailto:hello@kadex.vip" className="border border-white/25 px-6 py-3 text-[13px] tracking-[0.14em] transition hover:border-white/60">{t.navContact}</a>
      </div>
    </main>
  );
}
