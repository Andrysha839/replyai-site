"use client";
import { useCallback, useEffect, useState } from "react";
import { translations } from "@/lib/content";
import { LANGS } from "@/lib/langs";
import { ui } from "./i18n";

type Tg = {
  initData: string;
  initDataUnsafe?: { user?: { language_code?: string } };
  ready(): void;
  expand(): void;
  setHeaderColor?(c: string): void;
  setBackgroundColor?(c: string): void;
  openLink(url: string): void;
  BackButton: { show(): void; hide(): void; onClick(f: () => void): void; offClick(f: () => void): void };
  HapticFeedback?: { notificationOccurred(t: "success" | "error"): void };
};
declare global {
  interface Window {
    Telegram?: { WebApp?: Tg };
  }
}

const LOCALES = Object.keys(translations);
const pickLang = (code?: string) => {
  const c = (code ?? "").slice(0, 2).toLowerCase();
  return LOCALES.includes(c) ? c : "en";
};

type Product = {
  slug: string;
  name: string;
  label?: string;
  tagline?: string;
  description?: string;
  points?: string[];
  forWho?: string[];
  pricing?: string;
  soon?: boolean;
};
type Tr = { soonLabel: string; notifyLabel: string; formName: string; formContact: string; formMessage: string; formSend: string; formSent: string };
type Order = { id: string; title: string; status: string; at: string; payUrl?: string; amount?: number; currency?: string };
type Screen = { name: "home" } | { name: "product"; p: Product } | { name: "demo" } | { name: "request"; p: Product | "data"; notify?: boolean } | { name: "orders" };

const gold = "text-[#d7c6a5]";
const btn = "w-full border border-[#d7c6a5] bg-[#d7c6a5] px-5 py-4 text-center text-sm font-semibold tracking-wide text-[#111211] active:opacity-80 disabled:opacity-50";
const btn2 = "w-full border border-white/25 px-5 py-4 text-center text-sm font-medium tracking-wide text-white active:bg-white/10";
const field = "w-full border border-white/25 bg-transparent px-4 py-3 text-base text-white placeholder-white/40 outline-none focus:border-[#d7c6a5]";

export default function TgApp() {
  const [tg, setTg] = useState<Tg | null>(null);
  const [lang, setLang] = useState("en");
  const [stack, setStack] = useState<Screen[]>([{ name: "home" }]);
  const screen = stack[stack.length - 1];
  const push = (s: Screen) => {
    setStack((st) => [...st, s]);
    window.scrollTo(0, 0);
  };
  const back = useCallback(() => setStack((st) => (st.length > 1 ? st.slice(0, -1) : st)), []);

  // Load Telegram's script, then initialise the app.
  useEffect(() => {
    const init = () => {
      const w = window.Telegram?.WebApp;
      if (w) {
        w.ready();
        w.expand();
        w.setHeaderColor?.("#111211");
        w.setBackgroundColor?.("#111211");
        setTg(w);
        setLang(pickLang(w.initDataUnsafe?.user?.language_code));
      } else {
        setLang(pickLang(navigator.language));
      }
    };
    if (window.Telegram?.WebApp) return init();
    const s = document.createElement("script");
    s.src = "https://telegram.org/js/telegram-web-app.js";
    s.onload = init;
    s.onerror = init;
    document.head.appendChild(s);
  }, []);

  // Native Telegram back button.
  useEffect(() => {
    if (!tg) return;
    tg.BackButton.onClick(back);
    return () => tg.BackButton.offClick(back);
  }, [tg, back]);
  useEffect(() => {
    if (!tg) return;
    if (stack.length > 1) tg.BackButton.show();
    else tg.BackButton.hide();
  }, [tg, stack.length]);

  const t: Tr & { solutionsList: Product[] } = translations[lang] ?? translations.en;
  const s = ui(lang);
  const products = t.solutionsList;
  const open = (url: string) => (tg ? tg.openLink(url) : window.open(url, "_blank", "noopener"));

  async function post(path: string, body: Record<string, unknown>) {
    const res = await fetch(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...body, initData: tg?.initData ?? "", lang }),
    });
    const json = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, json };
  }

  return (
    <main className="mx-auto max-w-xl px-5 pb-16 pt-6" style={{ paddingTop: "max(1.5rem, env(safe-area-inset-top))" }}>
      <header className="mb-6 flex items-center justify-between">
        <button onClick={() => setStack([{ name: "home" }])} className="text-xl font-semibold tracking-[0.2em]">
          KADEX
        </button>
        <div className="flex items-center gap-3">
          <button onClick={() => push({ name: "orders" })} className={`text-xs tracking-wide ${gold}`}>
            {s.orders}
          </button>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            aria-label="Language"
            className="border border-white/25 bg-[#111211] px-2 py-1 text-xs text-white"
          >
            {LANGS.filter((l) => LOCALES.includes(l.code)).map((l) => (
              <option key={l.code} value={l.code}>
                {l.abbr}
              </option>
            ))}
          </select>
        </div>
      </header>

      {!tg?.initData && <p className="mb-5 border border-[#d7c6a5]/40 p-3 text-xs leading-5 text-[#d7c6a5]">{s.openTg}</p>}

      {screen.name === "home" && (
        <>
          <p className="mb-6 text-base leading-7 text-white/70">{s.about}</p>
          <h2 className={`mb-3 text-xs tracking-[0.25em] ${gold}`}>{s.products.toUpperCase()}</h2>
          <div className="grid gap-3">
            {products.map((p) => (
              <button key={p.slug} onClick={() => push({ name: "product", p })} className="border border-white/15 bg-white/[0.03] p-5 text-left active:bg-white/10">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-lg font-medium">{p.name}</span>
                  {p.soon && <span className="border border-white/25 px-2 py-0.5 text-[10px] tracking-[0.15em] text-white/70">{t.soonLabel}</span>}
                </div>
                <p className="mt-2 text-sm leading-6 text-white/60">{p.tagline}</p>
              </button>
            ))}
          </div>
          <h2 className={`mb-3 mt-8 text-xs tracking-[0.25em] ${gold}`}>{s.b2b.toUpperCase()}</h2>
          <button onClick={() => push({ name: "request", p: "data" })} className="w-full border border-white/15 bg-white/[0.03] p-5 text-left active:bg-white/10">
            <span className="text-lg font-medium">{s.poland}</span>
            <p className="mt-2 text-sm leading-6 text-white/60">{s.polandText}</p>
            <p className={`mt-2 text-sm ${gold}`}>{s.polandPrice}</p>
          </button>
        </>
      )}

      {screen.name === "product" && (
        <ProductScreen
          p={screen.p}
          t={t}
          s={s}
          onDemo={() => push({ name: "demo" })}
          onRequest={() => push({ name: "request", p: screen.p, notify: screen.p.soon })}
          open={open}
        />
      )}

      {screen.name === "demo" && <DemoScreen s={s} post={post} open={open} tg={tg} />}

      {screen.name === "request" && (
        <RequestScreen
          target={screen.p}
          notify={screen.notify}
          t={t}
          s={s}
          post={post}
          open={open}
          tg={tg}
        />
      )}

      {screen.name === "orders" && <OrdersScreen s={s} post={post} open={open} />}
    </main>
  );
}

