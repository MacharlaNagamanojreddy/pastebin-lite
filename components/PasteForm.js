"use client";
import { useState } from "react";
import CopyButton from "./CopyButton";
import { field, glass, primary, secondary } from "../lib/ui";

const EXPIRY = [["", "Never"], ["60", "1 min"], ["3600", "1 hour"], ["86400", "1 day"], ["604800", "1 week"], ["custom", "Custom"]];
const VIEW_PRESETS = [["", "Unlimited"], ["1", "1"], ["5", "5"], ["10", "10"]];
const chip = "rounded-full border px-4 py-2 text-sm font-medium shadow-sm transition";
const chipOn = "border-transparent bg-slate-900 text-white";
const chipOff = "border-white/80 bg-white/50 text-slate-600 hover:bg-white";

export default function PasteForm() {
  const [content, setContent] = useState("");
  const [expiry, setExpiry] = useState("");
  const [seconds, setSeconds] = useState("");
  const [views, setViews] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [sample, setSample] = useState("");

  // Each card below fills in the form to demonstrate a feature.
  const examples = [
    ["Expiring links", "Set a time limit and the paste disappears after it.", "Try a 1 minute link", () => { setExpiry("60"); fill("This paste disappears after 1 minute."); }],
    ["View limits", "Cap how many times the API will return it.", "Try a 1 view limit", () => { setViews("1"); fill("The API returns this paste only once."); }],
    ["Safe by default", "Scripts in a paste show as text and never run.", "Try a script", () => fill("<script>alert('hello')</script>")],
  ];

  function fill(text) {
    // Never overwrite text the user has typed.
    if (!content.trim() || content === sample) {
      setContent(text);
      setSample(text);
    }
    setUrl("");
    setError("");
    document.getElementById("paste-form").scrollIntoView({ behavior: "smooth" });
  }

  async function submit(event) {
    event.preventDefault();
    setUrl("");
    setError("");
    const body = { content };
    const ttl = expiry === "custom" ? seconds : expiry;
    if (ttl) body.ttl_seconds = Number(ttl);
    if (views) body.max_views = Number(views);
    setBusy(true);
    try {
      const res = await fetch("/api/pastes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.ok) setUrl(data.url);
      else setError(data.error);
    } catch {
      setError("Could not reach the server. Please try again.");
    }
    setBusy(false);
  }

  return (
    <div className="space-y-5">
      <form id="paste-form" onSubmit={submit} className={`${glass} space-y-5 p-5 sm:p-7`}>
        <label className="block text-sm font-semibold">
          Your text
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={11}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && !busy && content.trim()) e.currentTarget.form.requestSubmit();
            }}
            placeholder="Paste code, notes or anything else..."
            className={`${field} mt-2 resize-y font-mono text-sm font-normal`}
          />
        </label>

        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Expires</legend>
          <div className="flex flex-wrap gap-2">
            {EXPIRY.map(([value, label]) => (
              <label key={label} className="cursor-pointer">
                <input type="radio" name="expiry" value={value} checked={expiry === value} onChange={() => setExpiry(value)} className="peer sr-only" />
                <span className="block rounded-full border border-white/80 bg-white/50 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition peer-checked:border-transparent peer-checked:bg-slate-900 peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-indigo-300">{label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2 empty:hidden">
          {expiry === "custom" && (
            <label className="block text-sm font-semibold">
              Seconds until expiry
              <input type="number" min="1" step="1" required value={seconds} onChange={(e) => setSeconds(e.target.value)} className={`${field} mt-2 font-normal`} />
            </label>
          )}
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Max API views</legend>
          <div className="flex flex-wrap items-center gap-2">
            {VIEW_PRESETS.map(([value, label]) => (
              <button key={label} type="button" aria-pressed={views === value} onClick={() => setViews(value)} className={`${chip} ${views === value ? chipOn : chipOff}`}>{label}</button>
            ))}
            <input type="number" min="1" step="1" value={views} onChange={(e) => setViews(e.target.value)} placeholder="Custom" aria-label="Custom view limit" className={`${field} !w-28 !rounded-full !py-2 text-sm`} />
          </div>
        </fieldset>

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-slate-500">{content.length.toLocaleString("en-US")} characters<span className="hidden sm:inline"> · Ctrl/⌘ + Enter to create</span></span>
          <button disabled={busy || !content.trim()} className={primary}>{busy ? "Creating..." : "Create paste"}</button>
        </div>
      </form>

      {error && <p role="alert" className="rounded-2xl border border-red-200 bg-red-50/80 px-4 py-3 text-red-700 backdrop-blur">{error}</p>}
      {url && (
        <section aria-live="polite" className={`${glass} p-5 sm:p-7`}>
          <p className="mb-3 text-sm font-semibold">Your link is ready</p>
          <div className="flex flex-wrap gap-2">
            <input readOnly aria-label="Paste link" value={url} onFocus={(e) => e.target.select()} className={`${field} min-w-52 flex-1`} />
            <CopyButton text={url} />
            <a href={url} target="_blank" rel="noreferrer" className={secondary}>Open</a>
          </div>
        </section>
      )}

      <ul className="grid gap-4 pt-3 sm:grid-cols-3">
        {examples.map(([title, text, action, run]) => (
          <li key={title}>
            <button type="button" onClick={run} className={`${glass} flex h-full w-full cursor-pointer flex-col p-5 text-left transition hover:-translate-y-1 hover:bg-white/80`}>
              <span className="font-semibold">{title}</span>
              <span className="mt-1 text-sm text-slate-500">{text}</span>
              <span className="mt-auto pt-3 text-sm font-semibold text-indigo-600">{action} →</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
