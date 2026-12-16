import type { MetadataRoute } from "next";
import { tools } from "@/lib/tools";
import { guides } from "@/lib/guides";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://aiworkbenches.tech";
  const paths = ["", "/tools", "/prompts", "/guides", "/feedback", "/about", "/contact", "/privacy", "/terms", "/disclaimer",
    ...tools.filter((t) => t.status === "live").map((t) => `/tools/${t.slug}`),
    ...guides.map((g) => `/guides/${g.slug}`)];
  return paths.map((p) => ({ url: `${base}${p}`, lastModified: new Date(), changeFrequency: "weekly", priority: p === "" ? 1 : 0.7 }));
}