type PostFn = (path: string, body: Record<string, unknown>) => Promise<{ ok: boolean; status: number; json: Record<string, unknown> }>;

function ProductScreen({ p, t, s, onDemo, onRequest, open }: { p: Product; t: Tr; s: ReturnType<typeof ui>; onDemo: () => void; onRequest: () => void; open: (u: string) => void }) {
  return (
    <div>
      {p.label && <span className={`text-[11px] tracking-[0.2em] ${gold}`}>{p.label}</span>}
      <h1 className="mt-3 text-3xl font-medium tracking-tight">{p.name}</h1>
      {p.tagline && <p className="mt-3 text-base leading-7 text-white/80">{p.tagline}</p>}
      {p.description && <p className="mt-4 text-sm leading-7 text-white/60">{p.description}</p>}
      {p.points && (
        <ul className="mt-5 space-y-2 text-sm leading-6 text-white/80">
          {p.points.map((x) => (
            <li key={x} className="flex gap-3">
              <span className={gold}>—</span>
              {x}
            </li>
          ))}
        </ul>
      )}
      {p.pricing && <p className={`mt-5 text-sm leading-6 ${gold}`}>{p.pricing}</p>}
      {p.forWho && (
        <div className="mt-6">
          <h3 className="text-xs tracking-[0.2em] text-white/50">{s.forWho.toUpperCase()}</h3>
          <ul className="mt-2 space-y-1 text-sm text-white/70">
            {p.forWho.map((x) => (
              <li key={x}>· {x}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-8 grid gap-3">
        {p.slug === "menu" && !p.soon && (
          <button onClick={onDemo} className={btn}>
            {s.demo}
          </button>
        )}
        {p.slug === "services" && (
          <>
            <button onClick={() => open(`${location.origin}/demo/beauty.html`)} className={btn}>
              {s.beauty}
            </button>
            <button onClick={() => open(`${location.origin}/demo/auto.html`)} className={btn2}>
              {s.auto}
            </button>
          </>
        )}
        <button onClick={onRequest} className={p.slug === "menu" || p.slug === "services" ? btn2 : btn}>
          {p.soon ? t.notifyLabel : s.request}
        </button>
      </div>
    </div>
  );
}

function DemoScreen({ s, post, open, tg }: { s: ReturnType<typeof ui>; post: PostFn; open: (u: string) => void; tg: Tg | null }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [url, setUrl] = useState("");
  const errors: Record<string, string> = {
    rate_limited: s.tooMany,
    empty: s.demoHint,
    no_photo: s.demoHint,
    too_big: "Max 4 MB",
    bad_type: "JPG / PNG / WebP",
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setErr("");
    try {
      const r = await fetch("/api/menu/demo", { method: "POST", body: form });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) {
        setErr(errors[j.error] ?? s.fail);
        tg?.HapticFeedback?.notificationOccurred("error");
        return;
      }
      const link = `${location.origin}/m/${j.slug}`;
      setUrl(link);
      tg?.HapticFeedback?.notificationOccurred("success");
      // Let the admin know (with the Telegram contact); failure here must not affect the customer.
      post("/api/tg/lead", { product: "menu", title: "KADEX Menu demo", name: String(form.get("name") ?? ""), message: `Demo: ${link}` }).catch(() => null);
    } catch {
      setErr(s.fail);
    } finally {
      setBusy(false);
    }
  }

  if (url)
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-medium">{s.demoTitle}</h1>
        <p className="text-sm leading-6 text-white/70">{s.demoDone}</p>
        <button onClick={() => open(url)} className={btn}>
          {s.openDemo}
        </button>
      </div>
    );

  return (
    <form onSubmit={submit} className="space-y-4">
      <h1 className="text-2xl font-medium">{s.demoTitle}</h1>
      <p className="text-sm leading-6 text-white/60">{s.demoHint}</p>
      <input name="name" required maxLength={80} placeholder={s.venue} className={field} />
      <textarea name="text" rows={8} placeholder={s.menuText} className={field} />
      <label className="block text-sm text-white/60">
        {s.photo}
        <input name="file" type="file" accept="image/jpeg,image/png,image/webp" className="mt-2 block w-full text-sm" />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button disabled={busy} className={btn}>
        {busy ? s.creating : s.create}
      </button>
      {err && <p className="text-sm text-red-400">{err}</p>}
    </form>
  );
}

function RequestScreen({ target, notify, t, s, post, open, tg }: { target: Product | "data"; notify?: boolean; t: Tr; s: ReturnType<typeof ui>; post: PostFn; open: (u: string) => void; tg: Tg | null }) {
  const isData = target === "data";
  const title = isData ? s.poland : target.name;
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error" | "many">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    const r = await post("/api/tg/lead", {
      product: isData ? "data" : target.slug,
      title,
      name: f.get("name"),
      contact: f.get("contact"),
      message: [notify && "Notify at launch", isData && "Free sample request", f.get("message")].filter(Boolean).join(" · "),
    }).catch(() => null);
    const ok = Boolean(r?.ok);
    setState(ok ? "ok" : r?.status === 429 ? "many" : "error");
    tg?.HapticFeedback?.notificationOccurred(ok ? "success" : "error");
  }

  async function buy() {
    const r = await post("/api/tg/buy", {}).catch(() => null);
    if (r?.ok && typeof r.json.url === "string") open(r.json.url);
    else setState("error");
  }

  if (state === "ok") return <p className="text-xl font-medium leading-8">{t.formSent}</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-medium">{title}</h1>
      {isData && (
        <div className="space-y-3 border border-white/15 p-4">
          <p className="text-sm leading-6 text-white/70">{s.polandText}</p>
          <p className={`text-sm ${gold}`}>{s.polandPrice}</p>
          <button onClick={buy} className={btn}>
            {s.buy} · {s.polandPrice.split(" · ")[0]}
          </button>
        </div>
      )}
      <form onSubmit={submit} className="space-y-3">
        <h2 className={`pt-2 text-xs tracking-[0.2em] ${gold}`}>{(isData ? s.sample : notify ? t.notifyLabel : s.request).toUpperCase()}</h2>
        <input name="name" maxLength={80} placeholder={t.formName} className={field} autoComplete="name" />
        <input name="contact" maxLength={120} placeholder={t.formContact} className={field} />
        <textarea name="message" rows={4} maxLength={800} placeholder={t.formMessage} className={field} />
        <button disabled={state === "sending"} className={isData ? btn2 : btn}>
          {t.formSend}
        </button>
        {state === "error" && <p className="text-sm text-red-400">{s.fail}</p>}
        {state === "many" && <p className="text-sm text-red-400">{s.tooMany}</p>}
      </form>
    </div>
  );
}

