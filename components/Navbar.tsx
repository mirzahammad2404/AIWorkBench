"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/tools/prompt-enhancer", label: "Enhancer" },
  { href: "/prompts", label: "Prompts" },
  { href: "/guides", label: "Guides" },
  { href: "/feedback", label: "Feedback" },
];
const BOTTOM = [
  { href: "/", label: "Home", icon: <path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1Z" /> },
  { href: "/tools/prompt-enhancer", label: "Enhancer", icon: <path d="M12 3l1.7 4.6L18 9.2l-4.3 1.6L12 15.5l-1.7-4.7L6 9.2l4.3-1.6ZM18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8ZM5.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z" /> },
  { href: "/prompts", label: "Prompts", icon: <path d="M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm3 5h8M8 12.5h8M8 16h5" /> },
  { href: "/guides", label: "Guides", icon: <path d="M12 6c-1.8-1.6-4.2-2.2-7-2v14c2.8-.2 5.2.4 7 2 1.8-1.6 4.2-2.2 7-2V4c-2.8-.2-5.2.4-7 2Zm0 0v14" /> },
  { href: "/feedback", label: "Feedback", icon: <path d="M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4Z" /> },
];
export default function Navbar() {
  const path = usePathname();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24);
      const el = document.getElementById("progress");
      if (el) {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        el.style.width = `${max > 0 ? (h.scrollTop / max) * 100 : 0}%`;
      }
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const isActive = (href: string) => href === "/" ? path === "/" : path.startsWith(href);
  return (
    <>
      <header className={`nav-shell ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-row">
          <Link className="logo" href="/"><span className="logo-mark">W</span>ai workbenches</Link>
          <nav className="nav-pill" aria-label="Main">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={isActive(l.href) ? "active" : ""}>{l.label}</Link>
            ))}
          </nav>
          <div className="nav-right">
            <span className="signin" style={{ color: "var(--muted)" }}>Sign in soon</span>
            <button className="icon-btn search-btn" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}>⌕</button>
            <Link className="btn btn-primary" href="/tools/prompt-enhancer">Try free</Link>
          </div>
        </div>
        <div className={`search-row ${searchOpen ? "open" : ""}`}>
          <input type="text" placeholder="Search, for example prompt enhancer"
            value={q} onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") router.push(`/tools?q=${encodeURIComponent(q)}`); }} />
        </div>
      </header>
      <nav className="bottom-nav" aria-label="Mobile">
        {BOTTOM.map((l) => (
          <Link key={l.href} href={l.href} className={isActive(l.href) ? "active" : ""} aria-current={isActive(l.href) ? "page" : undefined}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden>{l.icon}</svg>
            <span>{l.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
