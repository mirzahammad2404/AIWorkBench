import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
export const metadata = pageMeta("/about", "About AI Workbenches", "AI Workbenches is a free prompt enhancer built by Hammad Mustafa, a MERN stack and AI automation engineer from Faisalabad, Pakistan.");
export default function Page() {
  return (
    <section className="block wrap">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: "Hammad Mustafa", jobTitle: "MERN stack and AI automation engineer", url: "https://aiworkbenches.tech/about", sameAs: ["https://www.linkedin.com/in/hammad-mustafa-69b264385/", "https://github.com/mirzahammad2404"], address: { "@type": "PostalAddress", addressLocality: "Faisalabad", addressCountry: "PK" } }} />
      <p className="label">AI Workbenches</p>
      <h1 className="page-title">About</h1>
      <p className="lead" style={{ marginTop: 18 }}>The idea is simple. People type rough prompts and get weak answers, then blame the model. Our flagship analyzer marks the mistakes first, hook, audience, format and call to action, then rebuilds the structure for your role. Everything in the MVP is free, with no account, and analysis runs in your browser so your input stays on your device.</p>
    </section>
  );
}
