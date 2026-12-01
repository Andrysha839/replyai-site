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

// replyai.vip показує окрему сторінку B2B-баз (/data), kadex.vip лишається головним сайтом
const DATA_HOSTS = ["replyai.vip", "www.replyai.vip"];

export function proxy(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").split(":")[0].toLowerCase();
  if (DATA_HOSTS.includes(host)) {
    if (req.nextUrl.pathname === "/") {
      const rewrite = req.nextUrl.clone();
      rewrite.pathname = "/data";
      return NextResponse.rewrite(rewrite);
    }
    return NextResponse.next();
  }
  const url = req.nextUrl.clone();
  url.pathname = `/${pickLocale(req)}${req.nextUrl.pathname === "/" ? "" : req.nextUrl.pathname}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: ["/", "/about", "/products/:path*", "/privacy", "/terms"],
};
