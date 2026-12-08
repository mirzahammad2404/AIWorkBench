import type { Metadata } from "next";
import Link from "next/link";
import { tools } from "@/lib/tools";
export const metadata: Metadata = { title: "Free Online Tools", description: "Free browser tools for prompts, images, QR codes, text and JSON. No account, nothing uploaded." };
export default function ToolsPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q || "").toLowerCase();
  const list = tools.filter((t) => !q || `${t.name} ${t.tagline} ${t.category}`.toLowerCase().includes(q));
  return (
    <section className="block wrap">
      <p className="label">All tools</p>
      <h2>Free tools, ready in your browser.</h2>
      <p className="lead">Every MVP tool is free with no account. Your files and text stay on your device.</p>
      {q && <p className="notice" style={{ marginTop: 18 }}>Showing results for “{searchParams.q}”. <Link href="/tools" style={{ color: "var(--orange)" }}>Clear search</Link></p>}
      <div className="gallery">
        {list.map((t) => (
          <Link key={t.slug} href={`/tools/${t.slug}`} className="card reveal">
            <span className="tag">{t.category} · {t.status === "live" ? "live" : "coming soon"}</span>
            <h3>{t.name.toLowerCase()}</h3><p>{t.tagline}</p>
            <div className="sample">{t.sample}</div>
          </Link>
        ))}
      </div>
      {list.length === 0 && <p className="lead">No tool matches that search yet. Tell us on the <Link href="/feedback" style={{ color: "var(--orange)" }}>feedback page</Link>.</p>}
    </section>
  );
}
