"use client";
import { useState } from "react";
import { btnMain, inputCls, useMenuLang } from "@/components/MenuShell";
import { pageStr } from "@/lib/menuPages";

export default function LeadForm() {
  const { lang } = useMenuLang();
  const t = pageStr(lang);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch("/api/menu/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(f) });
    setState(r.ok ? "ok" : "err");
  }
  if (state === "ok") return <p className="border border-[#d7c6a5]/50 bg-[#d7c6a5]/10 p-4 text-[#d7c6a5]">{t.thanks}</p>;
  return (
    <form onSubmit={submit} className="space-y-3">
      <input name="venue" required className={inputCls} placeholder={t.venue} />
      <input name="phone" required type="tel" className={inputCls} placeholder={t.phone} />
      <textarea name="note" rows={2} className={inputCls} placeholder={t.note} />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button disabled={state === "sending"} className={`${btnMain} disabled:opacity-60`}>{t.send}</button>
      {state === "err" && <p className="text-sm text-red-400">{t.err}</p>}
    </form>
  );
}
