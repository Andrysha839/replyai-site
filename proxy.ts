import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Мови з повним перекладом (мають власні адреси /xx)
const LOCALES = ["en", "uk", "it", "pl", "de", "fr", "es", "pt", "nl", "zh", "ar", "ja"];

function pickLocale(req: NextRequest): string {
  const cookie = req.cookies.get("selected_lang")?.value;
  if (cookie && LOCALES.includes(cookie)) return cookie;
  const header = req.headers.get("accept-language") ?? "";
  for (const part of header.split(",")) {
    const code = part.trim().slice(0, 2).toLowerCase();
    if (LOCALES.includes(code)) return code;
  }
  return "en";
}

export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  url.pathname = `/${pickLocale(req)}${req.nextUrl.pathname === "/" ? "" : req.nextUrl.pathname}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: ["/", "/about", "/products/:path*", "/privacy", "/terms"],
};
