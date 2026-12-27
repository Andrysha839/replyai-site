import { notFound } from "next/navigation";
import { headers } from "next/headers";
import QRCode from "qrcode";
import { getMenu } from "@/lib/menu";

export const dynamic = "force-dynamic";

/** Сторінка для друку (A5): QR + підпис італійською. Cmd+P → PDF. */
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const m = await getMenu((await params).slug);
  if (!m || m.demo) notFound();
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const url = `${h.get("x-forwarded-proto") ?? "https"}://${host}/m/${m.slug}`;
  const svg = await QRCode.toString(url, { type: "svg", margin: 1, width: 600 });
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 p-8 text-center text-neutral-900">
      <h1 className="text-4xl font-bold">{m.name}</h1>
      <p className="text-xl">Scansiona il QR e guarda il menu</p>
      <div className="w-full max-w-xs" dangerouslySetInnerHTML={{ __html: svg }} />
      <p className="break-all text-sm text-neutral-600">{url.replace(/^https?:\/\//, "")}</p>
      {m.whatsapp && <p className="text-lg">Ordina direttamente su WhatsApp</p>}
    </main>
  );
}
