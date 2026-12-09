# Deployment

## 1. Telegram bot

1. In Telegram, open **@BotFather** → `/newbot` → copy the token → `TELEGRAM_BOT_TOKEN`.
2. Add the bot to the hotel's staff group. If the group should see every message, BotFather → `/setprivacy` →
   *Disable* (not needed for sending).
3. Send any message in the group, then open
   `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy `message.chat.id` (negative number, often `-100…`)
   → `TELEGRAM_CHAT_ID`.
4. Test locally: `pnpm dev`, submit a booking — the group should receive `🏨 YÊU CẦU ĐẶT PHÒNG MỚI`.

Never put the token in a `NEXT_PUBLIC_*` variable or commit it. It is only read in `src/lib/telegram.ts`
(guarded by `server-only`).

## 2. Vercel

1. Import the GitHub repo in Vercel (framework preset: Next.js). Vercel detects pnpm from `pnpm-lock.yaml` and the
   version from `packageManager`. Under Settings → Build and Deployment, set **Node.js Version** to **26.x** to match
   `.nvmrc` / `engines`.
2. Project → Settings → Environment Variables (Production + Preview):
   - `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`
   - `NEXT_PUBLIC_SITE_URL` = `https://your-domain` (no trailing slash — used for canonical URLs, sitemap, OG and
     the API's Origin check)
   - `NEXT_PUBLIC_HOTLINE`, `NEXT_PUBLIC_ZALO_URL`, `NEXT_PUBLIC_CONTACT_EMAIL` once confirmed by the hotel
3. Recommended: Storage → **Upstash Redis** integration. It sets `UPSTASH_REDIS_REST_URL` /
   `UPSTASH_REDIS_REST_TOKEN`, making rate limiting and duplicate detection global across serverless instances.
4. Redeploy after changing `NEXT_PUBLIC_*` values — they are inlined at build time.

## 3. Cloudflare (DNS + optional protection)

1. Add the domain to Cloudflare; create the records Vercel shows under Project → Domains
   (`A @ 76.76.21.21`, `CNAME www cname.vercel-dns.com`).
2. Start with records **DNS only** (grey cloud) so Vercel can issue certificates. If you later proxy (orange cloud),
   set SSL/TLS mode to **Full (strict)**.
3. Optional **Turnstile**: Cloudflare → Turnstile → add site → set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and
   `TURNSTILE_SECRET_KEY` in Vercel. The widget appears automatically in the booking and contact forms and the API
   verifies every token. Leave both empty to rely on honeypot + timing checks.
4. Optional WAF rate-limit rule for `/api/booking` (e.g. 20 req/min per IP) as an extra outer layer.

## 4. Pre-launch checklist

- [ ] Replace all `MOCK` data and placeholder photos (see README).
- [ ] Verify Bà Nà Hills prices with the official price list.
- [ ] Hotline, Zalo, email set and correct.
- [ ] Submit one booking of each type and confirm the Telegram messages.
- [ ] Turn off Telegram (wrong token in a preview) and confirm the UI shows the "not received" error.
- [ ] Check `https://your-domain/sitemap.xml`, `/robots.txt`, `/opengraph-image`.
- [ ] Lighthouse on mobile (target ≥ 90 performance / accessibility / SEO).
- [ ] Submit the sitemap in Google Search Console and create/claim the Google Business Profile.
