import type { Metadata } from "next";
const BASE = "https://aiworkbenches.tech";
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = `${BASE}${path}`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | AI Workbenches`, description, url, siteName: "AI Workbenches", type: "website",
      images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: `${title} | AI Workbenches`, description, images: ["/opengraph-image"] },
    robots: { index: true, follow: true },
  };
}
export const SITE = BASE;
