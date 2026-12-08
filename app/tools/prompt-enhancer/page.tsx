import type { Metadata } from "next";
import PromptAnalyzer from "@/components/PromptAnalyzer";
export const metadata: Metadata = {
  title: "Prompt Analyzer and Enhancer",
  description: "Pick your role, paste a rough prompt or script, get red flags, hook, body and CTA structure, and a copy ready prompt. Free, in your browser.",
};
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">Flagship tool · free</p>
      <h2>Prompt analyzer and enhancer</h2>
      <p className="lead" style={{ marginBottom: 28 }}>For content writers, students, employees, marketers, developers, business owners, teachers and job seekers. We flag the mistakes first, then rebuild the structure.</p>
      <PromptAnalyzer />
      <div className="faq" style={{ marginTop: 44 }}>
        {[
          ["How does the score work?", "Rules check hook strength, audience, format, constraints, numbers, examples, body flow and call to action for your role. Each red flag shows the fix."],
          ["Is my script uploaded?", "No. Analysis runs in your browser with rule based checks. Nothing leaves your device."],
          ["Which platforms are supported?", "ChatGPT, Gemini, Claude, image and video, each with its own structure notes."],
        ].map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
  );
}
