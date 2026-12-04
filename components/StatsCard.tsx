"use client";
import { useEffect, useState } from "react";

type Stats = { days: { d: string; leads: number; revenue: number }[]; leads: number; paid: number; revenue: number; byProduct: Record<string, number> };
const L: Record<string, string[]> = {
  uk: ["Аналітика · 14 днів", "Заявки", "Оплачено", "Дохід"],
  en: ["Analytics · 14 days", "Leads", "Paid", "Revenue"],
  it: ["Analisi · 14 giorni", "Richieste", "Pagati", "Incassi"],
  pl: ["Analityka · 14 dni", "Zgłoszenia", "Opłacone", "Przychód"],
};

// Admin-only analytics card for the Telegram Mini App (hidden for everyone else).
export default function StatsCard({ initData, lang }: { initData: string; lang: string }) {
  const [s, setS] = useState<Stats | null>(null);
  const [at, setAt] = useState("");
  useEffect(() => {
    if (!initData) return;
    const load = () =>
      fetch("/api/tg/stats", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ initData }) })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d) {
            setS(d);
            setAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
          }
        })
        .catch(() => {});
    load();
    const id = setInterval(load, 30000); // live: refresh every 30 s
    const vis = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", vis);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [initData]);
  if (!s) return null;
  const l = L[lang] ?? L.en;
  const max = Math.max(1, ...s.days.map((d) => d.leads));
  const top = Object.entries(s.byProduct).sort((a, b) => b[1] - a[1]).slice(0, 3);
  return (
    <section className="mb-7 border border-[#d7c6a5]/40 bg-white/[0.03] p-4">
      <h2 className="mb-3 text-[11px] tracking-[0.25em] text-[#d7c6a5]">{l[0].toUpperCase()} <span className="ml-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-green-400 align-middle" /> <span className="text-white/40">{at}</span></h2>
      <div className="grid grid-cols-3 gap-2">
        {[[l[1], String(s.leads)], [l[2], String(s.paid)], [l[3], `€${Math.round(s.revenue)}`]].map(([k, v]) => (
          <div key={k} className="bg-white/[0.05] p-3">
            <div className="text-[10px] text-white/50">{k}</div>
            <div className="mt-1 text-xl font-semibold">{v}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex h-20 items-end gap-1" aria-hidden>
        {s.days.map((d, i) => (
          <div key={d.d} className={`flex-1 ${i === s.days.length - 1 ? "bg-[#d7c6a5]" : "bg-white/20"}`} style={{ height: `${Math.max(6, (d.leads / max) * 100)}%` }} title={`${d.d}: ${d.leads}`} />
        ))}
      </div>
      {top.length > 0 && <p className="mt-3 text-xs text-white/55">{top.map(([k, v]) => `${k} ${v}`).join(" · ")}</p>}
    </section>
  );
}
