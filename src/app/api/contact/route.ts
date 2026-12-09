import { NextResponse } from "next/server";
import { contactMessageSchema } from "@/features/booking/schema";
import { LIMITS } from "@/features/booking/constants";
import { renderContactMessage } from "@/features/booking/server/telegram-templates";
import { rateLimit } from "@/lib/rate-limit";
import {
  generateBookingReference,
  getClientIp,
  InvalidJsonError,
  isAllowedOrigin,
  PayloadTooLargeError,
  readJsonWithLimit,
} from "@/lib/security";
import { sendTelegramMessage, TelegramNotConfiguredError } from "@/lib/telegram";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function fail(code: string, status: number) {
  return NextResponse.json({ ok: false, code }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return fail("INVALID_ORIGIN", 403);
  const ip = getClientIp(request.headers);
  const limit = await rateLimit("contact", ip, 3, 10 * 60);
  if (!limit.allowed) return fail("RATE_LIMITED", 429);

  let body: unknown;
  try {
    body = await readJsonWithLimit(request, LIMITS.maxBodyBytes);
  } catch (error) {
    if (error instanceof PayloadTooLargeError) return fail("PAYLOAD_TOO_LARGE", 413);
    if (error instanceof InvalidJsonError) return fail("INVALID_JSON", 400);
    throw error;
  }

  const parsed = contactMessageSchema.safeParse(body);
  if (!parsed.success) {
    if (parsed.error.issues.some((i) => i.message === "spam")) return fail("SPAM_DETECTED", 400);
    return fail("VALIDATION_FAILED", 422);
  }
  const data = parsed.data;
  if (Date.now() - data.startedAt < LIMITS.minFillMs) return fail("SPAM_DETECTED", 400);
  if (!(await verifyTurnstile(data.turnstileToken, ip))) return fail("SPAM_DETECTED", 400);

  const reference = generateBookingReference().replace("THP-", "LH-");
  try {
    await sendTelegramMessage(renderContactMessage(data, reference));
  } catch (error) {
    console.error("[contact] notification failed", { reference, error: error instanceof Error ? error.name : "unknown" });
    if (error instanceof TelegramNotConfiguredError) return fail("NOT_CONFIGURED", 503);
    return fail("DELIVERY_FAILED", 502);
  }
  return NextResponse.json({ ok: true, reference }, { status: 201, headers: { "Cache-Control": "no-store" } });
}
