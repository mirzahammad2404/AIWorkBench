import type { Metadata } from "next";
export const metadata: Metadata = { title: "Contact", description: "Reach AI Workbenches through the feedback page for bugs, tool requests and questions." };
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">AI Workbenches</p>
      <h2>Contact</h2>
      <p className="lead" style={{ marginTop: 18 }}>The fastest route is the feedback and error reporting page, where you can name the tool, describe the issue and leave an email if you want a reply. We read every report and use them to decide what to build next.</p>
    </section>
  );
}
