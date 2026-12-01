"use client";
import Link from "next/link";
import { useSite } from "./SiteShell";
import ProductIcon from "./ProductIcon";

export function ProductCard({ p }: { p: any }) {
  const { t, h } = useSite();
  return (
    <Link
      href={h(`/products/${p.slug}`)}
      className="group flex flex-col border border-white/10 bg-white/[0.02] p-7 transition hover:border-[#d7c6a5] hover:bg-white/[0.04]"
    >
      <div className="mb-6 flex items-start justify-between gap-3">
        <ProductIcon slug={p.slug} size={56} />
        {p.soon && <span className="border border-white/25 px-2 py-1 text-[12px] tracking-[0.2em] text-white/70">{t.soonLabel}</span>}
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[13px] tracking-[0.2em] text-[#d7c6a5]">{p.label}</span>
      </div>
      <h3 className="mt-5 text-3xl font-medium tracking-[-0.04em]">{p.name}</h3>
      <p className="mt-4 flex-1 text-base leading-7 text-white/60">{p.tagline}</p>
      <span className="mt-8 text-[13px] tracking-[0.18em] text-white/60 transition group-hover:text-[#d7c6a5]">{t.readMore} →</span>
    </Link>
  );
}
