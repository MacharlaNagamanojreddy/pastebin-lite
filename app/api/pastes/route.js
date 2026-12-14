import { createPaste, nowMs } from "../../../lib/pastes";

const MAX_BYTES = 1_000_000;
const MAX_TTL = 100 * 365 * 24 * 60 * 60;

const fail = (error, status = 400) => Response.json({ error }, { status });
const isPositiveInt = (n) => Number.isSafeInteger(n) && n >= 1;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return fail("Body must be valid JSON");
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail("Body must be a JSON object");

  const { content, ttl_seconds: ttlSeconds, max_views: maxViews } = body;
  if (typeof content !== "string" || !content.trim()) return fail("content is required and must be a non-empty string");
  if (Buffer.byteLength(content) > MAX_BYTES) return fail("content is too large (limit 1 MB)", 413);
  if (ttlSeconds !== undefined && (!isPositiveInt(ttlSeconds) || ttlSeconds > MAX_TTL))
    return fail(`ttl_seconds must be an integer between 1 and ${MAX_TTL}`);
  if (maxViews !== undefined && !isPositiveInt(maxViews)) return fail("max_views must be an integer >= 1");

  try {
    const id = await createPaste({ content, ttlSeconds, maxViews }, nowMs(request));
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
    const proto = request.headers.get("x-forwarded-proto") || new URL(request.url).protocol.replace(":", "");
    return Response.json({ id, url: `${proto}://${host}/p/${id}` }, { status: 201 });
  } catch (err) {
    console.error(err);
    return fail("Storage is unavailable", 503);
  }
}
