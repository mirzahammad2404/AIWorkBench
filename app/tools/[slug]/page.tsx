import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SimpleTool from "@/components/SimpleTool";
import { toolBySlug, tools } from "@/lib/tools";

export function generateStaticParams() {
  return tools.filter((t) => t.slug !== "prompt-enhancer").map((t) => ({ slug: t.slug }));
}
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const tool = toolBySlug(params.slug);
  if (!tool) return {};
  return { title: tool.name, description: `${tool.tagline} Free, no account, runs in your browser.` };
}
export default function ToolPage({ params }: { params: { slug: string } }) {
  const tool = toolBySlug(params.slug);
  if (!tool) notFound();
  const related = tools.filter((t) => t.slug !== tool.slug).slice(0, 3);
  return (
    <section className="block wrap">
      <p className="label">{tool.category} · {tool.status === "live" ? "live and free" : "coming soon"}</p>
      <h2>{tool.name}</h2>
      <p className="lead" style={{ marginBottom: 28 }}>{tool.tagline}</p>
      <SimpleTool slug={tool.slug} />
      <div className="grid2" style={{ marginTop: 36 }}>
        <div className="card"><h3>How to use it</h3>
          {tool.instructions.map((s, i) => <p key={s} style={{ marginTop: 8 }}>{i + 1}. {s}</p>)}
        </div>
        <div className="card"><h3>Privacy</h3>
          <p style={{ marginTop: 8 }}>This tool runs in your browser. Files and text are not uploaded, stored or shared. Close the tab and the input is gone.</p>
        </div>
      </div>
      <div className="faq" style={{ marginTop: 36 }}>
        {tool.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </div>
      <p className="label" style={{ marginTop: 40 }}>Related tools</p>
      <div className="grid3">
        {related.map((t) => <Link key={t.slug} href={`/tools/${t.slug}`} className="card"><h3>{t.name.toLowerCase()}</h3><p>{t.tagline}</p></Link>)}
      </div>
    </section>
  );
}
