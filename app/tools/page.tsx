import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { tools } from "@/lib/tools";
export const metadata = pageMeta("/tools", "Free Prompt Enhancer Tool", "One free flagship tool, the prompt enhancer. Enter your role, use case and rough prompt, get a structured prompt back. No account, nothing uploaded.");
export default function ToolsPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q || "").toLowerCase();
  const list = tools.filter((t) => !q || `${t.name} ${t.tagline} ${t.category}`.toLowerCase().includes(q));
  return (
    <section className="block wrap">
      <p className="label">Flagship tool</p>
      <h1 className="page-title">One tool, done properly.</h1>
      <p className="lead">For now AI Workbenches is the prompt analyzer and enhancer only. Free, no account, and your text stays on your device.</p>
      {q && <p className="notice" style={{ marginTop: 18 }}>Showing results for “{searchParams.q}”. <Link href="/tools" style={{ color: "var(--accent)" }}>Clear search</Link></p>}
      <div className="gallery">
        {list.map((t) => (
          <Link key={t.slug} href={`/tools/${t.slug}`} className="card reveal">
            <span className="tag">{t.category} · live</span>
            <h3>{t.name}</h3><p>{t.tagline}</p>
            <div className="sample">{t.sample}</div>
          </Link>
        ))}
      </div>
      {list.length === 0 && <p className="lead">No match for that search. The one tool here is the <Link href="/tools/prompt-enhancer" style={{ color: "var(--accent)" }}>prompt enhancer</Link>.</p>}
    </section>
  );
}
