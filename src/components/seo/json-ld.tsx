import { rooms } from "@/data/rooms";
import { siteConfig } from "@/lib/site";

/** Hotel + LocalBusiness structured data. Only verified facts are included. */
export function HotelJsonLd({ locale }: { locale: string }) {
  const url = locale === "vi" ? siteConfig.url : `${siteConfig.url}/${locale}`;
  const prices = rooms.map((r) => r.pricePerNight);
  const data = {
    "@context": "https://schema.org",
    "@type": ["Hotel", "LocalBusiness"],
    "@id": `${siteConfig.url}/#hotel`,
    name: siteConfig.name,
    alternateName: "Khách sạn Thiên Hân Phát",
    url,
    image: `${siteConfig.url}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: "Đà Nẵng",
      addressCountry: siteConfig.address.countryCode,
    },
    ...(siteConfig.hotline ? { telephone: siteConfig.hotline } : {}),
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    priceRange: `${Math.min(...prices).toLocaleString("vi-VN")}–${Math.max(...prices).toLocaleString("vi-VN")} VND`,
    currenciesAccepted: "VND",
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.full)}`,
    areaServed: "Đà Nẵng",
    knowsLanguage: ["vi", "en"],
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Đặt phòng khách sạn" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Thuê xe máy Đà Nẵng" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Đặt vé Bà Nà Hills" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Combo du lịch Đà Nẵng" } },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so the JSON can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
