"use client";
import { useState } from "react";

export default function CreaDemo() {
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
    setErr(
      ({ rate_limited: "Troppi tentativi oggi, riprovi domani o ci scriva.", empty: "Non ho trovato piatti. Scriva una riga per piatto con il prezzo, es. «Margherita 7».", no_photo: "La foto non è ancora disponibile: incolli il testo.", too_big: "Foto troppo grande (max 4 MB).", bad_type: "Foto non valida (jpg, png, webp)." } as Record<string, string>)[j.error] ?? "Errore, riprovi.",
    );
  }
  const inp = "w-full rounded-lg border border-neutral-300 px-3 py-3 text-base";
  return (
    <main lang="it" className="mx-auto max-w-xl space-y-4 px-5 py-10 text-neutral-900">
      <h1 className="text-2xl font-bold">Crea il tuo menu di prova</h1>
      <p className="text-neutral-700">Incolli il suo menu: una riga per piatto, con il prezzo alla fine. Il titolo di una sezione va su una riga a parte.</p>
      <form onSubmit={submit} className="space-y-3">
        <input name="name" required className={inp} placeholder="Nome del locale" />
        <textarea name="text" rows={9} className={inp} placeholder={"PIZZE\nMargherita 7,00\nDiavola 9,00\nBEVANDE\nAcqua 1,50"} />
        <input name="phone" type="tel" className={inp} placeholder="Telefono / WhatsApp (facoltativo)" />
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button disabled={busy} className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white disabled:opacity-60">{busy ? "Creo il menu…" : "Crea il menu di prova"}</button>
        {err && <p className="text-sm text-red-600">{err}</p>}
      </form>
      <p className="text-xs text-neutral-500">Il menu di prova resta online 7 giorni, con la scritta DEMO. Nessun ordine reale.</p>
      <p className="text-xs text-neutral-500"><a href="/it/privacy" className="underline">Privacy</a> · <a href="/it/terms" className="underline">Termini</a></p>
    </main>
  );
}
