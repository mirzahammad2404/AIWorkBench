import { pageMeta } from "@/lib/seo";
import PromptAnalyzer from "@/components/PromptAnalyzer";
import JsonLd from "@/components/JsonLd";
export const metadata = pageMeta("/tools/prompt-enhancer", "Free Prompt Enhancer and Prompt Analyzer", "Free prompt enhancer. Enter your role, use case and rough prompt or script, get a structured prompt first, then red flags with fixes. Runs in your browser.");
export default function Page() {
  return (
    <section className="block wrap">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "AI Workbenches Prompt Enhancer", applicationCategory: "UtilitiesApplication", operatingSystem: "Web", url: "https://aiworkbenches.tech/tools/prompt-enhancer", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://aiworkbenches.tech" },
        { "@type": "ListItem", position: 2, name: "Tools", item: "https://aiworkbenches.tech/tools" },
        { "@type": "ListItem", position: 3, name: "Prompt Enhancer", item: "https://aiworkbenches.tech/tools/prompt-enhancer" },
      ] }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
        ["How does it work?", "Enter your role, your use case and your rough prompt. You get the structured prompt first, then red flags with fixes."],
        ["Is my script uploaded?", "No. Analysis runs in your browser with rule based checks. Nothing leaves your device."],
        ["Where can I use the structured prompt?", "Paste it into ChatGPT, Gemini or Claude."],
      ].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <p className="label">Flagship tool · free</p>
      <h2>Prompt analyzer and enhancer</h2>
      <p className="lead" style={{ marginBottom: 28 }}>For content writers, students, employees, marketers, developers, business owners, teachers and job seekers. We flag the mistakes first, then rebuild the structure.</p>
      <PromptAnalyzer />
      <div className="faq" style={{ marginTop: 44 }}>
        {[
          ["How does it work?", "Enter your role, your use case and your rough prompt. You get the structured prompt first, then red flags with fixes for hook, audience, format and call to action."],
          ["Is my script uploaded?", "No. Analysis runs in your browser with rule based checks. Nothing leaves your device."],
          ["Where can I use the structured prompt?", "Paste it into ChatGPT, Gemini or Claude. The structure works in all three."],
        ].map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
  );
}
