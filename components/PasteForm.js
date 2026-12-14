"use client";
import { useState } from "react";
import CopyButton from "./CopyButton";

const EXPIRY = [["", "Never"], ["60", "1 min"], ["3600", "1 hour"], ["86400", "1 day"], ["604800", "1 week"], ["custom", "Custom"]];
const VIEWS = [["", "No limit"], ["1", "1"], ["5", "5"]];

export default function PasteForm() {
  const [content, setContent] = useState("");
  const [expiry, setExpiry] = useState("");
  const [seconds, setSeconds] = useState("");
  const [views, setViews] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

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
    <div className="grid items-start gap-4 lg:grid-cols-[1fr_20rem]">
      <form id="paste-form" onSubmit={submit} className="glass flex flex-col overflow-hidden">
        <div className="panel-head">
          <span>New paste</span>
          <span>{content.split("\n").length} lines · {content.length.toLocaleString("en-US")} characters</span>
        </div>
        <textarea
          aria-label="Your text"
          autoFocus
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && !busy && content.trim()) e.currentTarget.form.requestSubmit();
          }}
          placeholder="Paste or type here..."
          className="h-[calc(100dvh-11rem)] min-h-80 w-full resize-none bg-transparent p-5 font-mono text-sm leading-7 outline-none"
        />
      </form>

      <aside className="glass space-y-6 p-5">
        <fieldset>
          <legend className="label">Expires</legend>
          <div className="segments">
            {EXPIRY.map(([value, label]) => (
              <label key={label}>
                <input type="radio" name="expiry" value={value} checked={expiry === value} onChange={() => setExpiry(value)} className="sr-only" />
                <span className={`segment ${expiry === value ? "segment-on" : ""}`}>{label}</span>
              </label>
            ))}
          </div>
          {expiry === "custom" && (
            <input form="paste-form" type="number" min="1" step="1" required value={seconds} onChange={(e) => setSeconds(e.target.value)} placeholder="Seconds" aria-label="Seconds until expiry" className="field mt-2" />
          )}
        </fieldset>

        <fieldset>
          <legend className="label">Max API views</legend>
          <div className="segments">
            {VIEWS.map(([value, label]) => (
              <button key={label} type="button" aria-pressed={views === value} onClick={() => setViews(value)} className={`segment ${views === value ? "segment-on" : ""}`}>{label}</button>
            ))}
          </div>
          <input form="paste-form" type="number" min="1" step="1" value={views} onChange={(e) => setViews(e.target.value)} placeholder="Or type a number" aria-label="Custom view limit" className="field mt-2" />
        </fieldset>

        <button form="paste-form" disabled={busy || !content.trim()} className="btn btn-primary w-full !py-3">{busy ? "Creating..." : "Create paste"}</button>

        {error && <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-700">{error}</p>}
        {url && (
          <section aria-live="polite" className="border-t border-[var(--line)] pt-5">
            <p className="label">Your link is ready</p>
            <input readOnly aria-label="Paste link" value={url} onFocus={(e) => e.target.select()} className="field" />
            <div className="mt-2 grid grid-cols-2 gap-2">
              <CopyButton text={url} />
              <a href={url} target="_blank" rel="noreferrer" className="btn btn-secondary">Open</a>
            </div>
          </section>
        )}
      </aside>
    </div>
  );
}
