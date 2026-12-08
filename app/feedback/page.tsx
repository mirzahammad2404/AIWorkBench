import { pageMetadata } from "@/lib/seo";
import FeedbackForm from "@/components/FeedbackForm";
export const metadata = pageMetadata("Feedback and Error Reporting", "Report a bug, a wrong prompt analysis result or a feature request for the AI Workbenches prompt enhancer. Every report helps improve the tool.", "/feedback");
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">Feedback</p>
      <h1 className="page-title">Report an error, or request a feature.</h1>
      <p className="lead" style={{ marginBottom: 28 }}>Tell us what broke, what you expected, and steps to repeat it. Screenshots help, describe them in the message for now.</p>
      <FeedbackForm />
    </section>
  );
}
