import Link from "next/link";
import PromptAnalyzer from "@/components/PromptAnalyzer";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, faqJsonLd, breadcrumbJsonLd, SITE } from "@/lib/seo";

export const metadata = pageMetadata(
  "Free Prompt Enhancer and Prompt Analyzer",
  "Free prompt enhancer and prompt checker. Paste a rough prompt or script, get a score, red flags and a structured prompt to improve ChatGPT, Gemini and Claude answers.",
  "/tools/prompt-enhancer"
);

const FAQS: [string, string][] = [
  ["What is a prompt enhancer?", "A prompt enhancer takes a rough instruction and rebuilds it with the parts models need: role, audience, context, format, constraints and expected output. This free prompt enhancer also marks what is missing first, so you learn why the original prompt was weak."],
  ["How does the prompt analyzer score work?", "The prompt checker runs rule based checks for your role: hook strength, audience, format, constraints, numbers, examples, body flow and call to action. Each red flag comes with a plain fix, and the rebuilt structure shows the corrected version."],
  ["How do I improve ChatGPT prompts with this tool?", "Pick your role, choose ChatGPT, write the expected output, then paste your rough prompt. Fix the red flags in order, copy the structured prompt, and paste it into ChatGPT. The same flow works to improve Gemini and Claude prompts."],
  ["Is my script uploaded?", "No. Analysis runs in your browser with rule based checks. Nothing you paste leaves your device, and no account is needed."],
  ["Which roles does the prompt enhancer support?", "Content writer, student, employee, marketer, developer, business owner, teacher and job seeker. Rules change per role, so a content writer gets hook, body and CTA checks while a developer gets task, stack and constraints checks."],
  ["Is the prompt enhancer free?", "Yes. The prompt analyzer is free with no account wall. A pro layer may come later for saved history and presets, but the core checker stays free."],
];

export default function Page() {
  return (
    <section className="block wrap" aria-labelledby="enhancer-title">
      <JsonLd data={[
        {
          "@context": "https://schema.org", "@type": "SoftwareApplication",
          name: "AI Workbenches Prompt Enhancer", url: `${SITE}/tools/prompt-enhancer`,
          applicationCategory: "UtilitiesApplication", operatingSystem: "Any modern browser",
          description: "Free prompt enhancer and prompt analyzer that flags mistakes in rough prompts and scripts and rebuilds them into structured prompts for ChatGPT, Gemini and Claude.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          author: { "@type": "Person", name: "Hammad Mustafa" },
        },
        faqJsonLd(FAQS),
        breadcrumbJsonLd([["Home", ""], ["Tools", "/tools"], ["Prompt Enhancer", "/tools/prompt-enhancer"]]),
      ]} />
      <p className="label">Flagship tool · free</p>
      <h1 id="enhancer-title" className="page-title">Free prompt enhancer and prompt analyzer</h1>
      <p className="lead" style={{ marginBottom: 16 }}>
        Weak answers usually start with a weak prompt. This free prompt enhancer works like a prompt checker for your
        rough draft: pick one of 8 roles, state the expected output, paste your prompt or script, and the analyzer
        flags the mistakes before rebuilding the structure. Content writers get hook, body and call to action checks
        with 2 to 3 hook types. Students, employees, marketers, developers, business owners, teachers and job seekers
        each get checks matched to their work.
      </p>
      <p className="lead" style={{ marginBottom: 28 }}>
        Use it to improve ChatGPT prompts, Gemini prompts and Claude prompts without learning prompt engineering
        first. Analysis runs in your browser, nothing is uploaded, and the final structured prompt is ready to copy.
        New here? Start from our <Link href="/prompts" style={{ color: "var(--orange)" }}>free AI prompts by role</Link> or
        read the <Link href="/guides" style={{ color: "var(--orange)" }}>prompt writing guides</Link>, then run your draft through the checker.
      </p>
      <PromptAnalyzer />
      <article style={{ marginTop: 48 }}>
        <h2>How the prompt checker improves your prompt</h2>
        <p className="lead">
          First the analyzer scores your draft out of 100 and lists red flags by severity, from a weak hook and a
          missing audience to vague words, missing numbers and no output format. Then it rebuilds the structure for
          your role and platform, and hands back a copy ready prompt. You stay in control of the words, the tool only
          marks structure, so the result still sounds like you.
        </p>
      </article>
      <div className="faq" style={{ marginTop: 44 }} aria-label="prompt enhancer frequently asked questions">
        <h2>Prompt enhancer questions</h2>
        {FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
  );
}
