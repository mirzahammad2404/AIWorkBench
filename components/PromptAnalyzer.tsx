"use client";
import { useRef, useState } from "react";
import { analyze, PRESETS, type Analysis } from "@/lib/analyzer";

export default function PromptAnalyzer() {
  const [role, setRole] = useState<string>("Content Writer");
  const [useCase, setUseCase] = useState("");
  const [text, setText] = useState("");
  const [result, setResult] = useState<Analysis | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [error, setError] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const guidance =
    words === 0 ? "Even one rough line works. The tool fills gaps with assumptions it states openly."
    : words < 15 ? "Short brief. It will still work, add who it is for to make it sharper."
    : words <= 120 ? "Good length. Specific beats long."
    : "Long brief. That is fine, repetition is the only thing to trim.";

  const show = (r: Analysis) => {
    setResult(r); setCopied(false); setCopyError("");
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const run = () => {
    if (!text.trim()) {
      setError("Paste your rough prompt first. One rough line is enough, try an example below if you want to see it work.");
      textRef.current?.focus();
      return;
    }
    setError("");
    show(analyze({ role, useCase, text }));
  };

  const preset = (i: number) => {
    const p = PRESETS[i];
    setRole(p.role); setUseCase(p.useCase); setText(p.text); setError("");
    show(analyze({ role: p.role, useCase: p.useCase, text: p.text }));
  };

  const clear = () => { setUseCase(""); setText(""); setResult(null); setError(""); setCopied(false); textRef.current?.focus(); };

  const copy = async () => {
    if (!result?.enhanced) return;
    try {
      await navigator.clipboard.writeText(result.enhanced);
      setCopied(true); setCopyError("");
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopyError("Copy was blocked by the browser. Select the text above and copy it manually.");
    }
  };

  return (
    <div className="analyzer">
      <p className="notice">
        <span className="notice-dot" aria-hidden />
        Private by design. Analysis runs in your browser, nothing is uploaded, stored or sent to a paid API.
      </p>

      <div className="example-row" aria-label="Try an example">
        <span className="example-label">Try one:</span>
        {PRESETS.map((p, i) => (
          <button key={p.label} type="button" className="example-chip" onClick={() => preset(i)}>{p.label}</button>
        ))}
      </div>

      <label className="step-label" htmlFor="aw-role">1 · Your role</label>
      <input id="aw-role" type="text" value={role} onChange={(e) => setRole(e.target.value)}
        placeholder="For example: content writer, student, marketer" autoComplete="off" />

      <label className="step-label" htmlFor="aw-usecase">2 · Your use case</label>
      <input id="aw-usecase" type="text" value={useCase} onChange={(e) => setUseCase(e.target.value)}
        placeholder="What result do you want? Example: 45 second reel script to get clients" autoComplete="off" />

      <label className="step-label" htmlFor="aw-prompt">3 · Paste your prompt</label>
      <textarea id="aw-prompt" ref={textRef} value={text} onChange={(e) => { setText(e.target.value); if (error) setError(""); }}
        placeholder="Paste your rough prompt or script here. You get a ready-to-paste structured prompt first, then the red flags."
        aria-invalid={!!error} aria-describedby="aw-guidance" />
      <div className="field-meta" id="aw-guidance">
        <span>{guidance}</span>
        <span className="field-count">{words} {words === 1 ? "word" : "words"}</span>
      </div>
      {error && <p className="field-error" role="alert">{error}</p>}

      <div className="analyzer-actions">
        <button type="button" className="btn btn-primary btn-lg" onClick={run}>Get structured prompt</button>
        {(text || result) && <button type="button" className="btn btn-quiet" onClick={clear}>Clear</button>}
      </div>

      {result && result.enhanced && (
        <div ref={resultRef} className="result-block">
          <p className="step-label">Your structured prompt</p>
          <p className="result-sub">Copy this into ChatGPT, Gemini or Claude. Assumptions are stated inside, change any line that does not fit.</p>
          <div className="output output-hero">{result.enhanced}</div>
          <div className="analyzer-actions">
            <button type="button" className={`btn btn-primary ${copied ? "btn-copied" : ""}`} onClick={copy} aria-live="polite">
              {copied ? "✓ Copied, paste it into your AI tool" : "Copy structured prompt"}
            </button>
            {copyError && <span className="field-error">{copyError}</span>}
          </div>

          <p className="step-label result-gap">Red flags and fixes</p>
          {result.flags.length === 0 && <div className="good">No major red flags. This brief is already specific.</div>}
          {result.flags.map((f, i) => (
            <div key={i} className={`flag ${f.severity}`}>
              <span className="sev">{f.severity}</span>
              <b>{f.title}</b><span>{f.fix}</span>
            </div>
          ))}

          {result.strengths.length > 0 && <>
            <p className="step-label result-gap">What is already working</p>
            {result.strengths.map((s) => <div key={s} className="good">✓ {s}</div>)}
          </>}

          <p className="step-label result-gap">Rebuilt structure for {role.trim().toLowerCase() || "you"}</p>
          <div className="grid2">
            {result.sections.map((s) => (
              <div key={s.title} className="card structure-card"><span className="tag">{s.title}</span>
                <p>{s.body}</p></div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
