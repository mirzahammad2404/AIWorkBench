import { pageMeta } from "@/lib/seo";
import Link from "next/link";
export const metadata = pageMeta("/prompts", "Free AI Prompts by Role", "Copy ready AI prompts for content writers, students, employees, marketers, developers and job seekers, ready for ChatGPT, Gemini and Claude.");
const PROMPTS = [
  ["Content writer hook bank", "Give me 10 hooks for a reel about [topic] for [audience]. Mix question, bold claim and number hooks. Each under 12 words."],
  ["Student exam explainer", "Explain [chapter] for class [level] in simple words. Add 3 examples, 5 likely exam questions with answers, and a one page revision summary."],
  ["Employee status update", "Turn these rough notes into a clear status update for my manager: [notes]. Format: done, in progress, blocked, next steps."],
  ["Marketer offer angle", "For [product] aimed at [audience], write 5 offer angles. Each with hook, pain, promise and one call to action."],
  ["Developer code review", "Review this [stack] code for bugs, security and readability: [code]. List issues by severity with fixed snippets."],
  ["Job seeker cover note", "Write a 120 word cover note for [role] at [company]. Lead with my strongest achievement: [achievement]. Tone confident, not arrogant."],
];
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">Prompt library</p>
      <h1 className="page-title">Copy ready prompts by role.</h1>
      <p className="lead">Replace the brackets, or run any prompt through the <Link href="/tools/prompt-enhancer" style={{ color: "var(--accent)" }}>analyzer</Link> first to catch red flags.</p>
      <div className="gallery">
        {PROMPTS.map(([title, body]) => (
          <article key={title} className="card reveal"><span className="tag">free prompt</span>
            <h3>{title.toLowerCase()}</h3><div className="sample">{body}</div></article>
        ))}
      </div>
      <p className="lead" style={{ marginTop: 28 }}>Want these prompts to land first time? Read <Link href="/guides/how-to-write-better-ai-prompts" style={{ color: "var(--accent)" }}>how to write better AI prompts</Link>, then check your draft against the <Link href="/guides/common-prompt-mistakes" style={{ color: "var(--accent)" }}>common prompt mistakes</Link> before you send it.</p>
    </section>
  );
}
