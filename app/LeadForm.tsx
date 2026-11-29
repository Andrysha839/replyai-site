"use client";

import { useEffect, useState } from "react";
import { getLeadT, waLink } from "./leadContent";

const MAX_FILES = 3;
const MAX_TOTAL = 4 * 1024 * 1024;

// Стискаємо фото з телефона (часто 3–6 МБ) до ~1600px JPEG, щоб влізти в ліміт.
async function shrinkImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 700 * 1024) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

const field =
  "w-full border border-white/15 bg-white/[0.03] px-4 py-3 text-[15px] text-white placeholder-white/30 outline-none transition focus:border-[#d7c6a5]";
const label = "mb-2 block text-[10px] tracking-[0.18em] text-white/50 uppercase";

export default function LeadForm({ lang }: { lang: string }) {
  const t = getLeadT(lang);
  const [service, setService] = useState("menu");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  // Кнопки на сайті ведуть на #request?service=… і одразу обирають послугу.
  useEffect(() => {
    const pick = () => {
      const hash = window.location.hash;
      if (!hash.startsWith("#request")) return;
      const m = hash.match(/service=(\w+)/);
      if (m && t.services[m[1]]) setService(m[1]);
      document.getElementById("request")?.scrollIntoView({ behavior: "smooth" });
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [t]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const picked = (form.getAll("files") as File[]).filter((f) => f.size > 0).slice(0, MAX_FILES);
    form.delete("files");
    const files = await Promise.all(picked.map(shrinkImage));
    if (files.reduce((s, f) => s + f.size, 0) > MAX_TOTAL) {
      setError(t.errorFile);
      return;
    }
    files.forEach((f) => form.append("files", f));
    form.set("lang", lang);

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", { method: "POST", body: form });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("done");
        return;
      }
      setStatus("error");
      setError(
        data.error === "invalid" ? t.errorInvalid : data.error === "file_type" || data.error === "file_size" ? t.errorFile : t.errorGeneric,
      );
    } catch {
      setStatus("error");
      setError(t.errorGeneric);
    }
  }

  const wa = waLink(lang);

  return (
    <section id="request" className="scroll-mt-24 border-t border-white/10 bg-[#151614]">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 lg:grid-cols-[1fr_1.3fr] lg:px-10 lg:py-32">
        <div>
          <span className="text-[10px] tracking-[0.3em] text-[#d7c6a5]">{t.section}</span>
          <h2 className="mt-6 text-5xl font-medium tracking-[-0.05em] md:text-7xl">{t.title}</h2>
          <p className="mt-6 max-w-[460px] text-base leading-8 text-white/55">{t.desc}</p>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 border border-[#25D366]/60 px-5 py-3 text-[11px] tracking-[0.14em] text-white transition hover:bg-[#25D366] hover:text-[#111211]"
            >
              <WaIcon className="h-4 w-4 fill-current" /> {t.waButton}
            </a>
          )}
        </div>

        {status === "done" ? (
          <div className="flex items-center border border-[#d7c6a5]/40 bg-white/[0.02] p-10 text-lg leading-8 text-white/80">{t.success}</div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-6" noValidate={false}>
            <div>
              <label className={label} htmlFor="lf-service">{t.service}</label>
              <select id="lf-service" name="service" value={service} onChange={(e) => setService(e.target.value)} className={field}>
                {Object.entries(t.services).map(([k, v]) => (
                  <option key={k} value={k} className="bg-[#151614]">{v as string}</option>
                ))}
              </select>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className={label} htmlFor="lf-venue">{t.venue}</label>
                <input id="lf-venue" name="venue" required maxLength={120} className={field} />
              </div>
              <div>
                <label className={label} htmlFor="lf-city">{t.city}</label>
                <input id="lf-city" name="city" required maxLength={80} className={field} />
              </div>
            </div>
            <div>
              <label className={label} htmlFor="lf-wa">{t.whatsapp}</label>
              <input id="lf-wa" name="whatsapp" type="tel" inputMode="tel" required pattern="\+?[\d\s().\-]{7,25}" placeholder={t.whatsappHint} className={field} />
            </div>
            {service === "menu" && (
              <div>
                <label className={label} htmlFor="lf-files">{t.files}</label>
                <input
                  id="lf-files"
                  name="files"
                  type="file"
                  multiple
                  accept="image/*,application/pdf"
                  className="w-full text-sm text-white/60 file:mr-4 file:border file:border-white/20 file:bg-transparent file:px-4 file:py-2 file:text-[11px] file:tracking-[0.12em] file:text-white"
                />
                <p className="mt-2 text-xs text-white/35">{t.filesHint}</p>
              </div>
            )}
            <div>
              <label className={label} htmlFor="lf-note">{t.note}</label>
              <textarea id="lf-note" name="note" rows={3} maxLength={500} className={field} />
            </div>
            {/* пастка для ботів */}
            <input type="text" name="company_site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            {error && (
              <p className="text-sm text-[#ff8a7a]">
                {error}{" "}
                {status === "error" && error === t.errorGeneric && (
                  <>
                    {wa && <a href={wa} className="underline">WhatsApp</a>}
                    {wa && " · "}
                    <a href="mailto:hello@kadex.vip" className="underline">hello@kadex.vip</a>
                  </>
                )}
              </p>
            )}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-white/35">{t.privacy}</p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="bg-[#d7c6a5] px-8 py-4 text-[11px] font-medium tracking-[0.16em] text-[#111211] transition hover:bg-white disabled:opacity-60"
              >
                {status === "sending" ? t.sending : t.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

export function WaIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.44 9.44zm8.04-17.48A11.3 11.3 0 0 0 12.04.69C5.77.69.67 5.79.67 12.06c0 2 .52 3.96 1.52 5.69L.57 23.65l6.03-1.58a11.33 11.33 0 0 0 5.43 1.38h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.33-8.04z" />
    </svg>
  );
}

export function WhatsAppFloat({ lang }: { lang: string }) {
  const wa = waLink(lang);
  if (!wa) return null;
  return (
    <a
      href={wa}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={getLeadT(lang).waButton}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
    >
      <WaIcon className="h-7 w-7 fill-current" />
    </a>
  );
}
