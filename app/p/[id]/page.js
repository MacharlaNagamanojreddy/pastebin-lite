import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyButton from "../../../components/CopyButton";
import { glass, secondary } from "../../../lib/ui";
import { peekPaste, nowMs } from "../../../lib/pastes";

export const dynamic = "force-dynamic";

const tag = "rounded-full border border-white/80 bg-white/55 px-3 py-1 text-xs font-medium text-slate-600 shadow-sm backdrop-blur";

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
      <pre className={`${glass} overflow-x-auto p-6 font-mono text-sm break-words whitespace-pre-wrap`}>{paste.content}</pre>
      <div className="mt-4 flex flex-wrap gap-2">
        <CopyButton text={paste.content} label="Copy text" />
        <Link href="/" className={secondary}>New paste</Link>
      </div>
    </>
  );
}
