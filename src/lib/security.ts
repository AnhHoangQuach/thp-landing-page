import "server-only";

/** Escape text for Telegram's HTML parse mode (only &, < and > are special). */
export function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function getClientIp(headers: Headers): string {
  return (
    headers.get("cf-connecting-ip") ||
    headers.get("x-real-ip") ||
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

export class PayloadTooLargeError extends Error {}
export class InvalidJsonError extends Error {}

/**
 * Read a JSON body while enforcing a hard byte limit, even if the client lies
 * about (or omits) Content-Length.
 */
export async function readJsonWithLimit(request: Request, maxBytes: number): Promise<unknown> {
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > maxBytes) throw new PayloadTooLargeError();
  if (!request.body) throw new InvalidJsonError();

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    received += value.byteLength;
    if (received > maxBytes) {
      await reader.cancel();
      throw new PayloadTooLargeError();
    }
    chunks.push(value);
  }
  const buffer = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    buffer.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return JSON.parse(new TextDecoder().decode(buffer));
  } catch {
    throw new InvalidJsonError();
  }
}

/** Reject cross-site form posts. Same-origin fetches always send a matching Origin. */
export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser clients; still rate limited and validated
  try {
    const originHost = new URL(origin).host;
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
    const site = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL).host : null;
    return originHost === host || originHost === site;
  } catch {
    return false;
  }
}

export async function sha256(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I

/** THP-XXXXXXXX — 8 random characters from an unambiguous alphabet (~40 bits). */
export function generateBookingReference(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  let ref = "";
  for (const b of bytes) ref += REF_ALPHABET[b % REF_ALPHABET.length];
  return `THP-${ref}`;
}
