"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
const WORDS = ["Ready prompts", "Clear scripts", "Strong hooks", "Better answers"];
const PLATFORM_NAMES = ["ChatGPT", "Gemini", "Claude", "Instagram", "LinkedIn", "Gmail"];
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
  if (index === 3) return (
    <svg viewBox="0 0 24 24" role="img" aria-label="Instagram logo">
      <defs><linearGradient id="ig-g" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#FEDA75" /><stop offset=".45" stopColor="#FA7E1E" /><stop offset=".7" stopColor="#D62976" /><stop offset="1" stopColor="#962FBF" />
      </linearGradient></defs>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="url(#ig-g)" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4.4" fill="none" stroke="url(#ig-g)" strokeWidth="2.2" />
      <circle cx="17.4" cy="6.6" r="1.5" fill="#D62976" />
    </svg>);
  if (index === 4) return (
    <svg viewBox="0 0 24 24" role="img" aria-label="LinkedIn logo">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
      <circle cx="7.2" cy="7.4" r="1.7" fill="#fff" />
      <path fill="#fff" d="M5.6 10h3.2v8.4H5.6zM11 10h3v1.2c.6-1 1.7-1.6 3-1.6 2.2 0 3.4 1.4 3.4 4v4.8h-3.2v-4.2c0-1.2-.5-1.9-1.5-1.9-1.1 0-1.7.8-1.7 1.9v4.2H11z" />
    </svg>);
  if (index === 5) return (
    <svg viewBox="0 0 24 24" role="img" aria-label="Gmail logo">
      <path fill="#4285F4" d="M3 20.5v-11L1.8 8.6A2 2 0 0 1 3.6 5.5h.9L12 11l7.5-5.5h.9a2 2 0 0 1 1.8 3.1L21 9.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20.5Z" opacity=".18" />
      <path fill="#EA4335" d="M12 11.6 3.6 5.5A2 2 0 0 0 1.8 8.6L3 9.5 12 16l9-6.5 1.2-.9a2 2 0 0 0-1.8-3.1Z" />
      <path fill="#FBBC04" d="M21 9.5v11a1.5 1.5 0 0 1-1.5 1.5H17V13Z" />
      <path fill="#34A853" d="M3 9.5v11A1.5 1.5 0 0 0 4.5 22H7v-9Z" />
      <path fill="#4285F4" d="M7 13l5 3.6L17 13v9H7Z" />
    </svg>);
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="ChatGPT logo" fill="none" stroke="#111" strokeWidth="1.7">
      <ellipse cx="12" cy="12" rx="4.1" ry="9" />
      <ellipse cx="12" cy="12" rx="4.1" ry="9" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="4.1" ry="9" transform="rotate(120 12 12)" />
    </svg>);
}
export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => v + 1), 2600);
    return () => clearInterval(t);
  }, []);
  const word = WORDS[i % WORDS.length];
  const platform = i % PLATFORM_NAMES.length;
  return (
    <section className="hero">
      <span className="badge badge-outline fade-up">free <span aria-hidden="true">·</span> private <span aria-hidden="true">·</span> in your browser</span>
      <h1 className="fade-up d1">Rough idea in,<br />
        <span className="accent rot" key={word}>{word}</span> out
        <span className="chip" title={PLATFORM_NAMES[platform]}>
          <span className="chip-inner" key={platform}><PlatformLogo index={platform} /></span>
        </span>
      </h1>
      <p className="sub fade-up d2">Free, no account, and it all stays in your browser. Pick your role, paste a rough prompt, and get a ready-to-use structured prompt plus the red flags holding it back.</p>
      <div className="hero-cta fade-up d3">
        <Link className="btn btn-primary btn-lg" href="/tools/prompt-enhancer">Try prompt enhancer</Link>
        <Link className="btn btn-lg" href="/prompts">Browse prompts</Link>
      </div>
    </section>
  );
}
