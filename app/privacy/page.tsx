import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy — KADEX",
  description: "Informativa sulla privacy di KADEX (GDPR).",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "29.11.2026";
const EMAIL = "hello@kadex.vip";

type Section = { h: string; p: string[] };

const IT: { title: string; intro: string; sections: Section[] } = {
  title: "Informativa sulla privacy",
  intro: `Questa informativa spiega quali dati personali tratta KADEX, perché e quali sono i tuoi diritti, ai sensi del Regolamento (UE) 2016/679 (GDPR). Ultimo aggiornamento: ${UPDATED}.`,
  sections: [
    {
      h: "1. Titolare del trattamento",
      p: [`KADEX, Italia. Contatto per qualsiasi richiesta sulla privacy: ${EMAIL}.`],
    },
    {
      h: "2. Quali dati trattiamo",
      p: [
        "Visitatori del sito: dati tecnici necessari al funzionamento (indirizzo IP, tipo di browser, log del server). Salviamo nel browser solo la lingua scelta. Non usiamo cookie di profilazione né pubblicità.",
        "Richieste e contatti: nome, nome dell'attività, email, numero di telefono o WhatsApp e il testo che ci scrivi tramite modulo, email, WhatsApp o social.",
        "Clienti KADEX Menu (area cliente): dati del locale (nome, indirizzo, orari, numero WhatsApp, Instagram), foto e PDF del menu, logo e foto del locale, richieste di modifica, stato del lavoro e dei pagamenti.",
        "Pagamenti: sono gestiti da Stripe. Noi riceviamo solo nome, email, importo e stato del pagamento, mai i dati completi della carta.",
      ],
    },
    {
      h: "3. Perché e su quale base giuridica",
      p: [
        "Per preparare e consegnare il servizio richiesto (menu digitale, database, assistenza) e gestire i pagamenti: esecuzione di un contratto o di misure precontrattuali (art. 6.1.b).",
        "Per rispondere alle tue richieste e ricontattarti su ciò che ci hai chiesto: misure precontrattuali e legittimo interesse (art. 6.1.b e 6.1.f).",
        "Per la contabilità e gli obblighi fiscali: obbligo di legge (art. 6.1.c).",
        "Per la sicurezza del sito e la prevenzione di abusi: legittimo interesse (art. 6.1.f).",
      ],
    },
    {
      h: "4. Area cliente",
      p: [
        "Ogni cliente riceve un link personale e non indovinabile. Chiunque abbia il link può vedere e modificare i dati di quella pagina, quindi non condividerlo con estranei. Se pensi che il link sia finito nelle mani sbagliate, scrivici e lo sostituiamo.",
        "Le foto e i file caricati sono privati e visibili solo tramite il tuo link e dal nostro team. Usali solo per contenuti del tuo locale e non caricare documenti d'identità o dati di altre persone.",
      ],
    },
    {
      h: "5. Database B2B",
      p: [
        "I database che vendiamo contengono dati di contatto di aziende (nome, telefono, sito web, categoria, indirizzo) raccolti da elenchi pubblici di attività, come Google Maps. Alcuni dati possono riferirsi a ditte individuali e quindi essere dati personali. Li trattiamo per legittimo interesse (art. 6.1.f) a fini di contatti commerciali B2B.",
        `Se la tua attività è presente in un nostro database e vuoi essere rimosso o opporti al trattamento, scrivi a ${EMAIL}: ti rimuoviamo dalle versioni future.`,
      ],
    },
    {
      h: "6. Con chi condividiamo i dati",
      p: [
        "Non vendiamo i dati dei clienti. Usiamo fornitori che li trattano per nostro conto come responsabili del trattamento: Vercel (hosting del sito e archiviazione dei file), Upstash (database), Stripe (pagamenti), Telegram (notifiche interne al nostro team), Google (email e documenti), Meta (WhatsApp, Instagram, Facebook, se ci contatti lì).",
        "Alcuni di questi fornitori possono trattare dati fuori dallo Spazio economico europeo. In questi casi il trasferimento avviene con le garanzie previste dal GDPR (decisione di adeguatezza, ad esempio EU-US Data Privacy Framework, o clausole contrattuali standard).",
      ],
    },
    {
      h: "7. Per quanto tempo",
      p: [
        "Richieste senza seguito: fino a 12 mesi.",
        "Dati dei clienti e file dell'area cliente: per la durata del servizio e fino a 12 mesi dopo la sua fine, salvo richiesta di cancellazione anticipata.",
        "Dati contabili e di pagamento: per il periodo previsto dalla legge (in genere 10 anni).",
      ],
    },
    {
      h: "8. I tuoi diritti",
      p: [
        `Puoi chiedere in qualsiasi momento accesso, rettifica, cancellazione, limitazione, portabilità dei tuoi dati e opporti al trattamento basato sul legittimo interesse, scrivendo a ${EMAIL}. Rispondiamo entro 30 giorni.`,
        "Hai anche il diritto di presentare reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).",
      ],
    },
    {
      h: "9. Modifiche",
      p: ["Possiamo aggiornare questa informativa. La versione in vigore è sempre su questa pagina, con la data dell'ultimo aggiornamento."],
    },
  ],
};

