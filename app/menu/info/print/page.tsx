import { headers } from "next/headers";
import QRCode from "qrcode";

export const dynamic = "force-dynamic";

/** A6 (візитка/листівка) для друку: Cmd+P → PDF. */
export default async function Print() {
  const h = await headers();
  const url = `${h.get("x-forwarded-proto") ?? "https"}://${h.get("x-forwarded-host") ?? h.get("host")}/menu/info`;
  const svg = await QRCode.toString(url, { type: "svg", margin: 1, width: 400 });
  return (
    <main className="mx-auto flex h-[148mm] w-[105mm] flex-col items-center justify-center gap-3 border p-6 text-center text-neutral-900 print:border-0">
      <style>{`@page{size:105mm 148mm;margin:0}`}</style>
      <div className="text-2xl font-bold">KADEX Menu</div>
      <div className="text-base">Menu digitale per il suo locale.<br />Gli ordini direttamente su WhatsApp.</div>
      <div className="w-48" dangerouslySetInnerHTML={{ __html: svg }} />
      <div className="text-sm">Inquadri il QR per vedere come funziona</div>
    </main>
  );
}
