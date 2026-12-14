import { getRedis } from "../../../lib/redis";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await getRedis().ping();
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 503 });
  }
}
