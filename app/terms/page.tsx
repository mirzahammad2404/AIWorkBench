import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("/terms", "Terms of Service", "Terms for using the free AI Workbenches prompt enhancer and guides, including your responsibility to check outputs before publishing or acting on them.");
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">AI Workbenches</p>
      <h1 className="page-title">Terms of Service</h1>
      <p className="lead" style={{ marginTop: 18 }}>AI Workbenches provides a free browser prompt enhancer and prompt guidance as is, without warranty. You are responsible for checking outputs before publishing or acting on them, especially for legal, medical, financial or exam use. Do not use the site to create spam, deceptive content or anything unlawful. Enhancer availability and features may change as the MVP grows.</p>
    </section>
  );
}
