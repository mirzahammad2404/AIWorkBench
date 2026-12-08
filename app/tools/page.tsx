import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { tools } from "@/lib/tools";
export const metadata = pageMetadata("Free Prompt Enhancer Tool", "One free flagship tool, the prompt analyzer and enhancer for ChatGPT, Gemini and Claude. No account, and your text is never uploaded.", "/tools");
export default function ToolsPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q || "").toLowerCase();
  const list = tools.filter((t) => !q || `${t.name} ${t.tagline} ${t.category}`.toLowerCase().includes(q));
  return (
    <section className="block wrap">
      <p className="label">Flagship tool</p>
      <h1 className="page-title">One tool, done properly.</h1>
      <p className="lead">For now AI Workbenches is the prompt analyzer and enhancer only. Free, no account, and your text stays on your device.</p>
      {q && <p className="notice" style={{ marginTop: 18 }}>Showing results for “{searchParams.q}”. <Link href="/tools" style={{ color: "var(--orange)" }}>Clear search</Link></p>}
      <div className="gallery">
        {list.map((t) => (
          <Link key={t.slug} href={`/tools/${t.slug}`} className="card reveal">
            <span className="tag">{t.category} · live</span>
            <h3>{t.name}</h3><p>{t.tagline}</p>
            <div className="sample">{t.sample}</div>
          </Link>
        ))}
      </div>
      {list.length === 0 && <p className="lead">No match for that search. The one tool here is the <Link href="/tools/prompt-enhancer" style={{ color: "var(--orange)" }}>prompt enhancer</Link>.</p>}
    </section>
  );
}
