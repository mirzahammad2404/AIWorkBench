import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("/contact", "Contact AI Workbenches", "Contact AI Workbenches about the free prompt enhancer, a bug, a wrong result or a feature idea through the feedback page. Leave an email for a reply.");
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">AI Workbenches</p>
      <h1 className="page-title">Contact</h1>
      <p className="lead" style={{ marginTop: 18 }}>The fastest route is the feedback and error reporting page, where you can describe the issue and leave an email if you want a reply. We read every report and use them to decide what to build next.</p>
    </section>
  );
}
