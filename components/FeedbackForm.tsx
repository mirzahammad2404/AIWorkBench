"use client";
import { useState } from "react";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";

export default function FeedbackForm() {
  const [type, setType] = useState("Bug or error");
  const [page, setPage] = useState("");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const report = `Type: ${type}\nTool or page: ${page}\nMessage: ${message}\nEmail: ${email || "not given"}`;

  const submit = async () => {
    if (!message.trim()) { setStatus("Write a short message first."); return; }
    const supabase = getSupabase();
    if (supabase) {
      const { error } = await supabase.from("feedback").insert({ type, page, message, email: email || null });
      setStatus(error ? `Save failed: ${error.message}. Use copy or email below.` : "Thank you. Your report was saved.");
    } else {
      setStatus("Supabase is not connected yet, so this report was not saved. Copy it or open it in your email app below.");
    }
  };
  return (
    <div className="analyzer">
      <p className="notice">{supabaseConfigured ? "Reports save to our feedback table." : "Feedback storage is not connected yet. The form builds your report for copy or email, and says so plainly."}</p>
      <p className="step-label">Report type</p>
      <div className="pills">
        {["Bug or error", "Suggestion", "Tool request", "Wrong result"].map((t) =>
          <button key={t} className={`pill ${type === t ? "on" : ""}`} onClick={() => setType(t)}>{t}</button>)}
      </div>
      <p className="step-label">Tool or page</p>
      <input type="text" value={page} onChange={(e) => setPage(e.target.value)} placeholder="Example: Prompt Enhancer, or the page address" />
      <p className="step-label">What happened</p>
      <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What did you expect, what happened instead, and steps to repeat it." />
      <p className="step-label">Email, optional</p>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Only if you want a reply" />
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 20 }}>
        <button className="btn btn-primary" onClick={submit}>Send report</button>
        <button className="btn" onClick={async () => { await navigator.clipboard.writeText(report); setStatus("Report copied."); }}>Copy report</button>
        <a className="btn" href={`mailto:?subject=${encodeURIComponent(`AI Workbenches feedback: ${type}`)}&body=${encodeURIComponent(report)}`}>Open in email app</a>
      </div>
      {status && <div className="good">{status}</div>}
    </div>
  );
}
