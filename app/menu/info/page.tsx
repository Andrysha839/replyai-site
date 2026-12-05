import type { Metadata } from "next";
import LeadForm from "./LeadForm";

export const metadata: Metadata = {
  title: "KADEX Menu — menu digitale e ordini su WhatsApp",
  description: "Menu online con QR e ordini su WhatsApp per pizzerie, trattorie e agriturismi.",
};

const WA = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");

const steps = [
  ["1", "Ci mandi il menu", "Una foto o un testo del menu che ha già. Niente da installare."],
  ["2", "Lo prepariamo noi", "In circa un'ora ha il menu online e il QR da stampare."],
  ["3", "I clienti ordinano", "Scansionano il QR, scelgono dal telefono e l'ordine le arriva già scritto su WhatsApp."],
];

export default function Info() {
  return (
    <main lang="it" className="mx-auto max-w-xl space-y-10 px-5 py-10 text-neutral-900">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-green-700">KADEX Menu</p>
        <h1 className="text-3xl font-bold leading-tight">Il suo menu sul telefono dei clienti. Gli ordini su WhatsApp.</h1>
        <p className="text-lg text-neutral-700">Meno errori al telefono e meno tempo perso nelle ore di punta.</p>
        <a href="/m/demo" className="block rounded-xl border-2 border-green-600 py-3 text-center text-lg font-semibold text-green-700">Vedi un esempio dal vivo</a>
        <a href="/menu/demo" className="block rounded-xl bg-green-600 py-3 text-center text-lg font-semibold text-white">Crea il tuo menu di prova</a>
      </header>

      <section>
        <h2 className="mb-4 text-xl font-bold">Come funziona</h2>
        <ol className="space-y-4">
          {steps.map(([n, t, d]) => (
            <li key={n} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-600 font-bold text-white">{n}</span>
              <div><div className="font-semibold">{t}</div><div className="text-neutral-700">{d}</div></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">Perché non solo Glovo o Just Eat</h2>
        <ul className="list-disc space-y-1 pl-5 text-neutral-700">
          <li>Gli ordini arrivano direttamente a lei, sul suo WhatsApp.</li>
          <li>Nessuna commissione KADEX sugli ordini: paga una sola volta.</li>
          <li>Il menu è suo, con i suoi prezzi, e lo può cambiare quando vuole.</li>
          <li>Le piattaforme possono restare: questo è in più, per i clienti che la conoscono già.</li>
        </ul>
      </section>

      <section className="rounded-2xl border p-5">
        <h2 className="text-xl font-bold">Prezzo</h2>
        <p className="mt-2 text-3xl font-bold">150 € <span className="text-base font-normal text-neutral-600">una tantum</span></p>
        <p className="mt-1 text-neutral-700">Menu online, QR da stampare e ordini su WhatsApp. Nessun abbonamento.</p>
        <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
          Offerta di lancio per i primi 3 locali: <b>99 €</b>, in cambio di una breve recensione e di una foto del QR nel locale.
        </p>
        <p className="mt-3 text-sm text-neutral-600">Aggiornamento prezzi e assistenza: facoltativi, 15 € al mese.</p>
      </section>

      <section id="ordina" className="space-y-3">
        <h2 className="text-xl font-bold">Lo voglio</h2>
        <a href="https://buy.stripe.com/3cI8wOctZ64w3hZ2P8bZe02" className="block rounded-xl bg-green-600 py-3 text-center font-semibold text-white">Paga 150 € (una tantum)</a>
        <a href="https://buy.stripe.com/bJe6oGfGb50saKr75obZe03" className="block rounded-xl border-2 border-green-600 py-3 text-center font-semibold text-green-700">Offerta di lancio 99 € (primi 3 locali)</a>
        <p className="text-sm text-neutral-600">Oppure lasci i suoi dati e la ricontattiamo.</p>
        {WA ? (
          <a href={`https://wa.me/${WA}?text=${encodeURIComponent("Buongiorno, vorrei vedere il menu digitale per il mio locale.")}`} className="block rounded-xl border-2 border-green-600 py-3 text-center font-semibold text-green-700">
            Scrivimi su WhatsApp
          </a>
        ) : null}
        <LeadForm />
        <p className="text-xs text-neutral-500">Inviando i dati accetta che li usiamo per ricontattarla. <a href="/it/privacy" className="underline">Privacy</a> · <a href="/it/terms" className="underline">Termini</a></p>
      </section>
    </main>
  );
}
