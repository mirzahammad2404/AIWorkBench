import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
export const metadata = pageMetadata("Prompt Writing Guides", "Short original guides on prompt structure, hooks, expected output and privacy, written to help you improve ChatGPT, Gemini and Claude prompts.", "/guides");
const GUIDES = [
  ["Why your prompt gets weak answers", "Most weak answers start before the model replies. Vague words, no audience and no format force the AI to guess. Name the role, the audience, the expected output and one example, and the same model suddenly sounds smarter."],
  ["Hook, body, CTA in plain words", "A hook earns the next three seconds. The body pays the hook promise one idea at a time. The CTA asks for one action only. If any part is missing, the piece leaks attention."],
  ["Browser analysis and your privacy", "An analyzer that runs in your browser never receives your script. That matters for client work, exam notes and unpublished ideas. Check for upload wording before you trust any free tool."],
  ["Expected output, the steering line", "Writing the exact result you want before the prompt is the strongest steering line you have. Format, length, audience and tone in one sentence beats ten adjectives."],
];
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">Guides</p>
      <h1 className="page-title">Learn the structure, then use the tool.</h1>
      <p className="lead">Short original guides that pair with the prompt enhancer.</p>
      <div className="grid2" style={{ marginTop: 30 }}>
        {GUIDES.map(([title, body]) => (
          <article key={title} className="card reveal"><span className="tag">guide</span>
            <h3>{title}</h3><p style={{ marginTop: 10 }}>{body}</p></article>
        ))}
      </div>
      <p style={{ marginTop: 28 }}><Link className="btn btn-primary" href="/tools/prompt-enhancer">Try the free prompt enhancer</Link></p>
    </section>
  );
}
