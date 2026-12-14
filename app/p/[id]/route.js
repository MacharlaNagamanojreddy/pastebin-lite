import { peekPaste, nowMs } from "../../../lib/pastes";

export const dynamic = "force-dynamic";

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ESCAPES[c]);

function page(title, body, status) {
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<style>body{font-family:system-ui,sans-serif;max-width:720px;margin:2rem auto;padding:0 1rem}pre{white-space:pre-wrap;word-wrap:break-word;background:#f4f4f5;padding:1rem;border-radius:8px}</style>
</head><body><h1>${title}</h1>${body}<p><a href="/">Create a new paste</a></p></body></html>`;
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function GET(request, { params }) {
  const { id } = await params;
  try {
    const paste = await peekPaste(id, nowMs(request));
    if (!paste) return page("Paste unavailable", "<p>It does not exist, has expired, or reached its view limit.</p>", 404);
    // The newline after <pre> is dropped by browsers, which preserves a leading newline in the paste.
    return page("Paste", `<pre>\n${escapeHtml(paste.content)}</pre>`, 200);
  } catch (err) {
    console.error(err);
    return page("Something went wrong", "<p>Storage is unavailable. Please try again.</p>", 503);
  }
}
