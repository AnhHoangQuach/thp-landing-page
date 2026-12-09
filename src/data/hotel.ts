import type { LocalizedText } from "@/types";

/**
 * MOCK HOTEL FACTS — CONFIRM WITH THE HOTEL BEFORE PRODUCTION.
 * Only the name and address are verified. Every amenity below must be checked
 * against what the property actually offers; delete anything that is not true.
 */
export const hotelFacts = {
  checkIn: "14:00",
  checkOut: "12:00",
};

export const amenities: { icon: string; label: LocalizedText }[] = [
  { icon: "wifi", label: { vi: "Wi-Fi miễn phí", en: "Free Wi-Fi" } },
  { icon: "snowflake", label: { vi: "Điều hòa nhiệt độ", en: "Air conditioning" } },
  { icon: "concierge", label: { vi: "Lễ tân hỗ trợ", en: "Front desk" } },
  { icon: "bike", label: { vi: "Cho thuê xe máy", en: "Motorbike rental" } },
  { icon: "ticket", label: { vi: "Đặt vé tham quan", en: "Tour & ticket desk" } },
  { icon: "parking", label: { vi: "Chỗ để xe", en: "Parking" } },
];

export const nearby: { label: LocalizedText; distance: string }[] = [
  // Approximate driving distances from 580 Nguyễn Hữu Thọ — verify before launch.
  { label: { vi: "Sân bay Đà Nẵng", en: "Da Nang Airport" }, distance: "~4 km" },
  { label: { vi: "Cầu Rồng", en: "Dragon Bridge" }, distance: "~5 km" },
  { label: { vi: "Biển Mỹ Khê", en: "My Khe Beach" }, distance: "~7 km" },
  { label: { vi: "Bà Nà Hills", en: "Ba Na Hills" }, distance: "~25 km" },
];
