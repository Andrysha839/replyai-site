import type { MetadataRoute } from "next";
import { productSlugs } from "@/lib/content";
import { TRANSLATED } from "@/lib/langs";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.kadex.vip";
  const paths = ["", "/about", "/how-it-works", "/privacy", "/terms", ...productSlugs.map((s) => `/products/${s}`)];
  const out: MetadataRoute.Sitemap = paths.flatMap((p) =>
    TRANSLATED.map((l) => ({
      url: `${base}/${l}${p}`,
      lastModified: new Date(),
      alternates: { languages: Object.fromEntries(TRANSLATED.map((x) => [x, `${base}/${x}${p}`])) },
    })),
  );
  out.push({ url: `${base}/menu/info`, lastModified: new Date() });
  return out;
}
