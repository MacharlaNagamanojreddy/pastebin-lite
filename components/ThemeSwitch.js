"use client";
import { useEffect, useState } from "react";

const THEMES = [["clear", "Clear"], ["vivid", "Vivid"]];

export default function ThemeSwitch() {
  const [theme, setTheme] = useState("clear");

  useEffect(() => {
    try {
      if (localStorage.getItem("theme") === "vivid") apply("vivid");
    } catch {}
  }, []);

  function apply(value) {
    setTheme(value);
    document.documentElement.dataset.theme = value;
    try {
      localStorage.setItem("theme", value);
    } catch {}
  }

  return (
    <div className="segments !grid-cols-2" role="group" aria-label="Look">
      {THEMES.map(([value, label]) => (
        <button key={value} type="button" aria-pressed={theme === value} onClick={() => apply(value)} className={`segment !px-3 !py-1 ${theme === value ? "segment-on" : ""}`}>{label}</button>
      ))}
    </div>
  );
}
