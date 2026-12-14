import { randomBytes } from "node:crypto";
import { getRedis } from "./redis";

const key = (id) => `paste:${id}`;

// Check and count in one script, so concurrent requests cannot exceed max_views.
const CONSUME = `
local p = redis.call('HMGET', KEYS[1], 'content', 'max_views', 'views', 'expires_at')
if not p[1] then return nil end
if p[4] and tonumber(ARGV[1]) >= tonumber(p[4]) then return nil end
local remaining = -1
if p[2] then
  if tonumber(p[3]) >= tonumber(p[2]) then return nil end
  remaining = tonumber(p[2]) - redis.call('HINCRBY', KEYS[1], 'views', 1)
end
return { p[1], remaining, p[4] or '' }
`;

export function nowMs(request) {
  if (process.env.TEST_MODE === "1") {
    const header = request.headers.get("x-test-now-ms");
    if (header && /^\d+$/.test(header)) return Number(header);
  }
  return Date.now();
}

export async function createPaste({ content, ttlSeconds, maxViews }, now) {
  const id = randomBytes(9).toString("base64url");
  const fields = { content, views: 0 };
  if (maxViews !== undefined) fields.max_views = maxViews;
  if (ttlSeconds !== undefined) fields.expires_at = now + ttlSeconds * 1000;

  const tx = getRedis().multi().hset(key(id), fields);
  // Let Redis reclaim expired pastes, except in test mode where "now" is simulated.
  if (fields.expires_at && process.env.TEST_MODE !== "1") tx.pexpireat(key(id), fields.expires_at);
  const results = await tx.exec();
  const failed = results.find(([err]) => err);
  if (failed) throw failed[0];
  return id;
}

/** API fetch: counts as a view. Returns null when unavailable. */
export async function consumePaste(id, now) {
  const result = await getRedis().eval(CONSUME, 1, key(id), now);
  if (!result) return null;
  const [content, remaining, expiresAt] = result;
  return {
    content,
    remaining_views: remaining < 0 ? null : remaining,
    expires_at: expiresAt ? new Date(Number(expiresAt)).toISOString() : null,
  };
}

/** HTML view: applies the same limits but does not count a view. */
export async function peekPaste(id, now) {
  const [content, maxViews, views, expiresAt] = await getRedis().hmget(
    key(id), "content", "max_views", "views", "expires_at"
  );
  if (content === null) return null;
  if (expiresAt !== null && now >= Number(expiresAt)) return null;
  if (maxViews !== null && Number(views) >= Number(maxViews)) return null;
  return {
    content,
    remainingViews: maxViews === null ? null : Number(maxViews) - Number(views),
    expiresAt: expiresAt === null ? null : new Date(Number(expiresAt)).toISOString(),
  };
}
