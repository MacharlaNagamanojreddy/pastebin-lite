import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyButton from "../../../components/CopyButton";
import { peekPaste, nowMs } from "../../../lib/pastes";

export const dynamic = "force-dynamic";

export default async function PastePage({ params }) {
  const { id } = await params;
  const paste = await peekPaste(id, nowMs({ headers: await headers() }));
  // Responds with HTTP 404. React escapes the content, so scripts in a paste never run.
  if (!paste) notFound();

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[1fr_20rem]">
      <section className="glass overflow-hidden">
        <div className="panel-head">
          <h1>Paste</h1>
          <span>{paste.content.split("\n").length} lines</span>
        </div>
        <pre className="min-h-80 overflow-x-auto p-5 font-mono text-sm leading-7 break-words whitespace-pre-wrap">{paste.content}</pre>
      </section>
      <aside className="glass space-y-5 p-5">
        <div>
          <p className="label">Expires</p>
          <p className="text-sm">{paste.expiresAt ? `${paste.expiresAt.replace("T", " ").slice(0, 19)} UTC` : "Never"}</p>
        </div>
        <div>
          <p className="label">API views left</p>
          <p className="text-sm">{paste.remainingViews ?? "Unlimited"}</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <CopyButton text={paste.content} label="Copy text" />
          <Link href="/" className="btn btn-secondary">New paste</Link>
        </div>
      </aside>
    </div>
  );
}
