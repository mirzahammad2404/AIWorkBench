"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
const WORDS = ["ready prompts", "clear scripts", "strong hooks", "better answers"];
function PlatformLogo({ index }: { index: number }) {
  if (index === 1) return (
    <svg viewBox="0 0 24 24" role="img" aria-label="Gemini logo">
      <defs><linearGradient id="gem-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4285F4" /><stop offset=".55" stopColor="#9B72CB" /><stop offset="1" stopColor="#D96570" />
      </linearGradient></defs>
      <path fill="url(#gem-g)" d="M12 1.8c.9 5.9 4.3 9.3 10.2 10.2-5.9.9-9.3 4.3-10.2 10.2C11.1 16.3 7.7 12.9 1.8 12 7.7 11.1 11.1 7.7 12 1.8Z" />
    </svg>);
  if (index === 2) return (
    <svg viewBox="0 0 24 24" role="img" aria-label="Claude logo" fill="none" stroke="#D97757" strokeWidth="2.4" strokeLinecap="round">
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M7 4.6l10 14.8M17 4.6L7 19.4" />
    </svg>);
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="ChatGPT logo" fill="none" stroke="#111" strokeWidth="1.7">
      <ellipse cx="12" cy="12" rx="4.1" ry="9" />
      <ellipse cx="12" cy="12" rx="4.1" ry="9" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="4.1" ry="9" transform="rotate(120 12 12)" />
    </svg>);
}
const PLATFORM_NAMES = ["ChatGPT", "Gemini", "Claude"];
export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);
  const platform = i % PLATFORM_NAMES.length;
  return (
    <section className="hero">
      <span className="badge fade-up"><b>Flagship</b> prompt enhancer, free</span>
      <h1 className="fade-up d1">Rough idea in,<br />
        <span className="accent rot" key={WORDS[i]}>{WORDS[i]}</span> out
        <span className="chip" title={PLATFORM_NAMES[platform]}>
          <span className="chip-inner" key={platform}><PlatformLogo index={platform} /></span>
        </span>
      </h1>
      <p className="sub fade-up d2">Free, no account, and it all stays in your browser. Pick your role, paste a rough prompt, and get the red flags plus a structured prompt back.</p>
      <div className="hero-cta fade-up d3">
        <Link className="btn btn-primary btn-lg" href="/tools/prompt-enhancer">Try prompt enhancer</Link>
        <Link className="btn btn-lg" href="/prompts">Browse prompts</Link>
      </div>
    </section>
  );
}
