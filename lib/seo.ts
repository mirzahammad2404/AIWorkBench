import type { Metadata } from "next";
const BASE = "https://aiworkbenches.tech";
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "AI Workbenches, free prompt enhancer. Rough idea in, ready prompts out.",
};

export function pageMeta(
  path: string,
  title: string,
  description: string,
  opts?: { type?: "website" | "article"; publishedTime?: string; modifiedTime?: string }
): Metadata {
  const url = `${BASE}${path}`;
  const type = opts?.type ?? "website";
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | AI Workbenches`, description, url, siteName: "AI Workbenches",
      locale: "en_US",
      ...(type === "article"
        ? { type: "article" as const, publishedTime: opts?.publishedTime, modifiedTime: opts?.modifiedTime ?? opts?.publishedTime, authors: ["Hammad Mustafa"] }
        : { type: "website" as const }),
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: `${title} | AI Workbenches`, description, images: [OG_IMAGE] },
    robots: { index: true, follow: true },
  };
}
export const SITE = BASE;
