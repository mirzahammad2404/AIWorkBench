import Link from "next/link";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";

export default function Home() {
  const roles = [
    ["Content Writer", "Hook, body and CTA marked and rebuilt.", "Weak hook flagged, 3 hook types given"],
    ["Student", "Clear questions with level and format.", "Missing chapter context flagged"],
    ["Employee", "Briefs and updates a manager can act on.", "No deadline or owner flagged"],
    ["Marketer", "Offer angles with audience and one CTA.", "Vague audience flagged"],
    ["Developer", "Task, stack, constraints, expected output.", "Missing stack flagged"],
    ["Business Owner", "Offers and next steps, ready to execute.", "No numbers or proof flagged"],
    ["Teacher", "Lesson structure with examples and checks.", "Missing class level flagged"],
    ["Job Seeker", "Cover notes led by real achievements.", "Generic opening flagged"],
  ];
  const names = roles.map((r) => r[0]);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
        ["Is everything free?", "Yes. The MVP has no paid tools and no account wall."],
        ["Is my text uploaded?", "No. Analysis runs in your browser. Nothing is sent to a server."],
        ["Is the analyzer using AI?", "It is rule based analysis built from prompt structure rules per role. That keeps it instant, private and free."],
        ["Which AI tools does it work with?", "The structured prompt works in ChatGPT, Gemini and Claude."],
      ].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <Hero />
      <div className="wrap">
        <div className="gallery">
          {roles.map(([role, desc, sample], i) => (
            <Link key={role} href="/tools/prompt-enhancer" className={`card reveal ${i === 0 ? "tall" : ""}`}>
              <span className="tag">role · prompt enhancer</span>
              <h2 className="card-title">{role}</h2>
              <p>{desc}</p>
              <div className="sample">{sample}</div>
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
        <h2>Three steps, under a minute.</h2>
        <div className="grid3">
          {[
            ["1. Pick your role", "Content writer, student, marketer, developer and more. Rules change per role."],
            ["2. Paste the rough version", "A prompt, a script, a cover note. Expected output first, so the tool steers toward your result."],
            ["3. Fix the red flags", "Structured prompt first, then red flags with fixes, ready to copy into ChatGPT, Gemini or Claude."],
          ].map(([t, d]) => <div key={t} className="card"><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>

      <section className="block wrap reveal">
        <p className="label">Made for daily work</p>
        <h2>Built for the work you do daily.</h2>
        <div className="grid3">
          {[
            ["Creators", "Hooks that stop the scroll, scripts with a body that holds and one clear CTA."],
            ["Students and teachers", "Clear questions, level aware explanations and lesson structure."],
            ["Teams and owners", "Briefs, offers and next steps that an AI can actually execute."],
          ].map(([t, d]) => <div key={t} className="card"><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>

      <section className="block wrap">
        <p className="label">Free prompt enhancer</p>
        <h2>What AI Workbenches does</h2>
        <p className="lead">AI Workbenches is a free prompt enhancer and prompt analyzer for people who use ChatGPT, Gemini or Claude in daily work. Most weak AI answers start with a weak prompt: no audience, no format, no numbers and no clear result. This tool fixes that before you send the prompt.</p>
        <p>Enter three things only. Your role, for example content writer, student, freelancer, marketer or developer. Your use case, meaning the result you want. Then your rough prompt, exactly as you would have typed it. The analyzer checks it against structure rules for your role, flags vague words, missing audience, missing constraints and weak openings, and returns a structured prompt first, ready to copy into your AI tool. Red flags and fixes sit below it, so you learn what was wrong and write sharper prompts next time.</p>
        <p>Everything runs in your browser. Nothing you type is uploaded, stored or sent to a paid API, and there is no account wall. New to prompt structure? Start with <Link href="/guides/how-to-write-better-ai-prompts">how to write better AI prompts</Link>, then <Link href="/guides/why-chatgpt-gives-generic-answers">why ChatGPT gives generic answers</Link>, then use the <Link href="/guides/structured-prompt-template">structured prompt template</Link> and the <Link href="/guides/hook-body-cta-in-plain-words">hook, body and CTA guide</Link>. All thirteen guides are free on the <Link href="/guides">guides page</Link>, and the <Link href="/tools/prompt-enhancer">prompt enhancer</Link> is ready when you are.</p>
      </section>

      <section className="block wrap reveal">
        <p className="label">Questions</p>
        <h2>Before you paste.</h2>
        <div className="faq">
          {[
            ["Is everything free?", "Yes. The MVP has no paid tools and no account wall. A pro layer may come later for saved history and presets."],
            ["Is my text uploaded?", "No. Analysis runs in your browser. Nothing is sent to a server."],
            ["Is the analyzer using AI?", "It is rule based analysis built from prompt structure rules per role. That keeps it instant, private and free."],
            ["Which AI tools does it work with?", "ChatGPT, Gemini and Claude, each with its own structure notes."],
          ].map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>
    </>
  );
}
