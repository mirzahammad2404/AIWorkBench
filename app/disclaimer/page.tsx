import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("/disclaimer", "Disclaimer", "AI Workbenches outputs are guidance, not professional advice. Review before publishing.");
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">AI Workbenches</p>
      <h2>Disclaimer</h2>
      <p className="lead" style={{ marginTop: 18 }}>Prompt analysis is rule based guidance, not a guarantee of results on any platform. Generated prompts and analyzer outputs should be reviewed by you before use. We are not affiliated with ChatGPT, Gemini, Claude or Google. Trademarks belong to their owners.</p>
    </section>
  );
}
