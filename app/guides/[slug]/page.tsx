import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { guides, getGuide, relatedGuides } from "@/lib/guides";
import { pageMeta, SITE } from "@/lib/seo";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = getGuide(params.slug);
  if (!guide) return {};
  return pageMeta(`/guides/${guide.slug}`, guide.title, guide.description, { type: "article", publishedTime: guide.date, modifiedTime: guide.date });
}

function formatDate(iso: string): string {
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${months[month - 1]} ${year}`;
}

export default function Page({ params }: { params: { slug: string } }) {
  const guide = getGuide(params.slug);
  if (!guide) notFound();
  const url = `${SITE}/guides/${guide.slug}`;
  const related = relatedGuides(guide.slug);
  const wordCount = [guide.excerpt, ...guide.sections.flatMap((s) => [...s.paragraphs, ...(s.list ?? [])]), ...guide.faqs.flatMap((f) => [f.q, f.a])]
    .join(" ").split(/\s+/).filter(Boolean).length;

  return (
    <section className="block wrap">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        datePublished: guide.date,
        dateModified: guide.date,
        inLanguage: "en", image: `${SITE}/opengraph-image`, wordCount,
        author: { "@type": "Person", name: "Hammad Mustafa", url: "https://www.linkedin.com/in/hammad-mustafa-69b264385/", sameAs: ["https://www.linkedin.com/in/hammad-mustafa-69b264385/", "https://github.com/mirzahammad2404"] },
        publisher: { "@type": "Organization", name: "AI Workbenches", url: SITE },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        url,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE}/guides` },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }} />

      <article className="article">
        <p className="label"><Link href="/guides">Guides</Link></p>
        <h1>{guide.title}</h1>
        <p className="article-meta">
          By Hammad Mustafa · <time dateTime={guide.date}>{formatDate(guide.date)}</time> · {guide.readingTime}
        </p>
        <p className="article-excerpt">{guide.excerpt}</p>

        {guide.sections.map((section, i) => (
          <div key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}
            {section.list ? (
              <ul>
                {section.list.map((item) => (
                  <li key={item.slice(0, 48)}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.sample ? <div className="sample article-sample">{section.sample}</div> : null}
            {i === 2 ? (
              <div className="article-cta">
                <p>Have a rough prompt of your own? Run it through the free prompt enhancer. It rebuilds the prompt into a structured version and flags weak spots. Analysis runs in your browser.</p>
                <Link className="btn btn-primary" href="/tools/prompt-enhancer">Try the prompt enhancer</Link>
              </div>
            ) : null}
          </div>
        ))}

        <h2>Frequently asked questions</h2>
        <div className="faq">
          {guide.faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>

        <div className="article-cta">
          <p>Put this into practice now. Paste your rough prompt into the prompt enhancer, choose a role and a use case, and get a structured prompt with red flags and fixes.</p>
          <Link className="btn btn-primary" href="/tools/prompt-enhancer">Open the prompt enhancer</Link>
        </div>
      </article>

      <div className="article-related">
        <h2>Related guides</h2>
        <div className="grid3" style={{ marginTop: 22 }}>
          {related.map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="card reveal">
              <span className="tag">guide</span>
              <h3>{g.title}</h3>
              <p style={{ marginTop: 10 }}>{g.excerpt}</p>
              <p className="article-card-meta">{formatDate(g.date)} · {g.readingTime}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
