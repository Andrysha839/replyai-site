"use client";
import { useState } from "react";

type Cat = { title: string; items: { name: string; desc?: string; price?: number }[] };

export default function NewMenu() {
  const [key, setKey] = useState("");
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [cats, setCats] = useState<Cat[]>([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [hours, setHours] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [msg, setMsg] = useState("");
  const [res, setRes] = useState<{ url: string; qrSvg: string } | null>(null);

  async function generate() {
    setMsg("Обробляю…");
    const f = new FormData();
    f.set("key", key);
    if (file) f.set("file", file);
    else f.set("text", text);
    const r = await fetch("/api/menu/generate", { method: "POST", body: f });
    const j = await r.json();
    if (!r.ok) return setMsg(j.error === "no_ai_key" ? "Для фото потрібен ANTHROPIC_API_KEY у Vercel. Текст працює без нього." : `Помилка: ${j.error}`);
    setCats(j.categories);
    setMsg(j.categories.length ? "Перевір і виправ нижче" : "Нічого не знайдено");
  }

  async function save() {
    const r = await fetch("/api/menu/save", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key, name, address, hours, whatsapp, categories: cats }),
    });
    const j = await r.json();
    if (!r.ok) return setMsg(`Помилка: ${j.error}`);
    setRes(j);
  }

  const upd = (ci: number, ii: number, patch: Partial<Cat["items"][number]>) =>
    setCats((c) => c.map((x, a) => (a !== ci ? x : { ...x, items: x.items.map((y, b) => (b === ii ? { ...y, ...patch } : y)) })));
  const inp = "w-full rounded border px-2 py-1";

  return (
    <main className="mx-auto max-w-2xl space-y-4 p-4 text-neutral-900">
      <h1 className="text-2xl font-bold">KADEX Menu — генератор</h1>
      <input className={inp} type="password" placeholder="Ключ адміна" value={key} onChange={(e) => setKey(e.target.value)} />
      <textarea className={inp} rows={8} placeholder={"PIZZE\nMargherita pomodoro, mozzarella 7,00\nDiavola 9\nBIBITE\nCoca Cola 3"} value={text} onChange={(e) => setText(e.target.value)} />
      <div>
        <label className="text-sm">або фото меню (jpg/png/webp до 4 МБ): </label>
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      </div>
      <button onClick={generate} className="rounded bg-black px-4 py-2 text-white">Згенерувати</button>
      {msg && <p className="text-sm">{msg}</p>}
      {cats.length > 0 && (
        <>
          <div className="grid gap-2 sm:grid-cols-2">
            <input className={inp} placeholder="Назва закладу" value={name} onChange={(e) => setName(e.target.value)} />
            <input className={inp} placeholder="WhatsApp (393331234567)" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
            <input className={inp} placeholder="Адреса" value={address} onChange={(e) => setAddress(e.target.value)} />
            <input className={inp} placeholder="Години роботи" value={hours} onChange={(e) => setHours(e.target.value)} />
          </div>
          {cats.map((c, ci) => (
            <section key={ci} className="space-y-1">
              <input className={`${inp} font-semibold`} value={c.title} onChange={(e) => setCats((a) => a.map((x, i) => (i === ci ? { ...x, title: e.target.value } : x)))} />
              {c.items.map((i, ii) => (
                <div key={ii} className="flex gap-1">
                  <input className={inp} value={i.name} onChange={(e) => upd(ci, ii, { name: e.target.value })} />
                  <input className={inp} value={i.desc ?? ""} onChange={(e) => upd(ci, ii, { desc: e.target.value })} />
                  <input className="w-20 rounded border px-2 py-1" value={i.price ?? ""} onChange={(e) => upd(ci, ii, { price: e.target.value === "" ? undefined : parseFloat(e.target.value.replace(",", ".")) })} />
                  <button onClick={() => setCats((a) => a.map((x, k) => (k === ci ? { ...x, items: x.items.filter((_, b) => b !== ii) } : x)))}>✕</button>
                </div>
              ))}
            </section>
          ))}
          <button onClick={save} disabled={!name} className="rounded bg-green-600 px-4 py-2 text-white disabled:opacity-40">Опублікувати меню + QR</button>
        </>
      )}
      {res && (
        <div className="space-y-2">
          <a className="text-blue-600 underline" href={res.url} target="_blank">{res.url}</a>
          <div><a className="text-blue-600 underline" href={`${res.url}/qr`} target="_blank">Сторінка QR для друку</a></div>
          <div className="w-64" dangerouslySetInnerHTML={{ __html: res.qrSvg }} />
        </div>
      )}
    </main>
  );
}
