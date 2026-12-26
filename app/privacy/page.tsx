import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("/privacy", "Privacy Policy", "How AI Workbenches handles your data. Analysis runs in your browser, your prompt text is not uploaded, and Google Analytics measures page visits.");
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">AI Workbenches</p>
      <h1 className="page-title">Privacy Policy</h1>
      <p className="lead" style={{ marginTop: 18 }}>The prompt enhancer on this site runs in your browser. Text you enter into the enhancer is not uploaded to our servers, not stored by us, and not sent to Google Analytics. The feedback form only sends what you write in it, and only when you press send.</p>
      <p className="lead" style={{ marginTop: 18 }}>We use Google Analytics to understand how the site is used. Google Analytics uses cookies and similar technology to measure page views, visits, device and browser type, approximate location, and how visitors arrive at the site. This helps us see which guides and tools people use. It does not receive the prompt text you type into the enhancer. You can block or delete cookies in your browser settings, and you can use the Google Analytics opt out browser add on if you do not want your visits measured.</p>
      <p className="lead" style={{ marginTop: 18 }}>If advertising is added later, including Google AdSense, this policy will be updated before it goes live, including how advertising cookies work and how to control them. We do not sell personal data.</p>
    </section>
  );
}
