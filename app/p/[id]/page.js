import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyButton from "../../../components/CopyButton";
import { peekPaste, nowMs } from "../../../lib/pastes";

export const dynamic = "force-dynamic";

const tag = "rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-500 dark:border-slate-700";

export default async function PastePage({ params }) {
  const { id } = await params;
  const paste = await peekPaste(id, nowMs({ headers: await headers() }));
  // Responds with HTTP 404. React escapes the content, so scripts in a paste never run.
  if (!paste) notFound();

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Paste</h1>
      <div className="mt-3 mb-4 flex flex-wrap gap-2">
        <span className={tag}>{paste.expiresAt ? `Expires ${paste.expiresAt.replace("T", " ").slice(0, 19)} UTC` : "No expiry"}</span>
        <span className={tag}>{paste.remainingViews === null ? "Unlimited API views" : `API views left: ${paste.remainingViews}`}</span>
      </div>
      <pre className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 font-mono text-sm break-words whitespace-pre-wrap shadow-sm dark:border-slate-800 dark:bg-slate-900">{paste.content}</pre>
      <div className="mt-4 flex flex-wrap gap-2">
        <CopyButton text={paste.content} label="Copy text" />
        <Link href="/" className="rounded-lg border border-slate-300 px-4 py-2 font-semibold dark:border-slate-700">New paste</Link>
      </div>
    </>
  );
}
