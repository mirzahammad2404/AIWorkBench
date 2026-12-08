import Link from "next/link";
import Hero from "@/components/Hero";
import { tools } from "@/lib/tools";

export default function Home() {
  const names = tools.map((t) => t.name);
  return (
    <>
      <Hero />
      <div className="wrap">
        <div className="gallery">
          {tools.slice(0, 9).map((t, i) => (
            <Link key={t.slug} href={`/tools/${t.slug}`} className={`card reveal ${i === 0 ? "tall" : ""}`}>
              <span className="tag">{t.category} · {t.status === "live" ? "live" : "coming soon"}</span>
              <h3>{t.name.toLowerCase()}</h3>
              <p>{t.tagline}</p>
              <div className="sample">{t.sample}</div>
            </Link>
          ))}
        </div>
      </div>

      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...names, ...names].map((n, i) => <span key={i}>{n} ✦</span>)}
        </div>
      </div>

      <section className="block wrap reveal">
        <p className="label">Flagship tool</p>
        <h2>Your prompt, marked like a teacher would.</h2>
        <p className="lead">Choose from 8 roles, from content writer to job seeker. Paste a rough prompt or script. The analyzer flags weak hooks, missing audience, vague words and missing calls to action, then rebuilds hook, body and CTA structure for your role.</p>
        <p style={{ marginTop: 22 }}><Link className="btn btn-primary btn-lg" href="/tools/prompt-enhancer">Analyze my prompt</Link></p>
      </section>

      <section className="block wrap reveal">
        <p className="label">How it works</p>
        <div className="grid3">
          {[
            ["1. Pick your role", "Content writer, student, marketer, developer and more. Rules change per role."],
            ["2. Paste the rough version", "A prompt, a script, a cover note. Expected output first, so the tool steers toward your result."],
            ["3. Fix the red flags", "Score, fixes, rebuilt structure and a copy ready prompt for ChatGPT, Gemini or Claude."],
          ].map(([t, d]) => <div key={t} className="card"><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>

      <section className="block wrap reveal">
        <p className="label">Made for daily work</p>
        <div className="grid3">
          {[
            ["Creators", "Hooks that stop the scroll, scripts with a body that holds and one clear CTA."],
            ["Students and teachers", "Clear questions, level aware explanations and lesson structure."],
            ["Teams and owners", "Briefs, offers and next steps that an AI can actually execute."],
          ].map(([t, d]) => <div key={t} className="card"><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>

      <section className="block wrap reveal">
        <p className="label">Questions</p>
        <div className="faq">
          {[
            ["Is everything free?", "Yes. The MVP has no paid tools and no account wall. A pro layer may come later for saved history and presets."],
            ["Is my text uploaded?", "No. Analysis and tools run in your browser. Nothing is sent to a server."],
            ["Is the analyzer using AI?", "It is rule based analysis built from prompt structure rules per role. That keeps it instant, private and free."],
            ["Which AI tools does it work with?", "ChatGPT, Gemini and Claude, plus image and video prompt structure."],
          ].map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>
    </>
  );
}
