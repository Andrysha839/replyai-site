"use client";
import { useEffect, useState } from "react";
import { useSite } from "./SiteShell";
import { readBusiness } from "@/lib/businesses";

export default function ContactForm() {
  const { t, lang } = useSite();
  const [product, setProduct] = useState("other");
  const [business, setBusiness] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("p");
    if (p) setProduct(p);
    setBusiness(readBusiness() ?? "");
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          contact: f.get("contact"),
          message: f.get("message"),
          website: f.get("website"),
          product,
          business,
          lang,
        }),
      });
      setState(res.ok ? "ok" : "error");
    } catch {
      setState("error");
    }
  }

  const field = "w-full border border-[#111211]/30 bg-transparent px-4 py-3 text-base text-[#111211] placeholder-[#111211]/45 outline-none focus:border-[#111211]";

  if (state === "ok") return <p className="max-w-[520px] text-xl font-medium">{t.formSent}</p>;

  return (
    <form onSubmit={submit} className="grid w-full max-w-[520px] gap-4">
      <input name="name" required maxLength={80} placeholder={t.formName} className={field} autoComplete="name" />
      <input name="contact" required maxLength={120} placeholder={t.formContact} className={field} autoComplete="email" />
      <select value={product} onChange={(e) => setProduct(e.target.value)} aria-label={t.formProduct} className={field}>
        {t.solutionsList.map((p: any) => (
          <option key={p.slug} value={p.slug}>{p.name}</option>
        ))}
        <option value="other">{t.formOther}</option>
      </select>
      <textarea name="message" maxLength={1000} rows={4} placeholder={t.formMessage} className={field} />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button disabled={state === "sending"} className="bg-[#111211] px-6 py-4 text-[13px] font-medium tracking-[0.16em] text-[#d7c6a5] transition hover:bg-black disabled:opacity-60">
        {t.formSend}
      </button>
      {state === "error" && <p className="text-base">{t.formError}</p>}
    </form>
  );
}