const EN: typeof IT = {
  title: "Privacy policy",
  intro: `This policy explains what personal data KADEX processes, why, and what your rights are under Regulation (EU) 2016/679 (GDPR). Last updated: ${UPDATED}.`,
  sections: [
    { h: "1. Data controller", p: [`KADEX, Italy. Contact for any privacy request: ${EMAIL}.`] },
    {
      h: "2. What data we process",
      p: [
        "Website visitors: technical data needed to run the site (IP address, browser type, server logs). We only store your chosen language in your browser. We do not use profiling or advertising cookies.",
        "Enquiries and contacts: name, business name, email, phone or WhatsApp number and the text you send us via form, email, WhatsApp or social media.",
        "KADEX Menu clients (client area): venue details (name, address, opening hours, WhatsApp number, Instagram), menu photos and PDFs, logo and venue photos, change requests, work and payment status.",
        "Payments: handled by Stripe. We only receive name, email, amount and payment status, never full card details.",
      ],
    },
    {
      h: "3. Why and on what legal basis",
      p: [
        "To prepare and deliver the service you asked for (digital menu, database, support) and handle payments: performance of a contract or pre-contractual steps (Art. 6(1)(b)).",
        "To answer your enquiries and get back to you about them: pre-contractual steps and legitimate interest (Art. 6(1)(b) and (f)).",
        "For accounting and tax obligations: legal obligation (Art. 6(1)(c)).",
        "For website security and abuse prevention: legitimate interest (Art. 6(1)(f)).",
      ],
    },
    {
      h: "4. Client area",
      p: [
        "Each client gets a personal, unguessable link. Anyone with the link can see and edit that page, so do not share it with strangers. If you think the link has reached the wrong person, write to us and we will replace it.",
        "Uploaded photos and files are private and visible only through your link and to our team. Please upload only content about your venue, not ID documents or other people's data.",
      ],
    },
    {
      h: "5. B2B databases",
      p: [
        "The databases we sell contain business contact details (name, phone, website, category, address) collected from public business listings such as Google Maps. Some entries may relate to sole traders and therefore be personal data. We process them on the basis of legitimate interest (Art. 6(1)(f)) for B2B commercial contact.",
        `If your business appears in one of our databases and you want to be removed or object to the processing, write to ${EMAIL}: we will remove you from future versions.`,
      ],
    },
    {
      h: "6. Who we share data with",
      p: [
        "We do not sell client data. We use providers that process data on our behalf as processors: Vercel (website hosting and file storage), Upstash (database), Stripe (payments), Telegram (internal notifications to our team), Google (email and documents), Meta (WhatsApp, Instagram, Facebook, if you contact us there).",
        "Some of these providers may process data outside the European Economic Area. In those cases the transfer relies on GDPR safeguards (adequacy decision, e.g. the EU-US Data Privacy Framework, or standard contractual clauses).",
      ],
    },
    {
      h: "7. How long we keep data",
      p: [
        "Enquiries that lead nowhere: up to 12 months.",
        "Client data and client-area files: for the duration of the service and up to 12 months after it ends, unless you ask us to delete them sooner.",
        "Accounting and payment records: for the period required by law (usually 10 years).",
      ],
    },
    {
      h: "8. Your rights",
      p: [
        `You can at any time request access, rectification, erasure, restriction, portability of your data and object to processing based on legitimate interest by writing to ${EMAIL}. We reply within 30 days.`,
        "You also have the right to lodge a complaint with the Italian data protection authority, Garante per la protezione dei dati personali (www.garanteprivacy.it), or the authority in your country.",
      ],
    },
    {
      h: "9. Changes",
      p: ["We may update this policy. The current version is always on this page, with the date of the last update."],
    },
  ],
};

export default async function PrivacyPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const lang = (await searchParams).lang === "en" ? "en" : "it";
  const c = lang === "en" ? EN : IT;
  return (
    <main className="min-h-screen bg-[#f4f1ea] px-5 py-10 font-sans text-[#151614]">
      <article className="mx-auto max-w-2xl">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-[13px] font-semibold tracking-[0.16em]">
            KADEX
          </Link>
          <nav className="flex gap-3 text-[14px]">
            <a href="/privacy" className={lang === "it" ? "font-semibold" : "text-black/50 underline"}>
              Italiano
            </a>
            <a href="/privacy?lang=en" className={lang === "en" ? "font-semibold" : "text-black/50 underline"}>
              English
            </a>
          </nav>
        </div>
        <h1 className="mt-8 text-[32px] font-bold leading-tight tracking-tight">{c.title}</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-black/70">{c.intro}</p>
        {c.sections.map((s) => (
          <section key={s.h} className="mt-8">
            <h2 className="text-[19px] font-bold">{s.h}</h2>
            {s.p.map((p, i) => (
              <p key={i} className="mt-2 text-[16px] leading-relaxed text-black/75">
                {p}
              </p>
            ))}
          </section>
        ))}
      </article>
    </main>
  );
}
