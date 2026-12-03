"use client";

import { useEffect, useState } from "react";
import { MENU_STYLES, type MenuCategory, type MenuStyle } from "@/lib/menu";

type Lang = "it" | "en";

const S = {
  it: {
    title: "Il tuo menu",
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
    confirm: "Controllato, ok",
    mPrices: "Prezzi",
    mDishes: "Piatti",
    mSections: "Sezioni",
  },
  en: {
    title: "Your menu",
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
    confirm: "Checked, OK",
    mPrices: "Prices",
    mDishes: "Dishes",
    mSections: "Sections",
  },
};

const DEMO_CATS: MenuCategory[] = [
  { title: "Pizze", items: [{ name: "Margherita", desc: "Pomodoro, mozzarella", price: 7 }, { name: "Diavola", price: 9 }] },
];

const input = "mt-1 w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-[16px] outline-none focus:border-black/50";
const card = "rounded-3xl border border-black/10 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6";
const btn = "inline-flex min-h-12 items-center justify-center rounded-full px-5 text-[16px] font-semibold disabled:opacity-60";

type Mode = "prices" | "dishes" | "sections";

export function MenuEditor({ api, lang, liveUrl, demo }: { api: string; lang: Lang; liveUrl?: string; demo: boolean }) {
  const t = S[lang];
  const [cats, setCats] = useState<MenuCategory[] | null>(demo ? DEMO_CATS : null);
  const [state, setState] = useState<"" | "busy" | "saved" | "err">("");
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("prices");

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

  if (!open) {
    return (
      <section className={card}>
        <h2 className="text-[18px] font-bold">{t.title}</h2>
        <p className="mt-1 text-[15px] text-black/55">{t.hint}</p>
        <button type="button" onClick={() => setOpen(true)} className={`${btn} mt-4 bg-[#151614] text-white`}>
          Menu
        </button>
      </section>
    );
  }

  const full = mode === "dishes";
  const modes: [Mode, string][] = [
    ["prices", t.mPrices],
    ["dishes", t.mDishes],
    ["sections", t.mSections],
  ];

  return (
    <section className={card}>
      <h2 className="text-[18px] font-bold">{t.title}</h2>
      <div className="mt-3 flex gap-2">
        {modes.map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`min-h-11 flex-1 rounded-full border px-3 text-[15px] font-medium ${mode === m ? "border-[#151614] bg-[#151614] text-white" : "border-black/15"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-4 space-y-6">
        {cats.map((c, ci) => (
          <div key={ci} className="space-y-3">
            {mode === "prices" ? (
              <div className="text-[15px] font-bold uppercase tracking-wide text-black/60">{c.title}</div>
            ) : (
            <div className="flex items-end gap-2">
              <label className="block flex-1">
                <span className="text-[13px] font-medium text-black/60">{t.cat}</span>
                <input value={c.title} className={input} onChange={(e) => touch((n) => (n[ci].title = e.target.value))} />
              </label>
              <button type="button" className="min-h-11 px-2 text-[14px] text-red-700" onClick={() => touch((n) => n.splice(ci, 1))}>
                {t.del}
              </button>
            </div>
            )}
            {mode !== "sections" && c.items.map((i, ii) => (
              mode === "prices" ? (
              <div key={ii} className="flex items-center gap-2">
                <div className={`flex-1 text-[16px] ${i.soldOut ? "text-black/40 line-through" : ""}`}>{i.check && <button type="button" title="OK" onClick={() => touch((n) => (n[ci].items[ii].check = undefined))} className="mr-1">⚠</button>}{i.name || "—"}</div>
                <input
                  inputMode="decimal"
                  aria-label={t.price}
                  value={i.price ?? ""}
                  className={`${input} !mt-0 w-24`}
                  onChange={(e) =>
                    touch((n) => {
                      const v = parseFloat(e.target.value.replace(",", "."));
                      n[ci].items[ii].price = isFinite(v) ? v : undefined;
                    })
                  }
                />
                <label className="flex min-h-11 items-center gap-1 text-[13px]">
                  <input type="checkbox" className="h-5 w-5" checked={i.soldOut === true} onChange={(e) => touch((n) => (n[ci].items[ii].soldOut = e.target.checked || undefined))} />
                  {t.soldOut}
                </label>
              </div>
              ) : (
              <div key={ii} className="space-y-2 rounded-2xl bg-black/[0.03] p-3">
                {i.check && (
                  <button type="button" onClick={() => touch((n) => (n[ci].items[ii].check = undefined))} className="min-h-11 rounded-full bg-amber-100 px-3 text-[13px] font-semibold text-amber-900">
                    ⚠ {t.confirm}
                  </button>
                )}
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
              )
            ))}
            {full && (
            <button type="button" className="min-h-11 text-[15px] font-semibold underline" onClick={() => touch((n) => n[ci].items.push({ name: "" }))}>
              {t.addItem}
            </button>
            )}
          </div>
        ))}
        {mode === "sections" && (
        <button type="button" className="min-h-11 text-[15px] font-semibold underline" onClick={() => touch((n) => n.push({ title: "", items: [{ name: "" }] }))}>
          {t.addCat}
        </button>
        )}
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

const AI = {
  it: {
    title: "Crea il menu con l'IA",
    hint: "L'IA legge le tue foto, trascrive piatti e prezzi e crea il menu. Poi scegli lo stile. Controlla sempre i prezzi.",
    go: "Crea il menu",
    busy: "Sto leggendo il menu… (fino a 1 minuto)",
    regen: "Rileggi le foto",
    err: "Non ci sono riuscito. Riprova o scrivici.",
    noai: "Il servizio non è ancora attivo. Ti scriviamo noi.",
    style: "Scegli lo stile",
    names: { trattoria: "Trattoria", moderno: "Moderno", notte: "Notte" },
    checked: "Controllato due volte dall'IA. Ecco cosa guardare:",
    unchecked: "Controlla bene piatti e prezzi prima di approvare.",
    checkHint: "I piatti con ⚠ nel menu sono da confermare.",
    qr: "QR code da stampare",
    qrHint: "Per i tavoli: apri, premi Stampa e scegli «Salva come PDF».",
  },
  en: {
    title: "Create the menu with AI",
    hint: "AI reads your photos, transcribes dishes and prices and builds the menu. Then pick a style. Always double-check prices.",
    go: "Create the menu",
    busy: "Reading the menu… (up to 1 minute)",
    regen: "Read the photos again",
    err: "Something went wrong. Try again or message us.",
    noai: "This service is not active yet. We'll write to you.",
    style: "Pick a style",
    names: { trattoria: "Trattoria", moderno: "Modern", notte: "Night" },
    checked: "Double-checked by AI. Here is what to look at:",
    unchecked: "Check dishes and prices carefully before approving.",
    checkHint: "Items marked ⚠ in the menu need your confirmation.",
    qr: "Printable QR code",
    qrHint: "For tables: open it, press Print and choose “Save as PDF”.",
  },
};

export function MenuStudio({
  api,
  lang,
  slug,
  hasFiles,
  currentStyle,
  check,
  demo,
  onChange,
}: {
  api: string;
  lang: Lang;
  slug?: string;
  hasFiles: boolean;
  currentStyle?: MenuStyle;
  check?: { issues: { where: string; note: string }[]; verified: boolean };
  demo: boolean;
  onChange: () => void;
}) {
  const t = AI[lang];
  const [state, setState] = useState<"" | "busy" | "err" | "noai">("");
  const [style, setStyle] = useState<MenuStyle>(currentStyle ?? "trattoria");
  const [rev, setRev] = useState(0);

  const generate = async () => {
    if (demo) return;
    setState("busy");
    const res = await fetch(`${api}/generate`, { method: "POST" }).catch(() => null);
    if (res?.ok) {
      setState("");
      setRev((n) => n + 1);
      onChange();
    } else setState(res?.status === 501 ? "noai" : "err");
  };

  const pick = async (s: MenuStyle) => {
    setStyle(s);
    if (!demo) await fetch(`${api}/style`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ style: s }) }).catch(() => null);
  };

  if (!slug && !hasFiles) return null;
  return (
    <section className={card}>
      <h2 className="text-[18px] font-bold">{t.title}</h2>
      {!slug && <p className="mt-1 text-[15px] text-black/55">{t.hint}</p>}
      {(!slug || state === "busy") && (
        <button type="button" onClick={generate} disabled={state === "busy"} className={`${btn} mt-4 bg-[#151614] text-white`}>
          {state === "busy" ? t.busy : t.go}
        </button>
      )}
      {state === "err" && <p className="mt-2 text-[14px] text-red-700">{t.err}</p>}
      {state === "noai" && <p className="mt-2 text-[14px] text-black/60">{t.noai}</p>}
      {slug && (
        <>
          {check && (
            <div className="mt-3 rounded-2xl bg-[#f6efe2] p-4 text-[14px]">
              <div className="font-semibold">{check.verified ? t.checked : t.unchecked}</div>
              {check.issues.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {check.issues.map((i, n) => (
                    <li key={n}>
                      {i.where && <b>{i.where}: </b>}
                      {i.note}
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-2 text-black/55">{t.checkHint}</p>
            </div>
          )}
          <div className="mt-4 text-[15px] font-medium">{t.style}</div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {MENU_STYLES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => pick(s)}
                className={`overflow-hidden rounded-2xl border-2 text-left ${style === s ? "border-[#151614]" : "border-black/10"}`}
              >
                <div className="pointer-events-none h-56 w-full overflow-hidden">
                  {!demo && (
                    <iframe
                      key={`${s}-${rev}`}
                      src={`/m/${slug}?style=${s}`}
                      title={s}
                      tabIndex={-1}
                      className="h-[560px] w-[250%] origin-top-left scale-[0.4] border-0"
                    />
                  )}
                </div>
                <div className="px-2 py-2 text-center text-[14px] font-semibold">{t.names[s]}</div>
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={`/m/${slug}/qr`} target="_blank" rel="noopener noreferrer" className="text-[15px] font-semibold underline">
              {t.qr}
            </a>
            <button type="button" onClick={generate} className="min-h-11 text-[14px] underline">
              {t.regen}
            </button>
          </div>
          <p className="text-[13px] text-black/50">{t.qrHint}</p>
        </>
      )}
    </section>
  );
}
