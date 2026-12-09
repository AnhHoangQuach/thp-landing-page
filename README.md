# Thiên Hân Phát Hotel — booking website

Premium landing page and booking-request site for **Thiên Hân Phát Hotel**, 580 Nguyễn Hữu Thọ, Đà Nẵng.
Guests can request hotel rooms, motorbike rentals and Bà Nà Hills tickets. Every request is
validated on the server, priced from server-side data and delivered to the hotel's **Telegram group** — there is
no database, payment or account system in this MVP.

> **Booking request ≠ reservation.** The site only promises that the hotel *received* a request. Staff confirm
> every booking by phone/Zalo. If Telegram does not accept the message, the guest sees an error, never success.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript (strict) · Tailwind CSS 4 · shadcn/ui-style primitives on
Radix (`radix-ui`) · Motion · GSAP + ScrollTrigger + SplitText · Lenis · Embla Carousel · Lucide · React Hook Form +
Zod 4 · next-intl (vi default, en) · Vaul (mobile bottom sheet) · react-day-picker · Vitest.

## Getting started

Requirements: **Node.js 26** (see `.nvmrc`) and **pnpm 12** (pinned in `package.json` → `packageManager`).

```bash
nvm use                      # Node 26 from .nvmrc
corepack enable              # provides the pinned pnpm version
cp .env.example .env.local   # fill TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, NEXT_PUBLIC_SITE_URL …
pnpm install
pnpm dev                     # http://localhost:3000 (vi) · /en
```

Dependency build scripts are blocked by default in pnpm; the allow/deny list lives in `pnpm-workspace.yaml`
(`allowBuilds`). If you add a package that needs a native build, approve it with `pnpm approve-builds <pkg>`.

| Script | What it does |
| --- | --- |
| `pnpm dev` | Dev server |
| `pnpm build` / `pnpm start` | Production build / serve |
| `pnpm lint` | ESLint (Next core-web-vitals + TS) |
| `pnpm typecheck` | Generate route types and run `tsc` |
| `pnpm test` | Vitest: pricing, validation, Telegram templates |

## Project structure

```
src/
  app/[locale]/           layout (fonts, metadata, JSON-LD) + landing page (SSG for vi/en)
  app/api/booking/        POST /api/booking → validate → price → Telegram
  app/api/contact/        POST /api/contact (contact form → Telegram)
  app/sitemap.ts robots.ts opengraph-image.tsx
  components/ui/          shared primitives (button, inputs, date picker, stepper, carousel…)
  components/layout/      header, mobile nav, footer, floating contact toolbar / mobile booking bar
  components/sections/    landing sections (hero, widget, about, rooms, motorbikes, Bà Nà, explore…)
  components/motion/      Lenis smooth scroll, GSAP reveals/parallax, magnetic CTA
  features/booking/       schema (Zod), pricing, defaults, booking modal/sheet, contact form, Telegram templates
  features/{hotels,motorbikes,tickets}/   service-specific interactive components
  data/                   static catalog: rooms, motorbikes, tickets, destinations, reviews, images
  lib/                    telegram client, rate limit, KV adapter, Turnstile, security helpers, site config
  hooks/  types/  i18n/
messages/vi.json, en.json translations
tests/                    Vitest suites
```

## Content that MUST be replaced before production

Everything marked `MOCK` / `REFERENCE` in `src/data` is placeholder content:

- **Hotel photos** (`src/data/hotel-photos.ts`) — the property's own photos from its Booking.com listing,
  served from Booking's CDN (`cf.bstatic.com`). Confirm the hotel owns them, then run
  `pnpm photos:download` to copy them to `public/images/hotel` (the site switches to the local files
  automatically) and drop the `cf.bstatic.com` pattern in `next.config.ts`.
- **Destination / scooter / Bà Nà photos** (`src/data/images.ts`) — Unsplash stock.
- **Rooms, prices, sizes** (`src/data/rooms.ts`): room types and amenities follow Booking.com, sizes and prices
  are MOCK. **Motorbikes** (`motorbikes.ts`): prices are 2026 Da Nang reference rates and the fleet is unconfirmed;
  model photos come from Wikimedia Commons (CC BY / CC BY-SA, credited on the page) until the hotel supplies its own.
  Distances in `hotel.ts` follow Booking.com (straight-line); `destinations.ts` distances are approximate.
- **Bà Nà Hills prices** (`tickets.ts`) — publish only prices verified against Sun World's official list.
- **Reviews** (`reviews.ts`) — empty on purpose; the section stays hidden until real, verifiable reviews are added.
- **Contact details** — hotline, Zalo and email come from env vars; nothing is invented. Empty → hidden / "Đang cập nhật".

## Booking flow & security

1. A CTA opens the booking modal (desktop) or bottom sheet (mobile) pre-filled with the selected service.
2. React Hook Form validates with the same Zod rules the server uses (`bookingFormSchema` reuses the server schemas).
3. `POST /api/booking`:
   - same-origin check, **rate limit** (5 req / 10 min per hashed IP; Upstash Redis if configured, memory fallback),
   - **8 KB body cap** enforced while streaming,
   - Zod validation + sanitisation (control chars stripped, whitespace normalised, phone normalised),
   - **honeypot** field, minimum fill time, optional **Cloudflare Turnstile**,
   - **duplicate prevention**: idempotency key per form + fingerprint (phone + service + dates) for 10 minutes,
   - **server-side price** from `src/data` (client prices are never read),
   - reference `THP-XXXXXXXX`, HTML-escaped per-type Telegram template,
   - `201` only after Telegram returns `ok: true` (one retry on 429/5xx); otherwise `502/503` and the UI says the
     request was **not** received.
4. Logs contain only the reference, booking type and error class — no names, phones or emails.

## Animation guidelines

- GSAP owns scroll-driven work (hero intro/parallax, SplitText masked headings, masked image reveals, Bà Nà
  banner). Carousels (rooms) use Embla with prev/next buttons. Motion owns component state (tabs, modals, drawers, hover, form states).
  They never animate the same node.
- All GSAP work lives in `gsap.matchMedia()` blocks: nothing runs with `prefers-reduced-motion`, parallax and pinning
  run on ≥1024px only, Lenis is disabled on touch devices.

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for Telegram, Vercel and Cloudflare setup.
