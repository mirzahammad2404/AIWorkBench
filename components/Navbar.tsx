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
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const isActive = (href: string) => href === "/" ? path === "/" : path.startsWith(href);
  return (
    <>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="header-row">
          <Link className="logo" href="/" aria-label="ai workbenches home">
            ai workbenches<span className="logo-dot">.</span>
          </Link>
          <nav className="header-links" aria-label="main">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={isActive(l.href) ? "active" : ""}
                aria-current={isActive(l.href) ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header-right">
            <span className="signin">sign in</span>
            <Link className="btn btn-cream header-cta" href="/tools/prompt-enhancer">
              try free <span aria-hidden>↗</span>
            </Link>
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
