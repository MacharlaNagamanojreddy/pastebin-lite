"use client";
import { useState } from "react";

export default function CopyButton({ text, label = "Copy" }) {
  const [status, setStatus] = useState(label);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
    setTimeout(() => setStatus(label), 2000);
  }

  return <button type="button" onClick={copy} className="btn btn-primary">{status}</button>;
}
