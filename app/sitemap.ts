import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";

const BASE = "https://aiworkbenches.tech";
// Fixed date for static pages. Bump only when that page content actually changes,
// so the sitemap does not claim false freshness on every build.
const STATIC_DATE = "2026-12-21";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: STATIC_DATE, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/tools/prompt-enhancer`, lastModified: STATIC_DATE, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/guides`, lastModified: STATIC_DATE, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/prompts`, lastModified: STATIC_DATE, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/tools`, lastModified: STATIC_DATE, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/about`, lastModified: STATIC_DATE, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/contact`, lastModified: STATIC_DATE, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/feedback`, lastModified: STATIC_DATE, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/privacy`, lastModified: STATIC_DATE, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: STATIC_DATE, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/disclaimer`, lastModified: STATIC_DATE, changeFrequency: "yearly", priority: 0.3 },
  ];
  const guidePages: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${BASE}/guides/${g.slug}`,
    lastModified: g.date,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  return [...staticPages, ...guidePages];
}
