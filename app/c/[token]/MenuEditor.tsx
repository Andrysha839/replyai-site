"use client";

import { useEffect, useState } from "react";
import type { MenuCategory } from "@/lib/menu";

type Lang = "it" | "en";

const S = {
  it: {
    title: "Modifica il tuo menu",
    hint: "Cambia nomi, prezzi e piatti. Le modifiche vanno online subito.",
    cat: "Categoria",
    name: "Nome",
    desc: "Descrizione",
    price: "Prezzo €",
    soldOut: "Esaurito",
    addItem: "+ Piatto",
    addCat: "+ Categoria",
    del: "Elimina",
    save: "Salva e pubblica",
    saved: "Pubblicato ✓",
    err: "Errore, riprova.",
    open: "Apri il menu online",
    sub: "Abbonamento",
    subHint: "Cambia carta, vedi le fatture o disdici.",
    manage: "Gestisci abbonamento",
  },
  en: {
    title: "Edit your menu",
    hint: "Change names, prices and dishes. Changes go live right away.",
    cat: "Category",
    name: "Name",
    desc: "Description",
    price: "Price €",
    soldOut: "Sold out",
    addItem: "+ Item",
    addCat: "+ Category",
    del: "Delete",
    save: "Save and publish",
    saved: "Published ✓",
    err: "Error, try again.",
    open: "Open the live menu",
    sub: "Subscription",
    subHint: "Change card, see invoices or cancel.",
    manage: "Manage subscription",
  },
};

const DEMO_CATS: MenuCategory[] = [
  { title: "Pizze", items: [{ name: "Margherita", desc: "Pomodoro, mozzarella", price: 7 }, { name: "Diavola", price: 9 }] },
];

const input = "mt-1 w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-[16px] outline-none focus:border-black/50";
const card = "rounded-3xl border border-black/10 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6";
const btn = "inline-flex min-h-12 items-center justify-center rounded-full px-5 text-[16px] font-semibold disabled:opacity-60";

export function MenuEditor({ api, lang, liveUrl, demo }: { api: string; lang: Lang; liveUrl?: string; demo: boolean }) {
  const t = S[lang];
  const [cats, setCats] = useState<MenuCategory[] | null>(demo ? DEMO_CATS : null);
  const [state, setState] = useState<"" | "busy" | "saved" | "err">("");

  useEffect(() => {
    if (demo) return;
    fetch(`${api}/menu`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setCats(d?.categories ?? []))
      .catch(() => setCats([]));
  }, [api, demo]);

  if (cats === null) return null;
  if (!cats.length && !demo) return null;

  const touch = (fn: (c: MenuCategory[]) => void) => {
    const next = structuredClone(cats);
    fn(next);
    setCats(next);
    setState("");
  };

  const save = async () => {
    setState("busy");
    if (demo) return setTimeout(() => setState("saved"), 400);
    const res = await fetch(`${api}/menu`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ categories: cats }),
    }).catch(() => null);
    setState(res?.ok ? "saved" : "err");
  };

  return (
    <section className={card}>
      <h2 className="text-[18px] font-bold">{t.title}</h2>
      <p className="mt-1 text-[15px] text-black/55">{t.hint}</p>
      <div className="mt-4 space-y-6">
        {cats.map((c, ci) => (
          <div key={ci} className="space-y-3">
            <div className="flex items-end gap-2">
              <label className="block flex-1">
                <span className="text-[13px] font-medium text-black/60">{t.cat}</span>
                <input value={c.title} className={input} onChange={(e) => touch((n) => (n[ci].title = e.target.value))} />
              </label>
              <button type="button" className="min-h-11 px-2 text-[14px] text-red-700" onClick={() => touch((n) => n.splice(ci, 1))}>
                {t.del}
              </button>
            </div>
            {c.items.map((i, ii) => (
              <div key={ii} className="space-y-2 rounded-2xl bg-black/[0.03] p-3">
                <div className="flex gap-2">
                  <label className="block flex-1">
                    <span className="text-[13px] text-black/60">{t.name}</span>
                    <input value={i.name} className={input} onChange={(e) => touch((n) => (n[ci].items[ii].name = e.target.value))} />
                  </label>
                  <label className="block w-24">
                    <span className="text-[13px] text-black/60">{t.price}</span>
                    <input
                      inputMode="decimal"
                      value={i.price ?? ""}
                      className={input}
                      onChange={(e) =>
                        touch((n) => {
                          const v = parseFloat(e.target.value.replace(",", "."));
                          n[ci].items[ii].price = isFinite(v) ? v : undefined;
                        })
                      }
                    />
                  </label>
                </div>
                <input
                  value={i.desc ?? ""}
                  placeholder={t.desc}
                  className={input}
                  onChange={(e) => touch((n) => (n[ci].items[ii].desc = e.target.value || undefined))}
                />
                <div className="flex items-center justify-between">
                  <label className="flex min-h-11 items-center gap-2 text-[15px]">
                    <input
                      type="checkbox"
                      className="h-5 w-5"
                      checked={i.soldOut === true}
                      onChange={(e) => touch((n) => (n[ci].items[ii].soldOut = e.target.checked || undefined))}
                    />
                    {t.soldOut}
                  </label>
                  <button type="button" className="min-h-11 px-2 text-[14px] text-red-700" onClick={() => touch((n) => n[ci].items.splice(ii, 1))}>
                    {t.del}
                  </button>
                </div>
              </div>
            ))}
            <button type="button" className="min-h-11 text-[15px] font-semibold underline" onClick={() => touch((n) => n[ci].items.push({ name: "" }))}>
              {t.addItem}
            </button>
          </div>
        ))}
        <button type="button" className="min-h-11 text-[15px] font-semibold underline" onClick={() => touch((n) => n.push({ title: "", items: [{ name: "" }] }))}>
          {t.addCat}
        </button>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" onClick={save} disabled={state === "busy"} className={`${btn} bg-[#151614] text-white`}>
          {state === "saved" ? t.saved : t.save}
        </button>
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="text-[15px] underline">
            {t.open}
          </a>
        )}
      </div>
      {state === "err" && <p className="mt-2 text-[14px] text-red-700">{t.err}</p>}
    </section>
  );
}

export function BillingCard({ api, lang, demo }: { api: string; lang: Lang; demo: boolean }) {
  const t = S[lang];
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);
  const go = async () => {
    if (demo) return;
    setBusy(true);
    setErr(false);
    const res = await fetch(`${api}/billing`, { method: "POST" }).catch(() => null);
    const d = res?.ok ? await res.json().catch(() => null) : null;
    if (d?.url) window.location.href = d.url;
    else {
      setBusy(false);
      setErr(true);
    }
  };
  return (
    <section className={card}>
      <h2 className="text-[18px] font-bold">{t.sub}</h2>
      <p className="mt-1 text-[15px] text-black/55">{t.subHint}</p>
      <button type="button" onClick={go} disabled={busy} className={`${btn} mt-4 border border-black/15 bg-white`}>
        {t.manage}
      </button>
      {err && <p className="mt-2 text-[14px] text-red-700">{t.err}</p>}
    </section>
  );
}
