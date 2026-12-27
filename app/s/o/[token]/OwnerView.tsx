"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import MenuShell, { btnLine, btnMain, inputCls, useMenuLang } from "@/components/MenuShell";
import { dayName, isOff, mondayOf, shiftWeek, sFor, weekRange } from "@/lib/shiftsI18n";

type Emp = { id: string; name: string; token: string };
type Data = { name: string; demo: boolean; employees: Emp[]; weeks: Record<string, Record<string, string[]>> };
type Status = "idle" | "dirty" | "saving" | "saved" | "error";

const rid = () => Math.random().toString(36).slice(2, 10).padEnd(8, "x");

function Body({ token, initial }: { token: string; initial: Data }) {
  const { lang } = useMenuLang();
  const t = sFor(lang);
  const demo = initial.demo;
  const [emps, setEmps] = useState<Emp[]>(initial.employees);
  const [weeks, setWeeks] = useState(initial.weeks);
  const [week, setWeek] = useState(() => mondayOf(new Date()));
  const [newName, setNewName] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [askRemove, setAskRemove] = useState<string | null>(null);
  const [askAll, setAskAll] = useState(false);
  const [gone, setGone] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const ver = useRef(0);
  const wiped = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const latest = useRef({ emps, weeks });
  useEffect(() => { latest.current = { emps, weeks }; });

  const save = useCallback(async () => {
    if (demo || wiped.current) return;
    const v = ver.current;
    setStatus("saving");
    try {
      const { emps: e, weeks: w } = latest.current;
      const r = await fetch(`/api/shifts/${token}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ employees: e.map(({ id, name }) => ({ id, name })), weeks: w }) });
      if (!r.ok) throw new Error(String(r.status));
      const d: Data = await r.json();
      const tokens = new Map(d.employees.map((x) => [x.id, x.token]));
      setEmps((cur) => cur.map((x) => ({ ...x, token: tokens.get(x.id) ?? x.token })));
      setStatus(v === ver.current ? "saved" : "dirty");
    } catch { setStatus("error"); }
  }, [demo, token]);

  const touch = useCallback(() => {
    ver.current++;
    if (demo) return;
    setStatus("dirty");
    clearTimeout(timer.current);
    timer.current = setTimeout(save, 1200);
  }, [demo, save]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const row = (id: string) => weeks[week]?.[id] ?? Array(7).fill("");
  const setCell = (id: string, i: number, val: string) => {
    const r = [...row(id)];
    r[i] = val.slice(0, 20);
    setWeeks((w) => ({ ...w, [week]: { ...(w[week] ?? {}), [id]: r } }));
    touch();
  };
  const add = () => {
    const name = newName.trim().slice(0, 40);
    if (!name || emps.length >= 30) return;
    setEmps((e) => [...e, { id: rid(), name, token: "" }]);
    setNewName("");
    touch();
  };
  const rename = (id: string, name: string) => { setEmps((e) => e.map((x) => (x.id === id ? { ...x, name: name.slice(0, 40) } : x))); touch(); };
  const remove = (id: string) => {
    setEmps((e) => e.filter((x) => x.id !== id));
    setWeeks((w) => Object.fromEntries(Object.entries(w).map(([k, v]) => { const { [id]: _x, ...rest } = v; return [k, rest]; })));
    setAskRemove(null);
    touch();
  };
  const wipe = async () => {
    clearTimeout(timer.current);
    wiped.current = true;
    if (!demo) {
      const r = await fetch(`/api/shifts/${token}`, { method: "DELETE" });
      if (!r.ok) { wiped.current = false; return setStatus("error"); }
    }
    setGone(true);
  };

  const origin = typeof location !== "undefined" ? location.origin : "";
  const linkOf = (e: Emp) => `${origin}/s/w/${demo ? "demo" : e.token}`;
  const lines = (e: Emp) => row(e.id).map((c, i) => (c.trim() ? `${dayName(lang, week, i)}: ${isOff(c) ? t.off : c.trim()}` : "")).filter(Boolean);
  const msgOne = (e: Emp) => `${t.hello} ${e.name}! ${initial.name}, ${weekRange(lang, week)}\n${lines(e).join("\n") || t.noShifts}\n${linkOf(e)}`;
  const wa = (text: string) => window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  const msgAll = () => `${initial.name}, ${weekRange(lang, week)}\n\n` + emps.map((e) => `${e.name}\n${lines(e).join("\n") || "-"}`).join("\n\n");
  const copy = async (e: Emp) => { try { await navigator.clipboard.writeText(linkOf(e)); setCopied(e.id); setTimeout(() => setCopied(null), 1500); } catch {} };

  if (gone) return <p className="py-10 text-center text-lg">{t.deletedAll}</p>;

  const statusText = status === "dirty" ? t.unsaved : status === "saving" ? t.saving : status === "saved" ? t.saved : status === "error" ? t.err : "";

  return (
    <div className="space-y-6 pb-8">
      {demo && <div className="border border-[#d7c6a5]/50 bg-[#d7c6a5]/10 px-3 py-2 text-center text-[12px] font-semibold tracking-[0.14em] text-[#d7c6a5]">{t.demoBanner}</div>}
      <div className="h-px w-12 bg-[#d7c6a5]" />
      <h1 className="text-[30px] font-semibold leading-tight">{initial.name}</h1>
      <p className="text-white/60">{t.title}. {t.sub}</p>

      <div className="flex items-center justify-between gap-2">
        <button onClick={() => setWeek(shiftWeek(week, -1))} aria-label={t.prev} className="border border-white/25 px-4 py-3 text-lg">‹</button>
        <div className="text-center"><div className="text-[12px] tracking-[0.18em] text-[#d7c6a5]">{t.week.toUpperCase()}</div><div data-testid="range" className="text-lg font-semibold">{weekRange(lang, week)}</div></div>
        <button onClick={() => setWeek(shiftWeek(week, 1))} aria-label={t.next} className="border border-white/25 px-4 py-3 text-lg">›</button>
      </div>

      <div className="space-y-5">
        {emps.map((e) => (
          <section key={e.id} className="space-y-3 border border-white/15 p-4" data-testid={`emp-${e.name}`}>
            <div className="flex items-center gap-2">
              <input value={e.name} onChange={(ev) => rename(e.id, ev.target.value)} aria-label={t.namePh} className={`${inputCls} font-semibold`} />
              {askRemove === e.id ? (
                <button onClick={() => remove(e.id)} className="shrink-0 border border-red-400/60 px-3 py-3 text-sm text-red-300">{t.remove}?</button>
              ) : (
                <button onClick={() => setAskRemove(e.id)} aria-label={t.remove} className="shrink-0 border border-white/20 px-3 py-3 text-white/60">✕</button>
              )}
            </div>
            {askRemove === e.id && <p className="text-sm text-amber-300">{t.removeAsk}</p>}
            <div className="space-y-2">
              {row(e.id).map((c, i) => (
                <div key={i} className="grid grid-cols-[7.5rem_1fr_auto] items-center gap-2">
                  <span className="text-sm text-white/70">{dayName(lang, week, i)}</span>
                  <input value={c} onChange={(ev) => setCell(e.id, i, ev.target.value)} placeholder={t.cellPh} aria-label={`${e.name} ${dayName(lang, week, i)}`} className={`${inputCls} !py-2.5`} />
                  <button onClick={() => setCell(e.id, i, isOff(c) ? "" : t.off)} className={`border px-2 py-2.5 text-xs ${isOff(c) ? "border-[#d7c6a5] text-[#d7c6a5]" : "border-white/20 text-white/50"}`}>{t.off}</button>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => wa(msgOne(e))} disabled={!e.token && !demo} className={`${btnMain} !px-3 !py-3 !text-[12px] disabled:opacity-40`}>{t.sendOne}</button>
              <button onClick={() => copy(e)} disabled={!e.token && !demo} className={`${btnLine} !px-3 !py-3 !text-[12px] disabled:opacity-40`}>{copied === e.id ? t.copied : t.copy}</button>
            </div>
          </section>
        ))}
      </div>

      <div className="flex gap-2">
        <input value={newName} onChange={(e) => setNewName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder={t.namePh} aria-label={t.people} className={inputCls} />
        <button onClick={add} className="shrink-0 border border-[#d7c6a5] px-5 text-sm tracking-[0.1em] text-[#d7c6a5]">{t.add}</button>
      </div>

      {emps.length > 0 && <button onClick={() => wa(msgAll())} className={btnLine}>{t.sendAll}</button>}
      <div className="flex items-center justify-between text-sm text-white/60">
        <span data-testid="status">{statusText}</span>
        {!demo && <button onClick={() => { clearTimeout(timer.current); save(); }} className="underline">{t.save}</button>}
      </div>
      <p className="text-xs text-white/40">{t.linkNote} {t.privacy}</p>

      <div className="border-t border-white/10 pt-5">
        {askAll ? (
          <div className="space-y-3">
            <p className="text-sm text-amber-300">{t.deleteAsk}</p>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={wipe} className="border border-red-400/60 px-3 py-3 text-sm text-red-300">{t.confirmYes}</button>
              <button onClick={() => setAskAll(false)} className={`${btnLine} !px-3 !py-3 !text-[12px]`}>{t.cancel}</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setAskAll(true)} className="text-sm text-white/45 underline">{t.deleteAll}</button>
        )}
      </div>
    </div>
  );
}

export default function OwnerView({ token, initial }: { token: string; initial: Data }) {
  return <MenuShell product="SHIFTS"><Body token={token} initial={initial} /></MenuShell>;
}
