"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/tools/prompt-enhancer", label: "enhancer" },
  { href: "/prompts", label: "prompts" },
  { href: "/guides", label: "guides" },
  { href: "/feedback", label: "feedback" },
];
const POPUP = [
  { href: "/", label: "home", icon: <path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1Z" /> },
  { href: "/tools/prompt-enhancer", label: "enhancer", icon: <path d="M12 3l1.7 4.6L18 9.2l-4.3 1.6L12 15.5l-1.7-4.7L6 9.2l4.3-1.6ZM18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8ZM5.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z" /> },
  { href: "/prompts", label: "prompts", icon: <path d="M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm3 5h8M8 12.5h8M8 16h5" /> },
  { href: "/guides", label: "guides", icon: <path d="M12 6c-1.8-1.6-4.2-2.2-7-2v14c2.8-.2 5.2.4 7 2 1.8-1.6 4.2-2.2 7-2V4c-2.8-.2-5.2.4-7 2Zm0 0v14" /> },
  { href: "/feedback", label: "feedback", icon: <path d="M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4Z" /> },
];
export default function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("aw-theme", next); } catch {}
  };
  const isActive = (href: string) => href === "/" ? path === "/" : path.startsWith(href);
  return (
    <>
    <header className={`nav-shell ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-row">
        <Link className="logo" href="/"><span className="logo-mark"><svg viewBox="0 0 64 64" aria-hidden><path d="M14 20 24 46 32 28 40 46 50 20" fill="none" stroke="#7ED6DE" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>ai workbenches</Link>
        <nav className="nav-links" aria-label="main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={isActive(l.href) ? "active" : ""} aria-current={isActive(l.href) ? "page" : undefined}>{l.label}</Link>
          ))}
        </nav>
        <div className="nav-right">
          <span className="signin">sign in</span>
          <button className="icon-btn theme-btn" onClick={toggleTheme}
            aria-label={theme === "dark" ? "switch to light theme" : "switch to dark theme"} title="theme">
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" /></svg>
            )}
          </button>
          <Link className="btn btn-primary" href="/tools/prompt-enhancer">try free</Link>
        </div>
      </div>
    </header>
      <nav className="popup-nav" aria-label="mobile">
        {POPUP.map((l) => (
          <Link key={l.href} href={l.href} className={isActive(l.href) ? "active" : ""} aria-current={isActive(l.href) ? "page" : undefined}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden>{l.icon}</svg>
            <span>{l.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
