"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/tools", label: "Tools" },
  { href: "/prompts", label: "Prompts" },
  { href: "/guides", label: "Guides" },
  { href: "/feedback", label: "Feedback" },
];
export default function Navbar() {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24);
      const el = document.getElementById("progress");
      if (el) {
        const h = document.documentElement;
        el.style.width = `${(h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100}%`;
      }
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav-shell ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-row">
        <Link className="logo" href="/"><span className="logo-mark">W</span>ai workbenches</Link>
        <nav className="nav-pill" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={path.startsWith(l.href) ? "active" : ""}>{l.label}</Link>
          ))}
        </nav>
        <div className="nav-right">
          <span className="signin" style={{ color: "var(--muted)" }}>Sign in soon</span>
          <button className="icon-btn" aria-label="Search tools" onClick={() => setSearchOpen(!searchOpen)}>⌕</button>
          <Link className="btn btn-primary" href="/tools/prompt-enhancer">Try free</Link>
        </div>
        <button className="icon-btn burger" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
      </div>
      <div className={`search-row ${searchOpen ? "open" : ""}`}>
        <input type="text" placeholder="Search tools, for example QR, word counter, JSON"
          value={q} onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") router.push(`/tools?q=${encodeURIComponent(q)}`); }} />
      </div>
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {LINKS.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>)}
        <Link href="/tools/prompt-enhancer" onClick={() => setOpen(false)}>Try free</Link>
      </div>
    </header>
  );
}
