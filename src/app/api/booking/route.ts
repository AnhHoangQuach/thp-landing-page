import { NextResponse } from "next/server";
import { bookingRequestSchema } from "@/features/booking/schema";
import { LIMITS } from "@/features/booking/constants";
import { estimateRequest } from "@/features/booking/pricing";
import { renderBookingMessage } from "@/features/booking/server/telegram-templates";
import * as kv from "@/lib/kv";
import { rateLimit } from "@/lib/rate-limit";
import {
  generateBookingReference,
  getClientIp,
  InvalidJsonError,
  isAllowedOrigin,
  PayloadTooLargeError,
  readJsonWithLimit,
  sha256,
} from "@/lib/security";
import { sendTelegramMessage, TelegramNotConfiguredError } from "@/lib/telegram";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ErrorCode =
  | "INVALID_ORIGIN"
  | "PAYLOAD_TOO_LARGE"
  | "INVALID_JSON"
  | "VALIDATION_FAILED"
  | "RATE_LIMITED"
  | "SPAM_DETECTED"
  | "NOT_CONFIGURED"
  | "DELIVERY_FAILED";

function fail(code: ErrorCode, status: number, extra?: Record<string, unknown>, headers?: HeadersInit) {
  return NextResponse.json({ ok: false, code, ...extra }, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

const DUPLICATE_TTL = 10 * 60; // seconds

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return fail("INVALID_ORIGIN", 403);

  const ip = getClientIp(request.headers);
  const limit = await rateLimit("booking", ip, 5, 10 * 60);
  if (!limit.allowed) return fail("RATE_LIMITED", 429, undefined, { "Retry-After": String(limit.retryAfter) });

  let body: unknown;
  try {
    body = await readJsonWithLimit(request, LIMITS.maxBodyBytes);
  } catch (error) {
    if (error instanceof PayloadTooLargeError) return fail("PAYLOAD_TOO_LARGE", 413);
    if (error instanceof InvalidJsonError) return fail("INVALID_JSON", 400);
    throw error;
  }

  const parsed = bookingRequestSchema.safeParse(body);
  if (!parsed.success) {
    const fields = parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message }));
    // A filled honeypot is reported as spam; nothing is forwarded.
    if (fields.some((f) => f.message === "spam")) return fail("SPAM_DETECTED", 400);
    return fail("VALIDATION_FAILED", 422, { fields });
  }
  const data = parsed.data;

  // Bots submit instantly; humans need at least a couple of seconds.
  const elapsed = Date.now() - data.startedAt;
  if (elapsed < LIMITS.minFillMs || elapsed > 24 * 60 * 60 * 1000) return fail("SPAM_DETECTED", 400);

  if (!(await verifyTurnstile(data.turnstileToken, ip))) return fail("SPAM_DETECTED", 400);

  // Duplicate prevention: same idempotency key, or the same guest asking for the
  // same service on the same dates within 10 minutes, returns the first reference.
  const fingerprint = await sha256(JSON.stringify([data.contact.phone, data.service]));
  const idemKey = `bk:idem:${data.idempotencyKey}`;
  const fpKey = `bk:fp:${fingerprint}`;
  const existing = (await kv.get(idemKey)) || (await kv.get(fpKey));
  if (existing) {
    const prior = JSON.parse(existing) as { reference: string; estimatedTotal: number };
    return NextResponse.json({ ok: true, duplicate: true, ...prior }, { headers: { "Cache-Control": "no-store" } });
  }

  const estimate = estimateRequest(data.service);
  const reference = generateBookingReference();

  try {
    await sendTelegramMessage(renderBookingMessage(data, reference, estimate));
  } catch (error) {
    // Log only non-personal metadata.
    console.error("[booking] notification failed", {
      reference,
      type: data.service.type,
      error: error instanceof Error ? `${error.name}: ${error.message}` : "unknown",
    });
    if (error instanceof TelegramNotConfiguredError) return fail("NOT_CONFIGURED", 503);
    return fail("DELIVERY_FAILED", 502);
  }

  const record = JSON.stringify({ reference, estimatedTotal: estimate.total });
  await Promise.all([kv.set(idemKey, record, DUPLICATE_TTL), kv.set(fpKey, record, DUPLICATE_TTL)]);
  console.info("[booking] request delivered", { reference, type: data.service.type });

  return NextResponse.json(
    { ok: true, reference, estimatedTotal: estimate.total, status: "PENDING_CONFIRMATION" },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}
