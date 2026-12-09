/**
 * Public site configuration. Only NEXT_PUBLIC_* values may be read here because
 * this module is imported by client components. Telegram credentials live in
 * src/lib/telegram.ts and are server-only.
 */
const trimSlash = (url: string) => url.replace(/\/+$/, "");

export const siteConfig = {
  name: "Thiên Hân Phát Hotel",
  shortName: "Thiên Hân Phát",
  url: trimSlash(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  address: {
    street: "580 Nguyễn Hữu Thọ",
    city: "Đà Nẵng",
    country: "Việt Nam",
    countryCode: "VN",
    full: "580 Nguyễn Hữu Thọ, Đà Nẵng, Việt Nam",
  },
  /** Leave empty until the hotel confirms. Empty values hide the related buttons. */
  hotline: process.env.NEXT_PUBLIC_HOTLINE?.trim() || "",
  zaloUrl: process.env.NEXT_PUBLIC_ZALO_URL?.trim() || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || "",
} as const;

export const mapsQuery = encodeURIComponent(`Thiên Hân Phát Hotel, ${siteConfig.address.full}`);
export const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
