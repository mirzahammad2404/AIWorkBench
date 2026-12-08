import Link from "next/link";
export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <p className="logo"><span className="logo-mark">W</span>ai workbenches</p>
          <p style={{ marginTop: 12, maxWidth: 320 }}>One flagship prompt enhancer for everyday work, free in your browser. Nothing you type is uploaded.</p>
        </div>
        <div><p className="label">Tools</p>
          <Link href="/tools/prompt-enhancer">Prompt Enhancer</Link>
          <Link href="/tools">Tools</Link>
        </div>
        <div><p className="label">Learn</p>
          <Link href="/prompts">Prompts</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div><p className="label">Trust</p>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/feedback">Feedback and errors</Link>
        </div>
      </div>
    </footer>
  );
}
