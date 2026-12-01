"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSite } from "./SiteShell";
import { BUSINESSES, BUSINESS_EVENT, getPack, readBusiness, writeBusiness, type BusinessId } from "@/lib/businesses";

export function useBusiness() {
  const [b, setB] = useState<BusinessId | "other" | null>(null);
  useEffect(() => {
    const sync = () => setB(readBusiness());
    sync();
    window.addEventListener(BUSINESS_EVENT, sync);
    return () => window.removeEventListener(BUSINESS_EVENT, sync);
  }, []);
  return b;
}

export default function BusinessPicker() {
  const { lang, h } = useSite();
  const ui = getPack(lang).ui;
  const labels = getPack(lang).labels;
  const current = useBusiness();
  const chip = (active: boolean) =>
    `border px-4 py-3 text-base transition ${active ? "border-[#d7c6a5] bg-[#d7c6a5] text-[#111211]" : "border-white/20 bg-white/[0.03] text-white/80 hover:border-white/50"}`;
  return (
    <div className="mb-14 border border-white/10 bg-white/[0.02] p-6 md:p-8">
      <span className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">{ui.kicker}</span>
      <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em] md:text-3xl">{ui.title}</h3>
      <p className="mt-2 text-base text-white/55">{ui.hint}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {BUSINESSES.map((b) => (
          <button key={b.id} type="button" aria-pressed={current === b.id} onClick={() => writeBusiness(current === b.id ? null : b.id)} className={chip(current === b.id)}>
            {labels[b.id]}
          </button>
        ))}
        <button type="button" aria-pressed={current === "other"} onClick={() => writeBusiness(current === "other" ? null : "other")} className={chip(current === "other")}>
          {ui.other}
        </button>
      </div>
      {current === "other" && (
        <p className="mt-6 text-base leading-7 text-white/65">
          {ui.otherNote}{" "}
          <Link href={h("/?p=other#contact")} className="border-b border-[#d7c6a5] pb-0.5 text-[#d7c6a5]">{ui.otherCta} →</Link>
        </p>
      )}
    </div>
  );
}
