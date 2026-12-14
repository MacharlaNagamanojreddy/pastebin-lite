import Redis from "ioredis";

// Only the connection is reused between requests. All paste state lives in Redis.
let client;

export function getRedis() {
  if (!client) {
    const url = process.env.REDIS_URL || process.env.KV_URL;
    if (!url) throw new Error("REDIS_URL is not set");
    client = new Redis(url, { maxRetriesPerRequest: 1, connectTimeout: 3000, commandTimeout: 3000 });
    client.on("error", (err) => console.error("redis:", err.message));
  }
  return client;
}
