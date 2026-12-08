"use client";
import { useState } from "react";
import { analyze, PLATFORMS, PRESETS, ROLES, type Analysis, type Platform, type Role } from "@/lib/analyzer";

export default function PromptAnalyzer() {
  const [role, setRole] = useState<Role>("Content Writer");
  const [platform, setPlatform] = useState<Platform>("ChatGPT");
  const [expected, setExpected] = useState("");
  const [tone, setTone] = useState("Clear and friendly");
  const [length, setLength] = useState("Medium");
  const [text, setText] = useState("");
  const [result, setResult] = useState<Analysis | null>(null);
  const [copied, setCopied] = useState("");

  const run = (r = role, p = platform, e = expected, t = text) => {
    setResult(analyze({ role: r, platform: p, expected: e, tone, length, text: t }));
    setCopied("");
  };
  const preset = (i: number) => {
    const p = PRESETS[i];
    setRole(p.role); setPlatform(p.platform); setExpected(p.expected); setText(p.text);
    setResult(analyze({ role: p.role, platform: p.platform, expected: p.expected, tone, length, text: p.text }));
  };
  const copy = async () => {
    if (!result) return;
    try { await navigator.clipboard.writeText(result.enhanced); setCopied("Copied. Paste it into your AI tool."); }
    catch { setCopied("Copy blocked by browser. Select the text and copy manually."); }
  };

  return (
    <div className="analyzer">
      <p className="notice">Rule based analysis in your browser. Nothing is uploaded, stored or sent to a paid API.</p>

      <p className="step-label">Step 1, who are you</p>
      <div className="pills">
        {ROLES.map((r) => <button key={r} className={`pill ${role === r ? "on" : ""}`} onClick={() => setRole(r)}>{r}</button>)}
      </div>

      <p className="step-label">Step 2, where will you use it</p>
      <div className="pills">
        {PLATFORMS.map((p) => <button key={p} className={`pill ${platform === p ? "on" : ""}`} onClick={() => setPlatform(p)}>{p}</button>)}
      </div>

      <p className="step-label">Step 3, expected output</p>
      <input type="text" value={expected} onChange={(e) => setExpected(e.target.value)}
        placeholder="Example: 45 second reel script with hook, body and CTA for beginner creators" />
      <div className="row" style={{ marginTop: 14 }}>
        <select value={tone} onChange={(e) => setTone(e.target.value)} aria-label="Tone">
          {["Clear and friendly", "Professional", "Bold and direct", "Warm and personal", "Funny and light", "Formal"].map((t) => <option key={t}>{t}</option>)}
        </select>
        <select value={length} onChange={(e) => setLength(e.target.value)} aria-label="Length">
          {["Short", "Medium", "Detailed", "Very detailed"].map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      <p className="step-label">Step 4, paste rough prompt or script</p>
      <textarea value={text} onChange={(e) => setText(e.target.value)}
        placeholder="Paste your rough prompt, script, cover note, lesson idea or task here. The analyzer flags mistakes and rebuilds the structure." />
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
        <button className="btn btn-primary btn-lg" onClick={() => run()}>Analyze and enhance</button>
        {PRESETS.map((p, i) => <button key={p.label} className="btn" onClick={() => preset(i)}>Example: {p.label}</button>)}
      </div>

      {result && (
        <div style={{ marginTop: 34 }}>
          <div className="score-wrap">
            <div className="score">{result.score}<span style={{ fontSize: 26, color: "var(--muted)" }}>/100</span></div>
            <div>
              <h3 style={{ fontFamily: "var(--serif)", fontWeight: 400, fontSize: 28 }}>Prompt health score</h3>
              <p style={{ color: "var(--muted)" }}>Hook detected: {result.hookType}. {result.flags.length} red flags to fix.</p>
            </div>
          </div>

          <p className="step-label">Red flags and fixes</p>
          {result.flags.length === 0 && <div className="good">No major red flags. This brief is already specific.</div>}
          {result.flags.map((f, i) => (
            <div key={i} className={`flag ${f.severity}`}>
              <span className="sev">{f.severity}</span>
              <b>{f.title}</b><span>Fix: {f.fix}</span>
            </div>
          ))}

          {result.strengths.length > 0 && <>
            <p className="step-label">What is already working</p>
            {result.strengths.map((s) => <div key={s} className="good">{s}</div>)}
          </>}

          <p className="step-label">Rebuilt structure for {role}</p>
          <div className="grid2">
            {result.sections.map((s) => (
              <div key={s.title} className="card"><span className="tag">{s.title}</span>
                <p style={{ marginTop: 12, whiteSpace: "pre-wrap" }}>{s.body}</p></div>
            ))}
          </div>

          <p className="step-label">Structured prompt, ready to copy</p>
          <div className="output caret">{result.enhanced}</div>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 16, flexWrap: "wrap" }}>
            <button className="btn btn-primary" onClick={copy}>Copy structured prompt</button>
            {copied && <span style={{ color: "var(--muted)" }}>{copied}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
