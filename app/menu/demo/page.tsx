"use client";
import { useState } from "react";
import MenuShell, { btnMain, inputCls, useMenuLang } from "@/components/MenuShell";
import { pageStr } from "@/lib/menuPages";

function Body() {
  const { lang } = useMenuLang();
  const t = pageStr(lang);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const r = await fetch("/api/menu/demo", { method: "POST", body: new FormData(e.currentTarget) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) return void (window.location.href = `/m/${j.slug}`);
    setBusy(false);
    setErr(({ rate_limited: t.dRate, empty: t.dEmpty } as Record<string, string>)[j.error] ?? t.dErr);
  }
  return (
    <div className="space-y-6">
      <div className="h-px w-12 bg-[#d7c6a5]" />
      <h1 className="text-[30px] font-semibold leading-tight">{t.dTitle}</h1>
      <p className="text-white/60">{t.dIntro}</p>
      <form onSubmit={submit} className="space-y-3">
        <input name="name" required className={inputCls} placeholder={t.venue} />
        <textarea name="text" rows={9} className={inputCls} placeholder={"PIZZE\nMargherita 7,00\nDiavola 9,00\nBEVANDE\nAcqua 1,50"} />
        <input name="phone" type="tel" className={inputCls} placeholder={t.dPhone} />
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button disabled={busy} className={`${btnMain} disabled:opacity-60`}>{busy ? t.dBusy : t.dBtn}</button>
        {err && <p className="text-sm text-red-400">{err}</p>}
      </form>
      <p className="text-xs text-white/40">{t.dNote}</p>
    </div>
  );
}

export default function CreaDemo() {
  return <MenuShell><Body /></MenuShell>;
}
