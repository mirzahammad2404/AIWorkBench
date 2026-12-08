import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy", description: "How AI Workbenches handles your data. Tools run in your browser and input is not uploaded." };
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">AI Workbenches</p>
      <h2>Privacy Policy</h2>
      <p className="lead" style={{ marginTop: 18 }}>Tools on this site run in your browser. Text and files you enter into tools are not uploaded to our servers, not stored and not shared. The feedback form only sends what you write in it, and only when you press send. If analytics or advertising is added later, this policy will be updated before it goes live, including cookie use by Google AdSense and how to control it. We do not sell personal data.</p>
    </section>
  );
}
