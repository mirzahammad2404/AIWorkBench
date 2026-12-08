import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Privacy Policy", "How AI Workbenches handles your data. Prompt analysis runs in your browser, your input is not uploaded, and no account is needed to use the tool.", "/privacy");
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">AI Workbenches</p>
      <h1 className="page-title">Privacy Policy</h1>
      <p className="lead" style={{ marginTop: 18 }}>The prompt enhancer on this site runs in your browser. Text you enter is not uploaded to our servers, not stored and not shared. The feedback form only sends what you write in it, and only when you press send. If analytics or advertising is added later, this policy will be updated before it goes live, including cookie use by Google AdSense and how to control it. We do not sell personal data.</p>
    </section>
  );
}
