import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("/disclaimer", "Disclaimer", "AI Workbenches outputs are prompt guidance, not professional advice. Review every structured prompt and red flag fix before you publish or act on it.");
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">AI Workbenches</p>
      <h1 className="page-title">Disclaimer</h1>
      <p className="lead" style={{ marginTop: 18 }}>Prompt analysis is rule based guidance, not a guarantee of results on any platform. Generated prompts and analyzer outputs should be reviewed by you before use. We are not affiliated with ChatGPT, Gemini, Claude or Google. Trademarks belong to their owners.</p>
    </section>
  );
}
