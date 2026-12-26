import { pageMeta } from "@/lib/seo";
import { guides } from "@/lib/guides";
import Link from "next/link";
export const metadata = pageMeta("/guides", "Prompt Writing Guides", "Original guides on prompt structure, generic AI answers, hooks, expected output and privacy, to help you write better prompts.");

function formatDate(iso: string): string {
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${months[month - 1]} ${year}`;
}

export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">Guides</p>
      <h1 className="page-title">Learn the structure, then use the tool.</h1>
      <p className="lead">Short original guides that pair with the prompt enhancer.</p>
      <div className="grid2" style={{ marginTop: 30 }}>
        {guides.map((guide) => (
          <Link key={guide.slug} href={`/guides/${guide.slug}`} className="card reveal">
            <span className="tag">guide</span>
            <h3>{guide.title}</h3>
            <p style={{ marginTop: 10 }}>{guide.excerpt}</p>
            <p className="article-card-meta">
              <time dateTime={guide.date}>{formatDate(guide.date)}</time> · {guide.readingTime}
            </p>
          </Link>
        ))}
      </div>
      <p style={{ marginTop: 28 }}><Link className="btn btn-primary" href="/tools/prompt-enhancer">Try the analyzer</Link></p>
    </section>
  );
}
