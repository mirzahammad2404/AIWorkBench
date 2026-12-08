import Link from "next/link";
export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <p className="logo"><span className="logo-mark">a<span className="logo-dot">.</span></span>ai workbenches</p>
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
        <span className="foot-built">built by <a href="https://www.linkedin.com/in/hammad-mustafa-69b264385/" target="_blank" rel="noopener noreferrer" aria-label="hammad on linkedin" style={{ color: "var(--orange)", fontWeight: 800, textDecoration: "underline", textUnderlineOffset: 3 }}>hammad</a>
          <a href="#" aria-label="x" className="foot-social">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.2l7.3-8.3L2.8 2h6.4l4.4 5.9L18.9 2Zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20Z" /></svg>
          </a>
          <a href="https://www.linkedin.com/in/hammad-mustafa-69b264385/" target="_blank" rel="noopener noreferrer" aria-label="hammad on linkedin" className="foot-social">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9.5 9H13v1.7c.6-1.1 1.9-2 3.8-2 3 0 4.7 1.9 4.7 5.4V21h-4v-6.2c0-1.7-.6-2.7-2-2.7-1.5 0-2.5 1-2.5 2.7V21h-3.5z" /></svg>
          </a>
        </span>
      </div>
      <div className="foot-wordmark" aria-hidden>aiworkbenches<span className="foot-dot">.</span></div>
    </footer>
  );
}
