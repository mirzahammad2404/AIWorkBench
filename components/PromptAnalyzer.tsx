"use client";
import { useState } from "react";
import { analyze, PRESETS, ROLES, type Analysis } from "@/lib/analyzer";

export default function PromptAnalyzer() {
  const [role, setRole] = useState<string>("Content Writer");
  const [useCase, setUseCase] = useState("");
  const [text, setText] = useState("");
  const [result, setResult] = useState<Analysis | null>(null);
  const [copied, setCopied] = useState("");

  const run = () => { setResult(analyze({ role, useCase, text })); setCopied(""); };
  const preset = () => {
    const p = PRESETS[0];
    setRole(p.role); setUseCase(p.useCase); setText(p.text);
    setResult(analyze({ role: p.role, useCase: p.useCase, text: p.text })); setCopied("");
  };
  const copy = async () => {
    if (!result) return;
    try { await navigator.clipboard.writeText(result.enhanced); setCopied("copied. paste it into your ai tool."); }
    catch { setCopied("copy blocked by browser. select the text and copy manually."); }
  };

  return (
    <div className="analyzer">
      <p className="notice">rule based analysis in your browser. nothing is uploaded, stored or sent to a paid api.</p>

      <p className="step-label">1. your role</p>
      <input type="text" list="role-suggestions" value={role} onChange={(e) => setRole(e.target.value)}
        placeholder="for example: content writer" aria-label="your role" />
      <datalist id="role-suggestions">
        {ROLES.map((r) => <option key={r} value={r} />)}
      </datalist>

      <p className="step-label">2. your use case</p>
      <input type="text" value={useCase} onChange={(e) => setUseCase(e.target.value)}
        placeholder="what result do you want? example: 45 second reel script with hook, body and cta" aria-label="your use case" />

      <p className="step-label">3. paste your prompt</p>
      <textarea value={text} onChange={(e) => setText(e.target.value)}
        placeholder="paste your rough prompt or script here. you get the structured version first, then the red flags." aria-label="paste your prompt" />

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
        <button className="btn btn-primary btn-lg" onClick={run}>get structured prompt</button>
        <button className="btn" onClick={preset}>try an example</button>
      </div>

      {result && (
        <div style={{ marginTop: 34 }} className="fade-up">
          <p className="step-label">your structured prompt</p>
          <div className="output output-hero caret">{result.enhanced}</div>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 16, flexWrap: "wrap" }}>
            <button className="btn btn-primary" onClick={copy}>copy structured prompt</button>
            {copied && <span style={{ color: "var(--muted)" }}>{copied}</span>}
          </div>

          <p className="step-label" style={{ marginTop: 34 }}>red flags and fixes</p>
          {result.flags.length === 0 && <div className="good">no major red flags. this brief is already specific.</div>}
          {result.flags.map((f, i) => (
            <div key={i} className={`flag ${f.severity}`}>
              <span className="sev">{f.severity}</span>
              <b>{f.title}</b><span>fix: {f.fix}</span>
            </div>
          ))}

          {result.strengths.length > 0 && <>
            <p className="step-label">what is already working</p>
            {result.strengths.map((s) => <div key={s} className="good">{s}</div>)}
          </>}

          <p className="step-label">rebuilt structure for {role.toLowerCase()}</p>
          <div className="grid2">
            {result.sections.map((s) => (
              <div key={s.title} className="card"><span className="tag">{s.title}</span>
                <p style={{ marginTop: 12, whiteSpace: "pre-wrap" }}>{s.body}</p></div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
