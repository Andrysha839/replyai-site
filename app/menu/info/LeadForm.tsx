"use client";
import { useState } from "react";

export default function LeadForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch("/api/menu/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(f) });
    setState(r.ok ? "ok" : "err");
  }
  if (state === "ok") return <p className="rounded-xl bg-green-50 p-4 text-green-800">Grazie! Ti contatteremo presto.</p>;
  const inp = "w-full rounded-lg border border-neutral-300 px-3 py-3 text-base";
  return (
    <form onSubmit={submit} className="space-y-3">
      <input name="venue" required className={inp} placeholder="Nome del locale" />
      <input name="phone" required type="tel" className={inp} placeholder="Telefono / WhatsApp" />
      <textarea name="note" rows={2} className={inp} placeholder="Note (facoltativo)" />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button disabled={state === "sending"} className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white disabled:opacity-60">
        Richiedi il menu di prova
      </button>
      {state === "err" && <p className="text-sm text-red-600">Errore, riprova o scrivici su WhatsApp.</p>}
    </form>
  );
}
