import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("About AI Workbenches", "AI Workbenches is a free prompt enhancer and analyzer built by Hammad Mustafa, a MERN stack and AI automation engineer from Faisalabad, Pakistan.", "/about");
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">AI Workbenches</p>
      <h1 className="page-title">About</h1>
      <p className="lead" style={{ marginTop: 18 }}>The idea is simple. People type rough prompts and get weak answers, then blame the model. Our flagship analyzer marks the mistakes first, hook, audience, format and call to action, then rebuilds the structure for your role. Everything in the MVP is free, with no account, and analysis runs in your browser so your input stays on your device.</p>
    </section>
  );
}
