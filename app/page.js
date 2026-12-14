import { glass } from "../lib/ui";
import PasteForm from "../components/PasteForm";

export default function Home() {
  return (
    <>
      <h1 className="text-center text-4xl font-extrabold tracking-tight sm:text-5xl">Share text with a link</h1>
      <p className="mt-3 mb-8 text-center text-lg text-slate-500">Paste it, set optional limits, and send the link.</p>
      <PasteForm />
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ["Expiring links", "Set a time limit and the paste disappears after it."],
          ["View limits", "Cap how many times the API will return it."],
          ["Safe by default", "Scripts in a paste show as text and never run."],
        ].map(([title, text]) => (
          <li key={title} className={`${glass} p-5`}>
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-slate-500">{text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
