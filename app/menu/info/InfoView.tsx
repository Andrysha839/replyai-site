"use client";
import MenuShell, { btnLine, btnMain, useMenuLang } from "@/components/MenuShell";
import { pageStr } from "@/lib/menuPages";
import LeadForm from "./LeadForm";

function Body({ wa }: { wa: string }) {
  const { lang } = useMenuLang();
  const t = pageStr(lang);
  const steps = [[t.s1t, t.s1d], [t.s2t, t.s2d], [t.s3t, t.s3d]];
  return (
    <div className="space-y-12">
      <section className="space-y-5">
        <div className="h-px w-12 bg-[#d7c6a5]" />
        <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.01em]">{t.title}</h1>
        <p className="text-lg text-white/65">{t.sub}</p>
        <div className="space-y-3 pt-2">
          <a href="/menu/demo" className={btnMain}>{t.tryIt}</a>
          <a href="/m/demo" className={btnLine}>{t.seeDemo}</a>
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-[13px] tracking-[0.25em] text-[#d7c6a5] uppercase">{t.how}</h2>
        <ol className="divide-y divide-white/10 border-y border-white/10">
          {steps.map(([h, d], i) => (
            <li key={h} className="flex gap-4 py-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/25 text-sm text-[#d7c6a5]">{i + 1}</span>
              <div><div className="font-medium">{h}</div><div className="text-[15px] text-white/60">{d}</div></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border border-white/15 bg-[#181917] p-6">
        <h2 className="text-[13px] tracking-[0.25em] text-[#d7c6a5] uppercase">{t.price}</h2>
        <p className="mt-3 text-5xl font-semibold">150 € <span className="text-base font-normal text-white/50">{t.once}</span></p>
        <p className="mt-3 text-[15px] text-white/65">{t.priceNote}</p>
        <p className="mt-4 border-l-2 border-[#d7c6a5] pl-3 text-[14px] text-white/75">{t.launch}</p>
      </section>

      <section id="ordina" className="space-y-3">
        <h2 className="text-[13px] tracking-[0.25em] text-[#d7c6a5] uppercase">{t.iWant}</h2>
        <a href="https://buy.stripe.com/3cI8wOctZ64w3hZ2P8bZe02" className={btnMain}>{t.pay150}</a>
        <a href="https://buy.stripe.com/bJe6oGfGb50saKr75obZe03" className={btnLine}>{t.pay99}</a>
        {wa ? <a href={`https://wa.me/${wa}?text=${encodeURIComponent("Buongiorno, vorrei vedere il menu digitale per il mio locale.")}`} className={btnLine}>WhatsApp</a> : null}
        <p className="pt-4 text-[15px] text-white/55">{t.orLeave}</p>
        <LeadForm />
        <p className="text-xs text-white/40">{t.consent}</p>
      </section>
    </div>
  );
}

export default function InfoView({ wa }: { wa: string }) {
  return <MenuShell><Body wa={wa} /></MenuShell>;
}
