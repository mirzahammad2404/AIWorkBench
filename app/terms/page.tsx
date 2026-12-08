import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Terms of Service", "Terms for using the AI Workbenches prompt analyzer and enhancer, a free browser based tool for improving prompts for ChatGPT, Gemini and Claude.", "/terms");
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">ai workbenches</p>
      <h1 className="page-title">terms of service</h1>
      <p className="lead" style={{ marginTop: 18 }}>AI Workbenches provides a free browser prompt enhancer and prompt guidance as is, without warranty. You are responsible for checking outputs before publishing or acting on them, especially for legal, medical, financial or exam use. Do not use the site to create spam, deceptive content or anything unlawful. Enhancer availability and features may change as the MVP grows.</p>
    </section>
  );
}
