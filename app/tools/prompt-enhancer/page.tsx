import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import PromptAnalyzer from "@/components/PromptAnalyzer";
import JsonLd from "@/components/JsonLd";
export const metadata = pageMeta("/tools/prompt-enhancer", "Free Prompt Enhancer and Prompt Analyzer", "Free prompt enhancer. Enter your role, use case and rough prompt or script, get a structured prompt first, then red flags with fixes. Runs in your browser.");

const faqs: [string, string][] = [
  ["How does it work?", "Enter your role, your use case and your rough prompt. You get the structured prompt first, then red flags with fixes for hook, audience, format and call to action."],
  ["Is my script uploaded?", "No. Analysis runs in your browser with rule based checks. Nothing leaves your device, and your prompt text is not sent to Google Analytics."],
  ["Where can I use the structured prompt?", "Paste it into ChatGPT, Gemini or Claude. The structure works in all three, because role, task, context and format are not tied to one model."],
  ["Does a longer prompt always give a better answer?", "No. Length only helps when each line removes a guess the model would otherwise make. Padding a prompt with repeated instructions usually makes the answer worse, not better."],
  ["What do the red flags mean?", "Each red flag names one weak spot in your rough prompt, such as a missing audience, vague quality words, or no format, and gives a concrete fix you can apply before you run the prompt."],
  ["When should I not use a prompt enhancer?", "Skip it for quick factual questions, and for anything where you cannot share the real context. A structured prompt cannot fix missing facts, and it should never invent results, prices or testimonials for you."],
];

export default function Page() {
  return (
    <section className="block wrap">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "AI Workbenches Prompt Enhancer", applicationCategory: "UtilitiesApplication", operatingSystem: "Web", url: "https://aiworkbenches.tech/tools/prompt-enhancer", inLanguage: "en", isAccessibleForFree: true, featureList: ["Structured prompt first, built on role, task, context and format", "Red flags with fixes for hook, audience, format and call to action", "Role based checks for content writers, students, employees, marketers, developers, business owners, teachers and job seekers", "Runs in your browser, nothing uploaded, no account"], offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, author: { "@type": "Person", name: "Hammad Mustafa", url: "https://www.linkedin.com/in/hammad-mustafa-69b264385/" } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://aiworkbenches.tech" },
        { "@type": "ListItem", position: 2, name: "Tools", item: "https://aiworkbenches.tech/tools" },
        { "@type": "ListItem", position: 3, name: "Prompt Enhancer", item: "https://aiworkbenches.tech/tools/prompt-enhancer" },
      ] }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <p className="label">Flagship tool · free</p>
      <h1 className="page-title">Prompt analyzer and enhancer</h1>
      <p className="lead" style={{ marginBottom: 28 }}>For content writers, students, employees, marketers, developers, business owners, teachers and job seekers. We flag the mistakes first, then rebuild the structure.</p>
      <PromptAnalyzer />

      <article className="article" style={{ marginTop: 64 }}>
        <p className="article-meta">By Hammad Mustafa · <time dateTime="2026-12-26">26 December 2026</time> · supporting guide for the tool above</p>
        <h2>What this prompt enhancer actually does</h2>
        <p>Most generic AI answers start as generic prompts. The model is not given a role with a point of view, a finished deliverable, the real context only you know, or a format to follow, so it fills those gaps with average guesses. This tool takes your rough prompt and rebuilds it into a structured version built on role, task, context and format. You get that structured prompt first, ready to paste into ChatGPT, Gemini or Claude.</p>
        <p>Below the structured prompt you get red flags. Each one names a specific weak spot, such as vague words like good or viral, a missing audience, no length limit, or a script with no call to action, and pairs it with a fix. The checks are rule based and run entirely in your browser. Nothing is uploaded, there is no account, and the tool does not claim to be an AI model itself.</p>

        <h2>Weak prompt versus strong prompt, one example</h2>
        <p>Weak version, the kind of line that produces a template answer:</p>
        <div className="sample article-sample">Write a good follow up email for a client who is not replying. Make it professional.</div>
        <p>What is missing is the reader, the history, the deadline, and any checkable meaning of professional. After the enhancer, the same job looks like this:</p>
        <div className="sample article-sample">Role: Act as a direct but friendly freelancer who wants a clear yes or no, not a chase. Task: Write a follow up email under 90 words. Reader: A cafe owner who asked for a logo package price five days ago and has not replied. Context: I can start Monday and need an answer by Friday to hold the slot. Format: Subject line first, then the email, ending with one question that is easy to answer. Rules: No exclamation marks. Do not invent results or past clients.</div>
        <p>The stronger version is not better because it is longer. It is better because every line removes a guess. The model no longer decides who the reader is, what happened before, or what professional means. Our guide on <Link href="/guides/how-to-write-better-ai-prompts">how to write better AI prompts</Link> walks through three worked rewrites like this one, and <Link href="/guides/common-prompt-mistakes">common prompt mistakes</Link> lists the red flags to check before you run any prompt.</p>

        <h2>How the structured prompt is built</h2>
        <ul>
          <li>Role: your role becomes a point of view with a standard, not a costume. A strict tutor behaves differently from a generic expert.</li>
          <li>Task: your use case is turned into one named deliverable with edges, such as a 45 second script or a 90 word email.</li>
          <li>Context: details already in your rough prompt, such as audience, topic and numbers, are pulled forward instead of being left buried.</li>
          <li>Format: length, order and structure are stated, including hook, body and call to action for scripts. See <Link href="/guides/hook-body-cta-in-plain-words">hook, body and CTA in plain words</Link>.</li>
          <li>Assumptions: where your input is thin, the output says what it assumed, so you can correct it instead of trusting a silent guess.</li>
        </ul>
        <p>If you want the template without the tool, the <Link href="/guides/structured-prompt-template">structured prompt template</Link> guide has the copy and paste version. If your answers still feel flat, <Link href="/guides/why-chatgpt-gives-generic-answers">why ChatGPT gives generic answers</Link> explains the causes in order.</p>

        <h2>When not to use this tool</h2>
        <ul>
          <li>Quick factual questions. Ask directly, structure adds nothing.</li>
          <li>Work where you cannot share the real context. A structured prompt cannot fix missing facts.</li>
          <li>Anything that needs your real results, prices or testimonials. Supply those facts yourself and tell the model to mark unknowns as brackets. Never let it invent proof for you.</li>
          <li>Confidential client material. Remove names and account details before pasting anywhere, here or into a model.</li>
        </ul>
        <p>Privacy is the reason the tool runs locally. The <Link href="/guides/browser-analysis-and-your-privacy">browser analysis and your privacy</Link> guide explains what stays on your device and what Analytics does and does not see.</p>

        <h2>What the official prompt guides say</h2>
        <p>The structure used here matches the public guidance from the model makers themselves. OpenAI, Google and Anthropic all recommend clear instructions, relevant context, examples where voice matters, and a stated output format.</p>
        <ul>
          <li><a href="https://platform.openai.com/docs/guides/prompt-engineering" target="_blank" rel="noopener noreferrer">OpenAI prompt engineering guide</a></li>
          <li><a href="https://ai.google.dev/gemini-api/docs/prompting-strategies" target="_blank" rel="noopener noreferrer">Google Gemini prompting strategies</a></li>
          <li><a href="https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview" target="_blank" rel="noopener noreferrer">Anthropic prompt engineering overview</a></li>
        </ul>

        <h2>Frequently asked questions</h2>
        <div className="faq">
          {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </article>
    </section>
  );
}
