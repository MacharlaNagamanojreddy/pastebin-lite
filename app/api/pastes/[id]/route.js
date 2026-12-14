import { consumePaste, nowMs } from "../../../../lib/pastes";

export const dynamic = "force-dynamic";

const headers = { "Cache-Control": "no-store" };

export async function GET(request, { params }) {
  const { id } = await params;
  try {
    const paste = await consumePaste(id, nowMs(request));
    if (!paste) return Response.json({ error: "Paste not found or no longer available" }, { status: 404, headers });
    return Response.json(paste, { headers });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Storage is unavailable" }, { status: 503, headers });
  }
}

// Next.js would otherwise answer HEAD by running GET, which would use up a view.
export function HEAD() {
  return new Response(null, { status: 405, headers });
}
