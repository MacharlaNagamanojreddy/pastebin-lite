# Pastebin-Lite

Create a text paste and share a link to it. Pastes can optionally expire after a time (TTL), after a number of views, or whichever comes first.

Built with React, Next.js (App Router), Tailwind CSS and Redis.

## Run locally

Requires Node.js 20+ and a Redis server.

```bash
npm install
cp .env.example .env.local   # then set REDIS_URL to your Redis connection string
npm run dev                  # or: npm run build && npm start
```

Then open the address printed in the terminal.

## Persistence

Redis, accessed with `ioredis`. Each paste is one hash (`paste:<id>`). Any hosted Redis works on Vercel: set `REDIS_URL` (or `KV_URL`) in the project's environment variables. No migrations are needed.

## API

| Route | Description |
| --- | --- |
| `GET /api/healthz` | `{ "ok": true }`, or 503 if Redis is unreachable |
| `POST /api/pastes` | Body: `content`, optional `ttl_seconds`, `max_views`. Returns `id`, `url` |
| `GET /api/pastes/:id` | Returns the paste and counts one view; 404 when unavailable |
| `GET /p/:id` | HTML view; 404 when unavailable |

## Design decisions

- **Atomic view limits:** a Lua script checks the limits and increments the counter in one step, so concurrent requests cannot over-serve a paste.
- **HTML views do not count:** the assignment counts API fetches as views. `/p/:id` enforces the same limits without using one up, so `max_views` limits API reads only.
- **Deterministic time:** with `TEST_MODE=1`, the `x-test-now-ms` header is used as "now" for expiry. Redis key expiry is disabled in this mode so it cannot conflict with simulated time.
- **Safe rendering:** React escapes paste content, so scripts in a paste never run.
- **Limits:** content up to 1 MB; `ttl_seconds` up to 100 years.
