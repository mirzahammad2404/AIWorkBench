import Link from "next/link";
export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <p className="logo"><span className="logo-mark"><svg viewBox="0 0 64 64" aria-hidden><path d="M14 20 24 46 32 28 40 46 50 20" fill="none" stroke="#7ED6DE" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>ai workbenches</p>
          <p style={{ marginTop: 12, maxWidth: 320 }}>one flagship prompt enhancer for everyday work, free in your browser. nothing you type is uploaded.</p>
        </div>
        <div><p className="label">tools</p>
          <Link href="/tools/prompt-enhancer">prompt enhancer</Link>
          <Link href="/tools">tools</Link>
        </div>
        <div><p className="label">learn</p>
          <Link href="/prompts">prompts</Link>
          <Link href="/guides">guides</Link>
          <Link href="/about">about</Link>
          <Link href="/contact">contact</Link>
        </div>
        <div><p className="label">trust</p>
          <Link href="/privacy">privacy</Link>
          <Link href="/terms">terms</Link>
          <Link href="/disclaimer">disclaimer</Link>
          <Link href="/feedback">feedback and errors</Link>
        </div>
      </div>
      <div className="wrap foot-bar">
        <span>© 2026 aiworkbenches.tech. all rights reserved.</span>
        <span className="foot-built">built by <a href="https://www.linkedin.com/in/hammad-mustafa-69b264385/" target="_blank" rel="noopener noreferrer" aria-label="hammad on linkedin"><b>hammad</b></a>
          <a href="https://www.linkedin.com/in/hammad-mustafa-69b264385/" target="_blank" rel="noopener noreferrer" aria-label="linkedin" className="foot-social">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9.5 9H13v1.7c.6-1.1 1.9-2 3.8-2 3 0 4.7 1.9 4.7 5.4V21h-4v-6.2c0-1.7-.6-2.7-2-2.7-1.5 0-2.5 1-2.5 2.7V21h-3.5z" /></svg>
          </a>
          <a href="https://github.com/mirzahammad2404" target="_blank" rel="noopener noreferrer" aria-label="github" className="foot-social">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          </a>
        </span>
      </div>
      <div className="foot-wordmark" aria-hidden>aiworkbenches<span className="foot-dot">.</span></div>
    </footer>
  );
}