function OrdersScreen({ s, post, open }: { s: ReturnType<typeof ui>; post: PostFn; open: (u: string) => void }) {
  const [orders, setOrders] = useState<Order[] | null>(null);
  useEffect(() => {
    let live = true;
    post("/api/tg/orders", {})
      .then((r) => live && setOrders(r.ok ? (r.json.orders as Order[]) : []))
      .catch(() => live && setOrders([]));
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const label = (st: string) => (s as unknown as Record<string, string>)[`s_${st}`] ?? st;
  return (
    <div>
      <h1 className="mb-4 text-2xl font-medium">{s.orders}</h1>
      {orders === null && <p className="text-sm text-white/50">…</p>}
      {orders?.length === 0 && <p className="text-sm text-white/60">{s.noOrders}</p>}
      <div className="grid gap-3">
        {orders?.map((o) => (
          <div key={o.id} className="border border-white/15 p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-medium">{o.title}</span>
              <span className={`text-xs ${gold}`}>{label(o.status)}</span>
            </div>
            <p className="mt-1 text-xs text-white/40">
              #{o.id} · {new Date(o.at).toLocaleDateString()}
            </p>
            {o.payUrl && (
              <button onClick={() => open(o.payUrl!)} className={`${btn} mt-3`}>
                {s.pay}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
