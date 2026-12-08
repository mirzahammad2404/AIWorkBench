import type { Metadata } from "next";
export const metadata: Metadata = { title: "About", description: "AI Workbenches is a free tools site built by Hammad Mustafa, a MERN stack and AI automation engineer from Faisalabad, Pakistan." };
export default function Page() {
  return (
    <section className="block wrap">
      <p className="label">AI Workbenches</p>
      <h2>About</h2>
      <p className="lead" style={{ marginTop: 18 }}>The idea is simple. People type rough prompts and get weak answers, then blame the model. Our flagship analyzer marks the mistakes first, hook, audience, format and call to action, then rebuilds the structure for your role. Around it sit practical browser tools for images, QR codes, text and JSON. Everything in the MVP is free, with no account, and tools run in your browser so your input stays on your device.</p>
    </section>
  );
}
