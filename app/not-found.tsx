import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#111211] px-6 text-center text-[#f1eee7]">
      <div className="text-[13px] tracking-[0.3em] text-[#d7c6a5]">404</div>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] md:text-6xl">Page not found</h1>
      <p className="mt-3 text-sm text-white/50">Сторінку не знайдено · Pagina non trovata · Nie znaleziono strony</p>
      <Link href="/" className="mt-10 border border-white/25 px-6 py-3 text-[13px] tracking-[0.14em] transition hover:border-white/60">KADEX →</Link>
    </main>
  );
}
