import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/m/", "/c/", "/menu/new"] }],
    sitemap: "https://www.kadex.vip/sitemap.xml",
  };
}
