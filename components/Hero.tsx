"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
const WORDS = ["ready prompts", "clear scripts", "strong hooks", "better answers"];
const PLATFORMS = ["GPT", "Gem", "Cla"];
export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="hero">
      <span className="badge fade-up"><b>10 tools</b> free, and counting</span>
      <h1 className="fade-up d1">rough idea in,<br />
        <span className="accent rot">{WORDS[i]}</span> out
        <span className="chip" aria-hidden>{PLATFORMS[i % PLATFORMS.length]}</span>
      </h1>
      <p className="sub fade-up d2">Mostly free, no account, and it all stays in your browser. Pick your role, paste a rough prompt, and get the red flags plus a structured prompt back.</p>
      <div className="hero-cta fade-up d3">
        <Link className="btn btn-primary btn-lg" href="/tools/prompt-enhancer">Try prompt enhancer</Link>
        <Link className="btn btn-lg" href="/tools">Browse tools</Link>
      </div>
    </section>
  );
}
