import type { Metadata } from "next";
export const metadata: Metadata = { title: "Disclaimer", description: "AI Workbenches outputs are guidance, not professional advice." };
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">AI Workbenches</p>
      <h2>Disclaimer</h2>
      <p className="lead" style={{ marginTop: 18 }}>Prompt analysis is rule based guidance, not a guarantee of results on any platform. Generated prompts and tool outputs should be reviewed by you before use. We are not affiliated with ChatGPT, Gemini, Claude, WhatsApp or Google. Trademarks belong to their owners.</p>
    </section>
  );
}
