"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { PublicClient, ClientStatus, FileKind } from "@/lib/clients";

type Lang = "it" | "en";

// У демо-режимі (/c/demo) нічого не надсилаємо на сервер
const call: typeof fetch = (input, init) =>
  String(input).startsWith("/api/c/demo/")
    ? new Promise((r) => setTimeout(() => r(Response.json({ ok: true })), 400))
    : fetch(input, init);

const T = {
  it: {
    area: "Area cliente",
    hello: "Ciao",
    steps: ["Foto del menu", "Prepariamo", "Anteprima", "Pagamento", "Online"],
    next: "Cosa serve adesso",
    // stato
    newTitle: "Mandaci una foto del menu",
    newDesc: "Basta una foto chiara per pagina, anche dal telefono. Al resto pensiamo noi.",
    progTitle: "Stiamo preparando il tuo menu",
    progDesc: "Ti avvisiamo quando l'anteprima è pronta. Se vuoi, intanto completa i dati del locale qui sotto.",
    reviewTitle: "L'anteprima è pronta",
    reviewDesc: "Controlla il menu dal telefono. Se va bene, approvalo. Se serve cambiare qualcosa, scrivilo qui sotto.",
    changesTitle: "Stiamo facendo le modifiche",
    changesDesc: "Ti avvisiamo quando l'anteprima aggiornata è pronta.",
    payTitle: "Ultimo passo: il pagamento",
    payDesc: "Pagamento sicuro con carta tramite Stripe. Dopo il pagamento pubblichiamo il menu entro 24 ore.",
    payNoPrice: "Ti mandiamo il prezzo a breve.",
    paidTitle: "Pagamento ricevuto, grazie!",
    paidDesc: "Pubblichiamo il menu entro 24 ore e ti mandiamo il QR code.",
    liveTitle: "Il tuo menu è online",
    liveDesc: "Condividi il link o stampa il QR code per i tavoli.",
    // azioni
    takePhoto: "Fai una foto al menu",
    addMore: "Aggiungi altre foto o PDF",
    openPreview: "Guarda l'anteprima",
    approve: "Va bene, approvo",
    approveConfirm: "Confermi che il menu va bene?",
    payBtn: "Paga",
    perMonth: "/mese",
    payToday: "Oggi paghi",
    payThen: "poi",
    cancelAny: "Puoi disdire quando vuoi, basta scriverci.",
    openMenu: "Apri il menu",
    // sezioni
    menuSec: "Foto del menu",
    menuEmpty: "Nessuna foto ancora.",
    venueSec: "Dati del locale",
    venueHint: "Compila quello che sai, il resto possiamo chiederlo noi.",
    fName: "Nome del locale",
    fAddress: "Indirizzo",
    fHours: "Orari di apertura",
    fHoursPh: "es. Mar–Dom 18:00–23:00, lunedì chiuso",
    fWhatsapp: "Numero WhatsApp per gli ordini",
    fInstagram: "Instagram (facoltativo)",
    fNotes: "Note (consegna, asporto, allergeni…)",
    save: "Salva",
    saved: "Salvato ✓",
    imagesSec: "Logo e foto del locale",
    imagesHint: "Facoltativo. Rendono il menu più bello.",
    logo: "Logo",
    photos: "Foto",
    addLogo: "Carica logo",
    addPhotos: "Carica foto",
    reqSec: "Modifiche",
    reqHint: "Cosa vuoi cambiare? Scrivilo come lo diresti a voce.",
    reqPh: "es. La Margherita costa 7 €, togliere la Diavola",
    send: "Invia",
    sent: "Inviato ✓",
    done: "fatto",
    pending: "in corso",
    uploading: "Caricamento…",
    errGeneric: "Qualcosa non ha funzionato. Riprova.",
    errType: "Formato non supportato. Usa foto (JPG, PNG) o PDF.",
    errBig: "File troppo grande (max 4 MB).",
    contactQ: "Domande? Rispondi pure al nostro messaggio WhatsApp.",
    privacy: "Privacy",
    dataSec: "I tuoi dati",
    dataTxt: "Usiamo solo ciò che ci mandi (dati del locale, foto del menu) per preparare il tuo menu. I file sono privati e si vedono solo da questa pagina. Il pagamento avviene su Stripe: non vediamo mai il numero della tua carta. Non vendiamo i dati. Puoi chiederci di cancellarli quando vuoi. Non condividere questo link: chi lo ha può aprire la pagina.",
    dataLink: "Come funziona e come proteggiamo i dati",
    paidBanner: "Grazie! Il pagamento è stato registrato.",
  },
  en: {
    area: "Client area",
    hello: "Hi",
    steps: ["Menu photo", "We prepare", "Preview", "Payment", "Online"],
    next: "What we need now",
    newTitle: "Send us a photo of your menu",
    newDesc: "One clear photo per page is enough, even from your phone. We take care of the rest.",
    progTitle: "We are preparing your menu",
    progDesc: "We'll let you know when the preview is ready. Meanwhile you can fill in your venue details below.",
    reviewTitle: "Your preview is ready",
    reviewDesc: "Check the menu on your phone. If it looks good, approve it. If something needs changing, write it below.",
    changesTitle: "We are making the changes",
    changesDesc: "We'll let you know when the updated preview is ready.",
    payTitle: "Last step: payment",
    payDesc: "Secure card payment via Stripe. After payment we publish your menu within 24 hours.",
    payNoPrice: "We'll send you the price shortly.",
    paidTitle: "Payment received, thank you!",
    paidDesc: "We'll publish your menu within 24 hours and send you the QR code.",
    liveTitle: "Your menu is online",
    liveDesc: "Share the link or print the QR code for your tables.",
    takePhoto: "Take a photo of the menu",
    addMore: "Add more photos or PDF",
    openPreview: "Open the preview",
    approve: "Looks good, approve",
    approveConfirm: "Do you confirm the menu is good?",
    payBtn: "Pay",
    perMonth: "/month",
    payToday: "Today you pay",
    payThen: "then",
    cancelAny: "Cancel anytime, just message us.",
    openMenu: "Open the menu",
    menuSec: "Menu photos",
    menuEmpty: "No photos yet.",
    venueSec: "Venue details",
    venueHint: "Fill in what you know, we can ask for the rest.",
    fName: "Venue name",
    fAddress: "Address",
    fHours: "Opening hours",
    fHoursPh: "e.g. Tue–Sun 18:00–23:00, closed Monday",
    fWhatsapp: "WhatsApp number for orders",
    fInstagram: "Instagram (optional)",
    fNotes: "Notes (delivery, takeaway, allergens…)",
    save: "Save",
    saved: "Saved ✓",
    imagesSec: "Logo and venue photos",
    imagesHint: "Optional. They make the menu look better.",
    logo: "Logo",
    photos: "Photos",
    addLogo: "Upload logo",
    addPhotos: "Upload photos",
    reqSec: "Changes",
    reqHint: "What would you like to change? Write it as you would say it.",
    reqPh: "e.g. Margherita costs €7, remove the Diavola",
    send: "Send",
    sent: "Sent ✓",
    done: "done",
    pending: "in progress",
    uploading: "Uploading…",
    errGeneric: "Something went wrong. Please try again.",
    errType: "Unsupported format. Use photos (JPG, PNG) or PDF.",
    errBig: "File too large (max 4 MB).",
    contactQ: "Questions? Just reply to our WhatsApp message.",
    privacy: "Privacy",
    dataSec: "Your data",
    dataTxt: "We use only what you send us (venue details, menu photos) to prepare your menu. Files are private and visible only from this page. Payment happens on Stripe: we never see your card number. We do not sell data. You can ask us to delete it at any time. Please do not share this link: anyone who has it can open this page.",
    dataLink: "How it works and how we protect your data",
    paidBanner: "Thank you! Your payment has been recorded.",
  },
} as const;

