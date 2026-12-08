export type Tool = {
  slug: string; name: string; tagline: string; category: string;
  status: "live" | "soon"; sample: string; instructions: string[];
  faqs: { q: string; a: string }[];
};
const faq = (name: string) => [
  { q: `Is ${name} free?`, a: "Yes. Every tool in the MVP is free, with no account and no paid tier." },
  { q: "Are my files or text uploaded?", a: "No. Tools run in your browser. Your input stays on your device." },
  { q: "Do I need to sign up?", a: "No account is needed to use any MVP tool." },
];
export const tools: Tool[] = [
  { slug: "prompt-enhancer", name: "Prompt Analyzer and Enhancer", tagline: "Pick your role, paste a rough prompt or script, get red flags, structure and a ready prompt.", category: "AI", status: "live", sample: "Score 42 to 91, hook, body, CTA rebuilt", instructions: ["Pick your role and platform.", "Write the result you expect.", "Paste your rough prompt or script and analyze."], faqs: faq("the prompt enhancer") },
  { slug: "image-compressor", name: "Image Compressor", tagline: "Shrink JPG, PNG and WebP images in your browser.", category: "Image", status: "live", sample: "2.4 MB to 380 KB", instructions: ["Choose an image.", "Move the quality slider.", "Download the smaller file."], faqs: faq("the image compressor") },
  { slug: "whatsapp-qr", name: "WhatsApp QR Generator", tagline: "Static WhatsApp QR codes that never expire.", category: "QR", status: "live", sample: "Chat link to print ready QR", instructions: ["Enter number with country code.", "Add an optional first message.", "Download PNG."], faqs: faq("the WhatsApp QR generator") },
  { slug: "wifi-qr", name: "WiFi QR Generator", tagline: "Guests scan and join, no password typing.", category: "QR", status: "live", sample: "Network name to scan card", instructions: ["Enter network name and password.", "Pick security type.", "Download and print."], faqs: faq("the WiFi QR generator") },
  { slug: "word-counter", name: "Word Counter", tagline: "Words, characters, sentences and reading time as you type.", category: "Text", status: "live", sample: "1,240 words, 6 min read", instructions: ["Paste or type text.", "Counts update instantly."], faqs: faq("the word counter") },
  { slug: "image-converter", name: "Image Converter", tagline: "Convert between JPG, PNG and WebP in your browser.", category: "Image", status: "live", sample: "PNG to WebP in one click", instructions: ["Choose an image.", "Pick output format.", "Download."], faqs: faq("the image converter") },
  { slug: "merge-pdf", name: "Merge PDF", tagline: "Combine PDF files privately in your browser.", category: "PDF", status: "soon", sample: "Coming soon, client side only", instructions: ["This tool is in build.", "It will merge files locally, with no upload."], faqs: faq("merge PDF") },
  { slug: "json-formatter", name: "JSON Formatter", tagline: "Format, validate and minify JSON instantly.", category: "Developer", status: "live", sample: "Valid JSON, 42 keys", instructions: ["Paste JSON.", "Format or minify.", "Copy the result."], faqs: faq("the JSON formatter") },
  { slug: "token-counter", name: "AI Token Counter", tagline: "Estimate tokens before you paste into ChatGPT, Gemini or Claude.", category: "AI", status: "live", sample: "About 1,180 tokens", instructions: ["Paste your prompt.", "See estimated tokens and characters."], faqs: faq("the token counter") },
  { slug: "case-converter", name: "Case Converter", tagline: "Upper, lower, title, sentence and slug case in one click.", category: "Text", status: "live", sample: "Title Case, slug-case, UPPER", instructions: ["Paste text.", "Pick a case style.", "Copy."], faqs: faq("the case converter") },
];
export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);
