export type Tool = {
  slug: string; name: string; tagline: string; category: string;
  status: "live" | "soon"; sample: string; instructions: string[];
  faqs: { q: string; a: string }[];
};
export const tools: Tool[] = [
  { slug: "prompt-enhancer", name: "Prompt Analyzer and Enhancer", tagline: "Pick your role, paste a rough prompt or script, get red flags, structure and a ready prompt.", category: "AI", status: "live", sample: "Hook, body, CTA rebuilt, structured prompt first", instructions: ["Enter your role.", "Write your use case.", "Paste your rough prompt and get the structured version."], faqs: [
    { q: "Is the prompt enhancer free?", a: "Yes. It is free, with no account and no paid tier." },
    { q: "Is my text uploaded?", a: "No. Analysis runs in your browser. Your input stays on your device." },
    { q: "Do I need to sign up?", a: "No account is needed." },
  ] },
];
export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);
