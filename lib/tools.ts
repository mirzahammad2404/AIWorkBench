export type Tool = {
  slug: string; name: string; tagline: string; category: string;
  status: "live" | "soon"; sample: string; instructions: string[];
  faqs: { q: string; a: string }[];
};
export const tools: Tool[] = [
  { slug: "prompt-enhancer", name: "Prompt Analyzer and Enhancer", tagline: "Pick your role, paste a rough prompt or script, get red flags, structure and a ready prompt.", category: "AI", status: "live", sample: "Score 42 to 91, hook, body, CTA rebuilt", instructions: ["Pick your role and platform.", "Write the result you expect.", "Paste your rough prompt or script and analyze."], faqs: [
    { q: "Is the prompt enhancer free?", a: "Yes. It is free, with no account and no paid tier." },
    { q: "Is my text uploaded?", a: "No. Analysis runs in your browser. Your input stays on your device." },
    { q: "Do I need to sign up?", a: "No account is needed." },
  ] },
];
export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);
