"use client";
import { useState } from "react";
import CopyButton from "./CopyButton";

const field =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-900";
const card = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900";
const EXPIRY = [["", "Never"], ["60", "1 minute"], ["3600", "1 hour"], ["86400", "1 day"], ["604800", "1 week"], ["custom", "Custom"]];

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
    <div className="space-y-4">
      <form onSubmit={submit} className={`${card} space-y-4`}>
        <label className="block text-sm font-semibold">
          Your text
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={12}
            placeholder="Paste code, notes or anything else..."
            className={`${field} mt-1 resize-y font-mono text-sm font-normal`}
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold">
            Expires
            <select value={expiry} onChange={(e) => setExpiry(e.target.value)} className={`${field} mt-1 font-normal`}>
              {EXPIRY.map(([value, label]) => <option key={label} value={value}>{label}</option>)}
            </select>
          </label>
          <label className="block text-sm font-semibold">
            Max API views
            <input type="number" min="1" step="1" value={views} onChange={(e) => setViews(e.target.value)} placeholder="Unlimited" className={`${field} mt-1 font-normal`} />
          </label>
          {expiry === "custom" && (
            <label className="block text-sm font-semibold">
              Seconds until expiry
              <input type="number" min="1" step="1" required value={seconds} onChange={(e) => setSeconds(e.target.value)} className={`${field} mt-1 font-normal`} />
            </label>
          )}
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-slate-500">{content.length.toLocaleString("en-US")} characters</span>
          <button disabled={busy || !content.trim()} className="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50">
            {busy ? "Creating..." : "Create paste"}
          </button>
        </div>
      </form>

      {error && <p role="alert" className="rounded-lg bg-red-500/10 px-4 py-3 text-red-600 dark:text-red-400">{error}</p>}
      {url && (
        <section aria-live="polite" className={card}>
          <p className="mb-2 text-sm font-semibold">Your link is ready</p>
          <div className="flex flex-wrap gap-2">
            <input readOnly aria-label="Paste link" value={url} onFocus={(e) => e.target.select()} className={`${field} min-w-52 flex-1`} />
            <CopyButton text={url} />
            <a href={url} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 px-4 py-2 font-semibold dark:border-slate-700">Open</a>
          </div>
        </section>
      )}
    </div>
  );
}