type Dict = (typeof T)[Lang];

const STEP_OF: Record<ClientStatus, number> = {
  new: 0,
  in_progress: 1,
  review: 2,
  changes: 2,
  awaiting_payment: 3,
  paid: 4,
  live: 4,
};

function euros(cents?: number) {
  if (cents == null) return "";
  const v = cents / 100;
  return `€${Number.isInteger(v) ? v : v.toFixed(2).replace(".", ",")}`;
}

/** Зменшує фото до ~2000 px JPEG, щоб влізти в ліміт і швидко завантажити з телефона. */
async function shrinkImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 900_000) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

const btn =
  "inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-5 text-[16px] font-semibold transition active:scale-[0.99] disabled:opacity-50";
const btnDark = `${btn} bg-[#151614] text-white hover:bg-black`;
const btnLight = `${btn} border border-black/15 bg-white text-[#151614] hover:bg-black/[0.03]`;
const input =
  "mt-1 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[16px] outline-none focus:border-black/50";
const card = "rounded-3xl border border-black/10 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-6";

export default function Portal({
  token,
  client,
  justPaid,
  demo = false,
}: {
  token: string;
  client: PublicClient;
  justPaid: boolean;
  demo?: boolean;
}) {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>(client.lang);
  const t: Dict = T[lang];
  const api = `/api/c/${token}`;

  const switchLang = (l: Lang) => setLang(l);

  const step = STEP_OF[client.status];
  const menuFiles = client.files.filter((f) => f.kind === "menu");
  const logo = client.files.find((f) => f.kind === "logo");
  const photos = client.files.filter((f) => f.kind === "photo");
  const venueName = client.venue.name || client.name;

  return (
    <main lang={lang} className="min-h-screen bg-[#f4f1ea] pb-16 font-sans text-[#151614]">
      <header className="mx-auto flex max-w-xl items-center justify-between px-5 pb-2 pt-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#151614] text-sm font-bold text-white">
            K
          </div>
          <div className="leading-tight">
            <div className="text-[13px] font-semibold tracking-[0.14em]">KADEX MENU</div>
            <div className="text-[12px] text-black/50">{t.area}</div>
          </div>
        </div>
        <div className="flex rounded-full border border-black/15 bg-white p-0.5 text-[13px]">
          {(["it", "en"] as Lang[]).map((l) => (
            <button
              key={l}
              onClick={() => switchLang(l)}
              className={`rounded-full px-3 py-1.5 font-medium ${lang === l ? "bg-[#151614] text-white" : "text-black/60"}`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <div className="mx-auto max-w-xl space-y-4 px-4">
        <h1 className="px-1 pt-3 text-[28px] font-bold leading-tight tracking-tight">
          {t.hello}, {venueName}
        </h1>

        {demo && (
          <div className="rounded-2xl bg-[#d7c6a5] px-4 py-3 text-[14px] font-medium">
            {lang === "it" ? "Esempio: i dati inseriti qui non vengono salvati." : "Example: data entered here is not saved."}
          </div>
        )}

        {justPaid && client.payment.status === "paid" && (
          <div className="rounded-2xl bg-[#1f7a4d] px-4 py-3 text-[15px] font-medium text-white">{t.paidBanner}</div>
        )}

        {/* Кроки */}
        <ol className="grid grid-cols-5 gap-1.5 px-1">
          {t.steps.map((s, i) => (
            <li key={s} className="text-center">
              <div
                className={`h-1.5 rounded-full ${i < step || client.status === "live" ? "bg-[#1f7a4d]" : i === step ? "bg-[#151614]" : "bg-black/10"}`}
              />
              <div className={`mt-1.5 text-[10.5px] leading-tight ${i === step ? "font-semibold" : "text-black/45"}`}>
                {s}
              </div>
            </li>
          ))}
        </ol>

        <NextAction client={client} t={t} api={api} onDone={() => router.refresh()} />

        {/* Фото меню */}
        <section className={card}>
          <h2 className="text-[18px] font-bold">{t.menuSec}</h2>
          {menuFiles.length === 0 ? (
            <p className="mt-1 text-[15px] text-black/55">{t.menuEmpty}</p>
          ) : (
            <Thumbs files={menuFiles} api={api} />
          )}
          {client.status !== "new" && (
            <div className="mt-4">
              <Uploader api={api} kind="menu" t={t} label={t.addMore} light onDone={() => router.refresh()} />
            </div>
          )}
        </section>

        <VenueForm client={client} t={t} api={api} />

        {/* Лого і фото */}
        <section className={card}>
          <h2 className="text-[18px] font-bold">{t.imagesSec}</h2>
          <p className="mt-1 text-[15px] text-black/55">{t.imagesHint}</p>
          <div className="mt-4 space-y-4">
            <div>
              <div className="text-[14px] font-medium">{t.logo}</div>
              {logo && <Thumbs files={[logo]} api={api} />}
              <div className="mt-2">
                <Uploader api={api} kind="logo" t={t} label={t.addLogo} light single onDone={() => router.refresh()} />
              </div>
            </div>
            <div>
              <div className="text-[14px] font-medium">{t.photos}</div>
              {photos.length > 0 && <Thumbs files={photos} api={api} />}
              <div className="mt-2">
                <Uploader api={api} kind="photo" t={t} label={t.addPhotos} light onDone={() => router.refresh()} />
              </div>
            </div>
          </div>
        </section>

        <Requests client={client} t={t} api={api} onDone={() => router.refresh()} />

        <section className={card}>
          <h2 className="text-[18px] font-bold">{t.dataSec}</h2>
          <p className="mt-1 text-[15px] text-black/55">{t.dataTxt}</p>
          <a href={`/${lang}/how-it-works`} className="mt-3 inline-block text-[15px] font-medium underline">
            {t.dataLink}
          </a>
        </section>

        <footer className="px-1 pt-4 text-center text-[13px] text-black/45">
          <p>{t.contactQ}</p>
          <p className="mt-2">
            KADEX ·{" "}
            <a href={`/${lang}/privacy`} className="underline">
              {t.privacy}
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}

function NextAction({
  client,
  t,
  api,
  onDone,
}: {
  client: PublicClient;
  t: Dict;
  api: string;
  onDone: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const post = async (path: string) => {
    setBusy(true);
    setErr("");
    try {
      const res = await call(`${api}/${path}`, { method: "POST" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "error");
      return data;
    } catch {
      setErr(t.errGeneric);
      return null;
    } finally {
      setBusy(false);
    }
  };

  const approve = async () => {
    if (!confirm(t.approveConfirm)) return;
    if (await post("approve")) onDone();
  };
  const pay = async () => {
    const data = await post("checkout");
    if (data?.url) window.location.href = data.url;
  };

  const s = client.status;
  const p = client.payment;
  let title = "";
  let desc = "";
  let body: React.ReactNode = null;

  if (s === "new") {
    title = t.newTitle;
    desc = t.newDesc;
    body = <Uploader api={api} kind="menu" t={t} label={`📷 ${t.takePhoto}`} onDone={onDone} />;
  } else if (s === "in_progress") {
    title = t.progTitle;
    desc = t.progDesc;
  } else if (s === "review") {
    title = t.reviewTitle;
    desc = t.reviewDesc;
    body = (
      <div className="space-y-2.5">
        {client.previewUrl && (
          <a href={client.previewUrl} target="_blank" rel="noopener noreferrer" className={btnLight}>
            👀 {t.openPreview}
          </a>
        )}
        <button onClick={approve} disabled={busy} className={btnDark}>
          ✅ {t.approve}
        </button>
      </div>
    );
  } else if (s === "changes") {
    title = t.changesTitle;
    desc = t.changesDesc;
    body = client.previewUrl ? (
      <a href={client.previewUrl} target="_blank" rel="noopener noreferrer" className={btnLight}>
        👀 {t.openPreview}
      </a>
    ) : null;
  } else if (s === "awaiting_payment") {
    title = t.payTitle;
    desc = t.payDesc;
    body = p.amountCents ? (
      <div className="space-y-3">
        <div className="text-[30px] font-bold tracking-tight">
          {euros(p.amountCents)}
          {p.monthlyCents ? (
            <span className="ml-2 text-[16px] font-medium text-black/55">
              + {euros(p.monthlyCents)}
              {t.perMonth}
            </span>
          ) : null}
        </div>
        <button onClick={pay} disabled={busy} className={btnDark}>
          💳 {t.payBtn} {euros(p.amountCents + (p.monthlyCents || 0))}
        </button>
        {p.monthlyCents ? (
          <p className="text-[13px] text-black/55">
            {t.payToday} {euros(p.amountCents + p.monthlyCents)}, {t.payThen} {euros(p.monthlyCents)}
            {t.perMonth}. {t.cancelAny}
          </p>
        ) : null}
      </div>
    ) : (
      <p className="text-[15px] text-black/60">{t.payNoPrice}</p>
    );
  } else if (s === "paid") {
    title = t.paidTitle;
    desc = t.paidDesc;
  } else if (s === "live") {
    title = t.liveTitle;
    desc = t.liveDesc;
    body = client.liveUrl ? (
      <a href={client.liveUrl} target="_blank" rel="noopener noreferrer" className={btnDark}>
        {t.openMenu}
      </a>
    ) : null;
  }

  return (
    <section className={`${card} border-black/80 ring-1 ring-black/80`}>
      <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-black/45">{t.next}</div>
      <h2 className="mt-1 text-[22px] font-bold leading-snug">{title}</h2>
      <p className="mt-1.5 text-[15px] leading-relaxed text-black/65">{desc}</p>
      {body && <div className="mt-4">{body}</div>}
      {err && <p className="mt-3 text-[14px] text-red-700">{err}</p>}
    </section>
  );
}

function Uploader({
  api,
  kind,
  t,
  label,
  light,
  single,
  onDone,
}: {
  api: string;
  kind: FileKind;
  t: Dict;
  label: string;
  light?: boolean;
  single?: boolean;
  onDone: () => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState("");
  const [err, setErr] = useState("");

  const upload = async (list: FileList | null) => {
    if (!list || !list.length) return;
    setErr("");
    const files = Array.from(list);
    let ok = 0;
    for (let i = 0; i < files.length; i++) {
      setBusy(files.length > 1 ? `${t.uploading} ${i + 1}/${files.length}` : t.uploading);
      const f = await shrinkImage(files[i]);
      const fd = new FormData();
      fd.append("file", f);
      fd.append("kind", kind);
      const res = await call(`${api}/upload`, { method: "POST", body: fd }).catch(() => null);
      if (res?.ok) ok++;
      else {
        const code = res ? (await res.json().catch(() => ({}))).error : "";
        setErr(code === "bad_type" ? t.errType : code === "too_big" ? t.errBig : t.errGeneric);
      }
    }
    setBusy("");
    if (ref.current) ref.current.value = "";
    if (ok) onDone();
  };

  return (
    <div>
      <input
        ref={ref}
        type="file"
        accept={kind === "menu" ? "image/*,application/pdf" : "image/*"}
        multiple={!single}
        className="hidden"
        onChange={(e) => upload(e.target.files)}
      />
      <button onClick={() => ref.current?.click()} disabled={Boolean(busy)} className={light ? btnLight : btnDark}>
        {busy || label}
      </button>
      {err && <p className="mt-2 text-[14px] text-red-700">{err}</p>}
    </div>
  );
}

function Thumbs({ files, api }: { files: PublicClient["files"]; api: string }) {
  return (
    <div className="mt-3 grid grid-cols-3 gap-2">
      {files.map((f) => (
        <a
          key={f.id}
          href={`${api}/file/${f.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-black/10 bg-[#f4f1ea]"
        >
          {f.contentType.startsWith("image/") && !f.contentType.includes("hei") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`${api}/file/${f.id}`} alt="" className="h-full w-full object-cover" loading="lazy" />
          ) : (
            <span className="px-2 text-center text-[12px] font-medium text-black/60">
              {f.contentType === "application/pdf" ? "PDF" : "📷"}
              <br />
              <span className="break-all font-normal">{f.name.slice(0, 24)}</span>
            </span>
          )}
        </a>
      ))}
    </div>
  );
}

function VenueForm({ client, t, api }: { client: PublicClient; t: Dict; api: string }) {
  const v = client.venue;
  const [form, setForm] = useState({
    name: v.name || "",
    address: v.address || "",
    hours: v.hours || "",
    whatsapp: v.whatsapp || "",
    instagram: v.instagram || "",
    notes: v.notes || "",
  });
  const [state, setState] = useState<"" | "busy" | "saved" | "err">("");
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [k]: e.target.value });
    if (state === "saved") setState("");
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("busy");
    const res = await call(`${api}/venue`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).catch(() => null);
    setState(res?.ok ? "saved" : "err");
  };

  const field = (k: keyof typeof form, label: string, opts: { type?: string; ph?: string; area?: boolean } = {}) => (
    <label className="block">
      <span className="text-[14px] font-medium text-black/70">{label}</span>
      {opts.area ? (
        <textarea value={form[k]} onChange={set(k)} placeholder={opts.ph} rows={2} className={input} />
      ) : (
        <input
          value={form[k]}
          onChange={set(k)}
          placeholder={opts.ph}
          type={opts.type || "text"}
          className={input}
          autoComplete="off"
        />
      )}
    </label>
  );

  return (
    <form onSubmit={save} className={card}>
      <h2 className="text-[18px] font-bold">{t.venueSec}</h2>
      <p className="mt-1 text-[15px] text-black/55">{t.venueHint}</p>
      <div className="mt-4 space-y-3">
        {field("name", t.fName)}
        {field("address", t.fAddress)}
        {field("hours", t.fHours, { ph: t.fHoursPh, area: true })}
        {field("whatsapp", t.fWhatsapp, { type: "tel", ph: "+39 3xx xxx xxxx" })}
        {field("instagram", t.fInstagram, { ph: "@" })}
        {field("notes", t.fNotes, { area: true })}
      </div>
      <button type="submit" disabled={state === "busy"} className={`${btnDark} mt-4`}>
        {state === "saved" ? t.saved : t.save}
      </button>
      {state === "err" && <p className="mt-2 text-[14px] text-red-700">{t.errGeneric}</p>}
    </form>
  );
}

function Requests({
  client,
  t,
  api,
  onDone,
}: {
  client: PublicClient;
  t: Dict;
  api: string;
  onDone: () => void;
}) {
  const [text, setText] = useState("");
  const [state, setState] = useState<"" | "busy" | "sent" | "err">("");
  const highlight = client.status === "review" || client.status === "changes";

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setState("busy");
    const res = await call(`${api}/request`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    }).catch(() => null);
    if (res?.ok) {
      setText("");
      setState("sent");
      onDone();
    } else setState("err");
  };

  return (
    <form onSubmit={send} className={`${card} ${highlight ? "ring-2 ring-[#d7c6a5]" : ""}`}>
      <h2 className="text-[18px] font-bold">{t.reqSec}</h2>
      <p className="mt-1 text-[15px] text-black/55">{t.reqHint}</p>
      {client.requests.length > 0 && (
        <ul className="mt-3 space-y-2">
          {[...client.requests].reverse().map((r) => (
            <li key={r.id} className="rounded-xl bg-[#f4f1ea] px-3.5 py-2.5 text-[15px]">
              <span className={r.done ? "text-black/45 line-through" : ""}>{r.text}</span>
              <span
                className={`ml-2 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ${r.done ? "bg-[#1f7a4d]/10 text-[#1f7a4d]" : "bg-black/5 text-black/55"}`}
              >
                {r.done ? t.done : t.pending}
              </span>
            </li>
          ))}
        </ul>
      )}
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (state === "sent") setState("");
        }}
        placeholder={t.reqPh}
        rows={3}
        maxLength={2000}
        className={`${input} mt-3`}
      />
      <button type="submit" disabled={state === "busy" || !text.trim()} className={`${btnDark} mt-3`}>
        {state === "sent" ? t.sent : t.send}
      </button>
      {state === "err" && <p className="mt-2 text-[14px] text-red-700">{t.errGeneric}</p>}
    </form>
  );
}
