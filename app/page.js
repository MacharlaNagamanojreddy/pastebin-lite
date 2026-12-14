"use client";
import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setUrl("");
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const body = { content: form.get("content") };
    if (form.get("ttl")) body.ttl_seconds = Number(form.get("ttl"));
    if (form.get("views")) body.max_views = Number(form.get("views"));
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
    <main>
      <h1>Pastebin-Lite</h1>
      <form onSubmit={submit} style={{ display: "grid", gap: "0.75rem" }}>
        <textarea name="content" rows={12} placeholder="Paste your text here" aria-label="Paste content" />
        <label>Expire after (seconds, optional) <input name="ttl" type="number" min="1" step="1" /></label>
        <label>Max API views (optional) <input name="views" type="number" min="1" step="1" /></label>
        <button disabled={busy}>{busy ? "Creating..." : "Create paste"}</button>
      </form>
      {error && <p role="alert" style={{ color: "#b91c1c" }}>{error}</p>}
      {url && <p>Your link: <a href={url}>{url}</a></p>}
    </main>
  );
}
