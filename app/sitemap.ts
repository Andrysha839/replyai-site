import type { MetadataRoute } from "next";
import { productSlugs } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.kadex.vip";
  return [
    "",
    "/about",
    "/menu/info",
    "/privacy",
    "/terms",
    ...productSlugs.map((s) => `/products/${s}`),
  ].map((p) => ({ url: base + p, lastModified: new Date() }));
}
