import "server-only";

/**
 * Tiny key/value adapter used for rate limiting and duplicate detection.
 *
 * - With UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN set (e.g. Vercel's
 *   Upstash integration) state is shared across all serverless instances.
 * - Without them it falls back to per-instance memory, which still blocks bursts
 *   hitting a warm function but is not a global guarantee.
 */
const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;

type Entry = { value: string; expiresAt: number };
const memory = new Map<string, Entry>();

function sweep(now: number) {
  if (memory.size < 5000) return;
  for (const [key, entry] of memory) if (entry.expiresAt <= now) memory.delete(key);
}

async function upstash<T>(command: (string | number)[]): Promise<T | null> {
  try {
    const res = await fetch(url!, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(command),
      signal: AbortSignal.timeout(2500),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: T };
    return json.result ?? null;
  } catch {
    return null;
  }
}

export const kvEnabled = Boolean(url && token);

/** Increment a counter that expires after `ttlSeconds`. Returns the new count. */
export async function incr(key: string, ttlSeconds: number): Promise<number> {
  if (kvEnabled) {
    const count = await upstash<number>(["INCR", key]);
    if (count === 1) await upstash(["EXPIRE", key, ttlSeconds]);
    if (count !== null) return count;
  }
  const now = Date.now();
  sweep(now);
  const entry = memory.get(key);
  if (!entry || entry.expiresAt <= now) {
    memory.set(key, { value: "1", expiresAt: now + ttlSeconds * 1000 });
    return 1;
  }
  const next = Number(entry.value) + 1;
  entry.value = String(next);
  return next;
}

export async function get(key: string): Promise<string | null> {
  if (kvEnabled) {
    const value = await upstash<string>(["GET", key]);
    if (value !== null) return value;
  }
  const entry = memory.get(key);
  if (!entry || entry.expiresAt <= Date.now()) return null;
  return entry.value;
}

export async function set(key: string, value: string, ttlSeconds: number): Promise<void> {
  if (kvEnabled) await upstash(["SET", key, value, "EX", ttlSeconds]);
  memory.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 });
}
