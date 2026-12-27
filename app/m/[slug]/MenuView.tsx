"use client";
import { useEffect, useState } from "react";
import { LANGS, RTL } from "@/lib/langs";
import { guestLang, saveGuestLang, uiFor } from "@/lib/menuI18n";
import type { Menu } from "@/lib/menu";

const eur = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

const ORDER_TXT: Record<string, { hello: string; total: string; name: string; when: string; guestLang: string }> = {
  it: { hello: "Buongiorno, vorrei ordinare:", total: "Totale", name: "Nome", when: "Ritiro/consegna", guestLang: "il cliente legge il menu in" },
  en: { hello: "Hello, I'd like to order:", total: "Total", name: "Name", when: "Pickup/delivery", guestLang: "customer reads the menu in" },
};

export default function MenuView({ menu }: { menu: Menu }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const prices = new Map<string, number>();
  menu.categories.forEach((c) => c.items.forEach((i) => prices.set(`${c.title}|${i.name}`, i.price ?? 0)));
  const entries = Object.entries(cart).filter(([, q]) => q > 0);
  const total = entries.reduce((s, [k, q]) => s + (prices.get(k) ?? 0) * q, 0);
  const count = entries.reduce((s, [, q]) => s + q, 0);
  const add = (k: string, d: number) => setCart((c) => ({ ...c, [k]: Math.max(0, (c[k] ?? 0) + d) }));

  const isDemo = Boolean(menu.demo) || menu.slug === "demo";
  const live = Boolean(menu.whatsapp) || isDemo;
  const [lang, setLang] = useState("it");
  useEffect(() => setLang(guestLang()), []);
  const ui = uiFor(lang);
  const venueLang = menu.lang || "it";
  const vui = uiFor(venueLang); // замовлення завжди мовою закладу
  const trLang = menu.tr?.[lang];
  const catTitle = (ci: number, orig: string) => (lang !== venueLang && trLang?.categories[ci]?.title) || orig;
  const itemDesc = (ci: number, ii: number, orig?: string) => (lang !== venueLang && trLang?.categories[ci]?.items[ii]?.desc) || orig;
  const [who, setWho] = useState("");
  const [when, setWhen] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const order = () => {
    const lines = entries.map(([k, q]) => `${q} x ${k.split("|")[1]}`);
    const L = ORDER_TXT[venueLang] ?? ORDER_TXT.en;
    const text = `${L.hello}\n${lines.join("\n")}\n${L.total}: ${eur(total)}${who.trim() ? `\n${L.name}: ${who.trim().slice(0, 60)}` : ""}${when.trim() ? `\n${L.when}: ${when.trim().slice(0, 60)}` : ""}${lang !== venueLang ? `\n(${L.guestLang}: ${LANGS.find((x) => x.code === lang)?.name ?? lang})` : ""}`;
    if (isDemo || !menu.whatsapp) {
      setPreview(text);
      return;
    }
    window.open(`https://wa.me/${menu.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-white">
    <main lang={lang} dir={RTL.includes(lang) ? "rtl" : "ltr"} className="mx-auto max-w-xl px-4 pb-28 pt-8 text-neutral-900">
      <div className="mb-3 flex justify-end">
        <label className="flex items-center gap-2 text-sm text-neutral-600">
          {ui.language}
          <select value={lang} onChange={(e) => { setLang(e.target.value); saveGuestLang(e.target.value); }} className="rounded-lg border border-neutral-300 bg-white px-2 py-1 text-sm text-neutral-900">
            {LANGS.map((l) => <option key={l.code} value={l.code}>{l.abbr} · {l.name}</option>)}
          </select>
        </label>
      </div>
      {isDemo && (
        <div className="mb-4 rounded-lg bg-amber-100 px-3 py-2 text-center text-sm font-bold tracking-wide text-amber-900">{ui.demoBanner}{menu.demo ? ui.demoDays : ""}</div>
      )}
      <h1 className="text-3xl font-bold">{menu.name}</h1>
      {lang !== venueLang && !trLang && menu.categories.some((c) => c.items.some((i) => i.desc)) && (
        <p className="mt-2 text-xs text-neutral-500">{ui.originalNote}</p>
      )}
      {menu.address && <p className="mt-1 text-sm text-neutral-600">{menu.address}</p>}
      {menu.hours && <p className="text-sm text-neutral-600">{menu.hours}</p>}
      {menu.categories.map((c, ci) => (
        <section key={c.title} className="mt-8">
          <h2 className="border-b pb-1 text-xl font-semibold">{catTitle(ci, c.title)}</h2>
          <ul className="divide-y">
            {c.items.map((i, ii) => {
              const k = `${c.title}|${i.name}`;
              const q = cart[k] ?? 0;
              return (
                <li key={k} className="flex items-start justify-between gap-3 py-3">
                  <div>
                    <div className="font-medium">{i.name}</div>
                    {itemDesc(ci, ii, i.desc) && <div className="text-sm text-neutral-600">{itemDesc(ci, ii, i.desc)}</div>}
                    {i.price != null && <div className="text-sm font-semibold">{eur(i.price)}</div>}
                  </div>
                  {live && (
                    <div className="flex shrink-0 items-center gap-2">
                      {q > 0 && (
                        <>
                          <button aria-label="−" onClick={() => add(k, -1)} className="h-8 w-8 rounded-full border text-lg">−</button>
                          <span className="w-4 text-center">{q}</span>
                        </>
                      )}
                      <button aria-label="+" onClick={() => add(k, 1)} className="h-8 w-8 rounded-full bg-green-600 text-lg text-white">+</button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {isDemo && count === 0 && (
        <div className="fixed inset-x-0 bottom-0 border-t bg-white p-3">
          <a href="/menu/info#ordina" className="mx-auto block w-full max-w-xl rounded-xl bg-green-600 py-3 text-center font-semibold text-white">{ui.demoCta}</a>
        </div>
      )}
      {live && count > 0 && (
        <div className="fixed inset-x-0 bottom-0 space-y-2 border-t bg-white p-3">
          <div className="mx-auto flex max-w-xl gap-2">
            <input value={who} onChange={(e) => setWho(e.target.value)} placeholder={ui.yourName} className="w-1/2 rounded-lg border border-neutral-300 px-3 py-2 text-sm" />
            <input value={when} onChange={(e) => setWhen(e.target.value)} placeholder={ui.pickupTime} className="w-1/2 rounded-lg border border-neutral-300 px-3 py-2 text-sm" />
          </div>
          <button onClick={order} className="mx-auto block w-full max-w-xl rounded-xl bg-green-600 py-3 font-semibold text-white">
            {ui.order} · {count} · {eur(total)}
          </button>
        </div>
      )}
    </main>
    {preview && (
      <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-3 sm:items-center" onClick={() => setPreview(null)}>
        <div className="w-full max-w-sm rounded-2xl bg-white p-4 text-neutral-900" onClick={(e) => e.stopPropagation()}>
          <p className="text-sm font-semibold text-green-700">{ui.previewTitle}</p>
          <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-green-50 p-3 text-sm">{preview}</pre>
          <p className="mt-3 text-xs text-neutral-600">{ui.previewNote}</p>
          <button onClick={() => setPreview(null)} className="mt-4 w-full rounded-xl bg-green-600 py-3 font-semibold text-white">OK</button>
        </div>
      </div>
    )}
    </div>
  );
}
