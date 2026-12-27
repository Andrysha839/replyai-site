"use client";
import MenuShell, { useMenuLang } from "@/components/MenuShell";
import { dayName, isOff, mondayOf, sFor, weekRange } from "@/lib/shiftsI18n";
import type { WorkerView as W } from "@/lib/shifts";

function Body({ data, demo }: { data: W; demo: boolean }) {
  const { lang } = useMenuLang();
  const t = sFor(lang);
  const today = mondayOf(new Date());
  const weeks = Object.keys(data.weeks).filter((w) => w >= today).sort();
  const past = Object.keys(data.weeks).filter((w) => w < today).sort().slice(-1);
  const show = [...past, ...weeks].slice(-4);
  return (
    <div className="space-y-6 pb-8">
      {demo && <div className="border border-[#d7c6a5]/50 bg-[#d7c6a5]/10 px-3 py-2 text-center text-[12px] font-semibold tracking-[0.14em] text-[#d7c6a5]">{t.demoBanner}</div>}
      <div className="h-px w-12 bg-[#d7c6a5]" />
      <h1 className="text-[30px] font-semibold leading-tight">{data.name}</h1>
      <p className="text-white/60">{data.venue} · {t.yourShifts}</p>
      {!show.length && <p className="text-white/60">{t.noWeeks}</p>}
      {show.map((w) => (
        <section key={w} className="border border-white/15 p-4">
          <h2 className="mb-3 text-[13px] tracking-[0.18em] text-[#d7c6a5]">{weekRange(lang, w).toUpperCase()}</h2>
          <ul className="space-y-2">
            {data.weeks[w].map((c, i) => c.trim() ? (
              <li key={i} className="flex justify-between gap-3 border-b border-white/10 pb-2 last:border-0">
                <span className="text-white/70">{dayName(lang, w, i)}</span>
                <span className={isOff(c) ? "text-white/45" : "font-semibold"}>{isOff(c) ? t.off : c}</span>
              </li>
            ) : null)}
          </ul>
        </section>
      ))}
      <p className="text-xs text-white/40">{t.privacy}</p>
    </div>
  );
}
export default function WorkerView({ data, demo }: { data: W; demo: boolean }) {
  return <MenuShell product="SHIFTS"><Body data={data} demo={demo} /></MenuShell>;
}
