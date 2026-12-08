import type { Metadata } from "next";
import FeedbackForm from "@/components/FeedbackForm";
export const metadata: Metadata = { title: "Feedback and Error Reporting", description: "Report a bug, wrong result or feature request for AI Workbenches." };
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">Feedback</p>
      <h2>Report an error, or request a feature.</h2>
      <p className="lead" style={{ marginBottom: 28 }}>Tell us what broke, what you expected, and steps to repeat it. Screenshots help, describe them in the message for now.</p>
      <FeedbackForm />
    </section>
  );
}
