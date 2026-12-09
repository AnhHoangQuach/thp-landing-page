import "server-only";
import { incr } from "./kv";
import { sha256 } from "./security";

export interface RateLimitResult {
  allowed: boolean;
  retryAfter: number;
}

/**
 * Fixed-window rate limiter. IPs are hashed so raw addresses never sit in the
 * store. Serverless compatible via the Upstash REST adapter in ./kv.
 */
export async function rateLimit(scope: string, ip: string, limit: number, windowSeconds: number): Promise<RateLimitResult> {
  const windowId = Math.floor(Date.now() / 1000 / windowSeconds);
  const key = `rl:${scope}:${(await sha256(ip)).slice(0, 24)}:${windowId}`;
  const count = await incr(key, windowSeconds);
  const retryAfter = windowSeconds - (Math.floor(Date.now() / 1000) % windowSeconds);
  return { allowed: count <= limit, retryAfter };
}
