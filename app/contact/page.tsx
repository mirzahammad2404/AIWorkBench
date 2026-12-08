import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Contact AI Workbenches", "Contact AI Workbenches about the free prompt enhancer, report an error, request a feature or ask a question through the feedback page.", "/contact");
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">ai workbenches</p>
      <h1 className="page-title">contact</h1>
      <p className="lead" style={{ marginTop: 18 }}>The fastest route is the feedback and error reporting page, where you can describe the issue and leave an email if you want a reply. We read every report and use them to decide what to build next.</p>
    </section>
  );
}
