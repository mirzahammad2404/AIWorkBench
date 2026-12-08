import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://aiworkbenches.tech";
  const pages: [string, number, "weekly" | "monthly"][] = [
    ["", 1, "weekly"], ["/tools/prompt-enhancer", 0.95, "weekly"], ["/tools", 0.8, "weekly"],
    ["/prompts", 0.8, "weekly"], ["/guides", 0.8, "weekly"], ["/about", 0.5, "monthly"],
    ["/feedback", 0.4, "monthly"], ["/contact", 0.4, "monthly"],
    ["/privacy", 0.3, "monthly"], ["/terms", 0.3, "monthly"], ["/disclaimer", 0.3, "monthly"],
  ];
  return pages.map(([p, priority, changeFrequency]) => ({ url: `${base}${p}`, lastModified: new Date(), changeFrequency, priority }));
}
