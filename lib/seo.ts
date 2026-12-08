import type { Metadata } from "next";
export const SITE = "https://aiworkbenches.tech";
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = `${SITE}${path}`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | AI Workbenches`, description, url, siteName: "AI Workbenches", type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image", title: `${title} | AI Workbenches`, description },
    robots: { index: true, follow: true },
  };
}
export const faqJsonLd = (faqs: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
export const breadcrumbJsonLd = (items: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${path}` })),
});
