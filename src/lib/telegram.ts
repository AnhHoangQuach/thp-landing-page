import "server-only";

/**
 * Minimal Telegram Bot API client. Credentials are read from server-only env
 * variables and never leave this module.
 */
export class TelegramNotConfiguredError extends Error {}
export class TelegramDeliveryError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
  }
}

export function isTelegramConfigured() {
  return Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
}

interface TelegramResponse {
  ok: boolean;
  description?: string;
  parameters?: { retry_after?: number };
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Send an HTML-formatted message. Resolves only when Telegram answers `ok: true`.
 * Retries once on 429/5xx/network errors (short back-off) so a transient blip
 * does not lose a booking, while keeping the request well under serverless limits.
 */
export async function sendTelegramMessage(html: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) throw new TelegramNotConfiguredError("Telegram is not configured");

  const endpoint = `https://api.telegram.org/bot${token}/sendMessage`;
  const payload = JSON.stringify({
    chat_id: chatId,
    text: html,
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
  });

  let lastError: TelegramDeliveryError | null = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      });
      const json = (await res.json().catch(() => ({ ok: false }))) as TelegramResponse;
      if (res.ok && json.ok) return;

      // Never include the token-bearing URL in errors.
      lastError = new TelegramDeliveryError(json.description || "Telegram rejected the message", res.status);
      const retryable = res.status === 429 || res.status >= 500;
      if (!retryable) break;
      const wait = Math.min((json.parameters?.retry_after ?? 1) * 1000, 3000);
      await sleep(wait);
    } catch (error) {
      lastError = new TelegramDeliveryError(error instanceof Error ? error.name : "NetworkError");
      await sleep(600);
    }
  }
  throw lastError ?? new TelegramDeliveryError("Unknown Telegram error");
}
