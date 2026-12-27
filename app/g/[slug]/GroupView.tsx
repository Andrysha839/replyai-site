"use client";
import { useState } from "react";
import MenuShell, { btnMain, inputCls, useMenuLang } from "@/components/MenuShell";
import { gFor } from "@/lib/groupI18n";
import { uiFor } from "@/lib/menuI18n";
import { groupTotal, type GroupVenue } from "@/lib/group";

const eur = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;

function Body({ venue }: { venue: GroupVenue }) {
  const { lang } = useMenuLang();
  const t = gFor(lang);
  const venueLang = venue.lang || "it";
  const tr = lang !== venueLang ? venue.tr?.[lang] : undefined;
  const title = (i: number) => tr?.menus[i]?.title || venue.menus[i].title;
  const courses = (i: number) => tr?.menus[i]?.courses ?? venue.menus[i].courses;
  const drinksLabel = tr?.drinks || venue.drinks?.label;
  const [sel, setSel] = useState(venue.menus[0]?.id);
  const [adults, setAdults] = useState(venue.minGuests ?? 10);
  const [kids, setKids] = useState(0);
  const [drinks, setDrinks] = useState(false);
  const [date, setDate] = useState("");
  const [who, setWho] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const m = venue.menus.find((x) => x.id === sel) ?? venue.menus[0];
  const sum = groupTotal(m, adults, kids, drinks ? venue.drinks : undefined);
  const guests = adults + kids;
  const clamp = (n: number) => Math.max(0, Math.min(500, Math.floor(n) || 0));

  const send = () => {
    // Заклад завжди отримує запит італійською (мовою закладу)
    const text = `Buongiorno, vorrei richiedere un menu per gruppi:\nMenu: ${m.title}\nAdulti: ${adults}\nBambini: ${kids}${drinks && venue.drinks ? "\nBevande: sì (solo adulti)" : ""}\nTotale indicativo: ${eur(sum.total)}${date ? `\nData: ${date.slice(0, 40)}` : ""}${who.trim() ? `\nNome: ${who.trim().slice(0, 60)}` : ""}`;
    if (venue.demo || !venue.whatsapp) return setPreview(text);
    window.open(`https://wa.me/${venue.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="space-y-6 pb-4">
      {venue.demo && <div className="border border-[#d7c6a5]/50 bg-[#d7c6a5]/10 px-3 py-2 text-center text-[12px] font-semibold tracking-[0.14em] text-[#d7c6a5]">{t.demoBanner}</div>}
      <div className="h-px w-12 bg-[#d7c6a5]" />
      <h1 className="text-[30px] font-semibold leading-tight">{venue.name}</h1>
      <p className="text-white/60">{t.title}. {t.sub}</p>
      {lang !== venueLang && !tr && <p className="text-xs text-white/40">{uiFor(lang).originalNote}</p>}

      <h2 className="text-[13px] tracking-[0.18em] text-[#d7c6a5]">{t.choose.toUpperCase()}</h2>
      <div className="space-y-3">
        {venue.menus.map((x, i) => {
          const on = x.id === m.id;
          return (
            <button key={x.id} onClick={() => setSel(x.id)} aria-pressed={on} className={`block w-full border p-4 text-left transition ${on ? "border-[#d7c6a5] bg-[#d7c6a5]/10" : "border-white/15 hover:border-white/40"}`}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-lg font-semibold">{title(i)}</span>
                <span className="text-[#d7c6a5]">{eur(x.perPerson)} <span className="text-xs text-white/50">{t.perAdult}</span></span>
              </div>
              <ul className="mt-2 space-y-0.5 text-sm text-white/65">{courses(i).map((c) => <li key={c}>· {c}</li>)}</ul>
              {x.child != null && <div className="mt-2 text-xs text-white/50">{t.kids}: {eur(x.child)}</div>}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="space-y-1 text-sm text-white/60">{t.adults}
          <input type="number" min={0} inputMode="numeric" value={adults} onChange={(e) => setAdults(clamp(+e.target.value))} className={inputCls} />
        </label>
        <label className="space-y-1 text-sm text-white/60">{t.kids}
          <input type="number" min={0} inputMode="numeric" value={kids} onChange={(e) => setKids(clamp(+e.target.value))} className={inputCls} />
        </label>
      </div>
      {venue.drinks && (
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" checked={drinks} onChange={(e) => setDrinks(e.target.checked)} className="h-5 w-5 accent-[#d7c6a5]" />
          <span>{t.drinks}: {drinksLabel} · +{eur(venue.drinks.perPerson)} {t.perAdultDrinks}</span>
        </label>
      )}
      <div className="grid grid-cols-2 gap-3">
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label={t.date} className={inputCls} />
        <input value={who} onChange={(e) => setWho(e.target.value)} placeholder={t.name} className={inputCls} />
      </div>

      <div className="border border-white/15 p-4">
        <div className="flex items-baseline justify-between"><span className="text-white/60">{t.total}</span><span className="text-2xl font-semibold text-[#d7c6a5]" data-testid="total">{eur(sum.total)}</span></div>
        {venue.minGuests && guests < venue.minGuests && <p className="mt-2 text-sm text-amber-300">{t.min}: {venue.minGuests}</p>}
        <p className="mt-2 text-xs text-white/40">{t.note}</p>
      </div>
      <button onClick={send} disabled={guests === 0} className={`${btnMain} disabled:opacity-40`}>{t.request}</button>

      {preview && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 sm:items-center" onClick={() => setPreview(null)}>
          <div className="w-full max-w-sm bg-[#161816] p-4 text-[#f1eee7]" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm font-semibold text-[#d7c6a5]">{t.previewTitle}</p>
            <pre className="mt-3 whitespace-pre-wrap bg-white/[0.05] p-3 text-sm">{preview}</pre>
            <p className="mt-3 text-xs text-white/50">{t.previewNote}</p>
            <button onClick={() => setPreview(null)} className={`${btnMain} mt-4`}>{t.ok}</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function GroupView({ venue }: { venue: GroupVenue }) {
  return <MenuShell><Body venue={venue} /></MenuShell>;
}
