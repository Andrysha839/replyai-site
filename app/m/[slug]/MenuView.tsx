"use client";
import { useState } from "react";
import type { Menu } from "@/lib/menu";

const THEMES = {
  trattoria: { page: "bg-[#f6efe2] font-serif", h1: "text-4xl font-bold tracking-wide text-[#7a2e1d]", cat: "border-b-2 border-[#7a2e1d]/40 pb-1 text-xl font-semibold uppercase tracking-widest text-[#7a2e1d]", sub: "text-[#5b4a3a]" },
  moderno: { page: "bg-white font-sans", h1: "text-3xl font-bold", cat: "border-b pb-1 text-xl font-semibold", sub: "text-neutral-600" },
  notte: { page: "bg-[#14161a] font-sans !text-neutral-100", h1: "text-3xl font-bold text-[#e8c77a]", cat: "border-b border-white/20 pb-1 text-xl font-semibold text-[#e8c77a]", sub: "text-neutral-400" },
} as const;

const eur = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

export default function MenuView({ menu }: { menu: Menu }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const prices = new Map<string, number>();
  menu.categories.forEach((c) => c.items.forEach((i) => prices.set(`${c.title}|${i.name}`, i.price ?? 0)));
  const entries = Object.entries(cart).filter(([, q]) => q > 0);
  const total = entries.reduce((s, [k, q]) => s + (prices.get(k) ?? 0) * q, 0);
  const count = entries.reduce((s, [, q]) => s + q, 0);
  const add = (k: string, d: number) => setCart((c) => ({ ...c, [k]: Math.max(0, (c[k] ?? 0) + d) }));

  const th = THEMES[menu.style ?? "moderno"];
  const live = Boolean(menu.whatsapp) && !menu.demo;
  const order = () => {
    const lines = entries.map(([k, q]) => `${q} x ${k.split("|")[1]}`);
    const text = `Buongiorno, vorrei ordinare:\n${lines.join("\n")}\nTotale: ${eur(total)}`;
    window.open(`https://wa.me/${menu.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className={`min-h-screen text-neutral-900 ${th.page}`}>
    <main className="mx-auto max-w-xl px-4 pb-28 pt-8">
      {menu.demo && (
        <div className="mb-4 rounded-lg bg-amber-100 px-3 py-2 text-center text-sm font-bold tracking-wide text-amber-900">DEMO – KADEX · menu di prova, visibile 7 giorni</div>
      )}
      <h1 className={th.h1}>{menu.name}</h1>
      {menu.address && <p className={`mt-1 text-sm ${th.sub}`}>{menu.address}</p>}
      {menu.hours && <p className={`text-sm ${th.sub}`}>{menu.hours}</p>}
      {menu.categories.map((c) => (
        <section key={c.title} className="mt-8">
          <h2 className={th.cat}>{c.title}</h2>
          <ul className="divide-y divide-black/10">
            {c.items.map((i) => {
              const k = `${c.title}|${i.name}`;
              const q = cart[k] ?? 0;
              return (
                <li key={k} className="flex items-start justify-between gap-3 py-3">
                  <div>
                    <div className={`font-medium ${i.soldOut ? "text-neutral-400 line-through" : ""}`}>{i.name}{i.soldOut && <span className="ml-2 text-xs font-semibold no-underline">Esaurito</span>}</div>
                    {i.desc && <div className={`text-sm ${th.sub}`}>{i.desc}</div>}
                    {i.price != null && <div className="text-sm font-semibold">{eur(i.price)}</div>}
                  </div>
                  {live && !i.soldOut && (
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
      {menu.demo && (
        <div className="fixed inset-x-0 bottom-0 border-t bg-white p-3">
          <a href="/menu/info#ordina" className="mx-auto block w-full max-w-xl rounded-xl bg-green-600 py-3 text-center font-semibold text-white">Lo voglio · da 99 €</a>
        </div>
      )}
      {live && count > 0 && (
        <div className="fixed inset-x-0 bottom-0 border-t bg-white p-3">
          <button onClick={order} className="mx-auto block w-full max-w-xl rounded-xl bg-green-600 py-3 font-semibold text-white">
            Ordina su WhatsApp · {count} · {eur(total)}
          </button>
        </div>
      )}
    </main>
    </div>
  );
}
