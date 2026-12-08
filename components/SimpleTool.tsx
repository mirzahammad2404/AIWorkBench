"use client";
import { useMemo, useState } from "react";
import QRCode from "qrcode";

function Download({ href, name }: { href: string; name: string }) {
  return href ? <p style={{ marginTop: 16 }}><a className="btn btn-primary" href={href} download={name}>Download result</a></p> : null;
}

export default function SimpleTool({ slug }: { slug: string }) {
  const [text, setText] = useState("");
  const [out, setOut] = useState("");
  const [img, setImg] = useState("");
  const [quality, setQuality] = useState(0.75);
  const [format, setFormat] = useState("image/webp");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [ssid, setSsid] = useState("");
  const [pass, setPass] = useState("");
  const [sec, setSec] = useState("WPA");
  const [err, setErr] = useState("");

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    return { words, chars: text.length, noSpaces: text.replace(/\s/g, "").length,
      sentences: text.split(/[.!?]+/).filter((s) => s.trim()).length,
      reading: Math.max(1, Math.round(words / 200)) };
  }, [text]);

  const makeQr = async (value: string) => {
    try { setImg(await QRCode.toDataURL(value, { width: 640, margin: 2, color: { dark: "#111111", light: "#F3EDE2" } })); setErr(""); }
    catch { setErr("Could not generate QR. Check the input and try again."); }
  };

  const processImage = (file: File, type: string, q: number) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth; canvas.height = image.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(image, 0, 0);
      setImg(canvas.toDataURL(type, q));
      setOut(`Original ${(file.size / 1024).toFixed(0)} KB, ${image.naturalWidth} x ${image.naturalHeight}px`);
      URL.revokeObjectURL(url);
    };
    image.src = url;
  };

  if (slug === "merge-pdf") return <div className="notice">Coming soon. This tool is in build and will merge PDF files locally in your browser, with no upload. Use the feedback page to vote for it first.</div>;

  return (
    <div className="analyzer">
      {(slug === "word-counter" || slug === "case-converter" || slug === "json-formatter" || slug === "token-counter") && <>
        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste your text here. It stays in your browser." />
        {slug === "word-counter" && <div className="grid3" style={{ marginTop: 18 }}>
          {[["Words", stats.words], ["Characters", stats.chars], ["No spaces", stats.noSpaces], ["Sentences", stats.sentences], ["Reading time", `${stats.reading} min`]].map(([k, v]) =>
            <div key={k} className="card"><span className="tag">{k}</span><h3>{v}</h3></div>)}
        </div>}
        {slug === "token-counter" && <div className="good">Estimated tokens: <b style={{ color: "var(--orange)", fontSize: 24 }}>{Math.ceil(text.length / 4)}</b> from {text.length} characters. Estimate only, each model tokenizes differently.</div>}
        {slug === "case-converter" && <div style={{ display: "flex", gap: 9, flexWrap: "wrap", marginTop: 16 }}>
          {[["UPPER", text.toUpperCase()], ["lower", text.toLowerCase()],
            ["Title Case", text.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())],
            ["Sentence case", text.toLowerCase().replace(/(^\w|[.!?]\s*\w)/g, (c) => c.toUpperCase())],
            ["slug-case", text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")],
          ].map(([label, value]) => <button key={label} className="pill" onClick={() => setOut(value)}>{label}</button>)}
        </div>}
        {slug === "json-formatter" && <div style={{ display: "flex", gap: 9, marginTop: 16 }}>
          <button className="btn btn-primary" onClick={() => { try { setOut(JSON.stringify(JSON.parse(text), null, 2)); setErr(""); } catch (e) { setErr(`Invalid JSON: ${(e as Error).message}`); } }}>Format and validate</button>
          <button className="btn" onClick={() => { try { setOut(JSON.stringify(JSON.parse(text))); setErr(""); } catch (e) { setErr(`Invalid JSON: ${(e as Error).message}`); } }}>Minify</button>
        </div>}
        {out && <div className="output" style={{ marginTop: 18 }}>{out}</div>}
      </>}

      {(slug === "image-compressor" || slug === "image-converter") && <>
        <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) processImage(f, slug === "image-compressor" ? "image/jpeg" : format, quality); }} />
        {slug === "image-compressor" && <p style={{ marginTop: 16, color: "var(--muted)" }}>Quality {Math.round(quality * 100)} percent
          <input type="range" min={0.1} max={1} step={0.05} value={quality} onChange={(e) => setQuality(Number(e.target.value))} style={{ width: "100%" }} />
          Choose the image again after moving the slider to apply.</p>}
        {slug === "image-converter" && <select value={format} onChange={(e) => setFormat(e.target.value)} style={{ marginTop: 16 }}>
          <option value="image/webp">WebP</option><option value="image/jpeg">JPG</option><option value="image/png">PNG</option></select>}
        {out && <div className="good">{out}</div>}
        {img && <><p style={{ marginTop: 16 }}><img src={img} alt="Processed result" style={{ maxWidth: "100%", borderRadius: 14 }} /></p>
          <Download href={img} name={slug === "image-compressor" ? "compressed.jpg" : `converted.${format.split("/")[1]}`} /></>}
      </>}

      {slug === "whatsapp-qr" && <>
        <div className="row">
          <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Number with country code, example 923001234567" />
          <input type="text" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Optional first message" />
        </div>
        <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => makeQr(`https://wa.me/${phone.replace(/\D/g, "")}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`)}>Generate QR</button>
      </>}
      {slug === "wifi-qr" && <>
        <div className="row">
          <input type="text" value={ssid} onChange={(e) => setSsid(e.target.value)} placeholder="WiFi network name" />
          <input type="text" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="WiFi password" />
        </div>
        <select value={sec} onChange={(e) => setSec(e.target.value)} style={{ marginTop: 14 }}>
          <option>WPA</option><option>WEP</option><option value="nopass">No password</option></select>
        <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => makeQr(`WIFI:T:${sec};S:${ssid};P:${pass};;`)}>Generate QR</button>
      </>}
      {(slug === "whatsapp-qr" || slug === "wifi-qr") && img && <>
        <p style={{ marginTop: 18 }}><img src={img} alt="Generated QR code" width={260} style={{ borderRadius: 14 }} /></p>
        <Download href={img} name="qr-code.png" /></>}
      {err && <div className="flag"><b>{err}</b></div>}
    </div>
  );
}
