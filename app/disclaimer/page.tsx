import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Disclaimer", "AI Workbenches prompt scores and suggestions are guidance to improve your prompts, not professional advice. Always review output before you publish.", "/disclaimer");
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">ai workbenches</p>
      <h1 className="page-title">disclaimer</h1>
      <p className="lead" style={{ marginTop: 18 }}>Prompt analysis is rule based guidance, not a guarantee of results on any platform. Generated prompts and analyzer outputs should be reviewed by you before use. We are not affiliated with ChatGPT, Gemini, Claude or Google. Trademarks belong to their owners.</p>
    </section>
  );
}
