import type { ComboPackage } from "@/types";
import { img } from "./images";

/** MOCK COMBO PRICES — REPLACE BEFORE PRODUCTION. Prices are per guest. */
export const combos: ComboPackage[] = [
  {
    id: "hotel-motorbike",
    name: { vi: "Phòng + Xe máy", en: "Stay + Motorbike" },
    duration: { vi: "2 ngày 1 đêm", en: "2 days, 1 night" },
    nights: 1,
    image: { src: img.scooterCouple, alt: { vi: "Đi xe máy khám phá Đà Nẵng", en: "Exploring Da Nang by scooter" } },
    includes: [
      { vi: "1 đêm Phòng Đôi Tiêu Chuẩn", en: "1 night Standard Double" },
      { vi: "Xe tay ga 2 ngày", en: "Scooter for 2 days" },
      { vi: "Bản đồ gợi ý lịch trình", en: "Suggested route map" },
    ],
    itinerary: [
      { vi: "Ngày 1: Nhận phòng, dạo Cầu Rồng về đêm", en: "Day 1: Check in, Dragon Bridge by night" },
      { vi: "Ngày 2: Bình minh Sơn Trà, biển Mỹ Khê", en: "Day 2: Son Tra sunrise, My Khe Beach" },
    ],
    pricePerGuest: 380000,
  },
  {
    id: "hotel-bana",
    name: { vi: "Phòng + Vé Bà Nà", en: "Stay + Ba Na Hills" },
    duration: { vi: "2 ngày 1 đêm", en: "2 days, 1 night" },
    nights: 1,
    image: { src: img.goldenBridge, alt: { vi: "Cầu Vàng Bà Nà", en: "Golden Bridge" } },
    includes: [
      { vi: "1 đêm Phòng Đôi Deluxe", en: "1 night Deluxe Double" },
      { vi: "Vé cáp treo Bà Nà Hills", en: "Ba Na Hills cable car ticket" },
    ],
    itinerary: [
      { vi: "Ngày 1: Nhận phòng, ẩm thực địa phương", en: "Day 1: Check in, local food crawl" },
      { vi: "Ngày 2: Trọn ngày Bà Nà Hills", en: "Day 2: Full day at Ba Na Hills" },
    ],
    pricePerGuest: 1290000,
    badge: { vi: "Được chọn nhiều", en: "Popular" },
  },
  {
    id: "hotel-motorbike-bana",
    name: { vi: "Phòng + Xe máy + Bà Nà", en: "Stay + Motorbike + Ba Na" },
    duration: { vi: "3 ngày 2 đêm", en: "3 days, 2 nights" },
    nights: 2,
    image: { src: img.banaVillage, alt: { vi: "Bà Nà nhìn từ trên cao", en: "Ba Na from above" } },
    includes: [
      { vi: "2 đêm Phòng Đôi Deluxe", en: "2 nights Deluxe Double" },
      { vi: "Xe tay ga 3 ngày", en: "Scooter for 3 days" },
      { vi: "Vé cáp treo Bà Nà Hills", en: "Ba Na Hills cable car ticket" },
    ],
    itinerary: [
      { vi: "Ngày 1: Mỹ Khê, chợ Hàn", en: "Day 1: My Khe Beach, Han Market" },
      { vi: "Ngày 2: Bà Nà Hills", en: "Day 2: Ba Na Hills" },
      { vi: "Ngày 3: Ngũ Hành Sơn, Hội An", en: "Day 3: Marble Mountains, Hoi An" },
    ],
    pricePerGuest: 1790000,
    badge: { vi: "Trọn vẹn nhất", en: "Best value" },
  },
  {
    id: "danang-2d",
    name: { vi: "Đà Nẵng 2 ngày", en: "Da Nang in 2 days" },
    duration: { vi: "2 ngày 1 đêm", en: "2 days, 1 night" },
    nights: 1,
    image: { src: img.dragonBridge, alt: { vi: "Cầu Rồng", en: "Dragon Bridge" } },
    includes: [
      { vi: "1 đêm Phòng Đôi Tiêu Chuẩn", en: "1 night Standard Double" },
      { vi: "Xe tay ga 2 ngày", en: "Scooter for 2 days" },
      { vi: "Lịch trình gợi ý chi tiết", en: "Detailed self-guided plan" },
    ],
    itinerary: [
      { vi: "Ngày 1: Linh Ứng, Sơn Trà, Cầu Rồng", en: "Day 1: Linh Ung, Son Tra, Dragon Bridge" },
      { vi: "Ngày 2: Ngũ Hành Sơn, Mỹ Khê", en: "Day 2: Marble Mountains, My Khe" },
    ],
    pricePerGuest: 450000,
  },
  {
    id: "danang-3d",
    name: { vi: "Đà Nẵng – Hội An 3 ngày", en: "Da Nang – Hoi An in 3 days" },
    duration: { vi: "3 ngày 2 đêm", en: "3 days, 2 nights" },
    nights: 2,
    image: { src: img.hoiAnLanterns, alt: { vi: "Đèn lồng Hội An", en: "Hoi An lanterns" } },
    includes: [
      { vi: "2 đêm Phòng Đôi Deluxe", en: "2 nights Deluxe Double" },
      { vi: "Xe tay ga 3 ngày", en: "Scooter for 3 days" },
      { vi: "Vé cáp treo Bà Nà Hills", en: "Ba Na Hills cable car ticket" },
    ],
    itinerary: [
      { vi: "Ngày 1: Sơn Trà, Linh Ứng, Mỹ Khê", en: "Day 1: Son Tra, Linh Ung, My Khe" },
      { vi: "Ngày 2: Bà Nà Hills", en: "Day 2: Ba Na Hills" },
      { vi: "Ngày 3: Ngũ Hành Sơn, phố cổ Hội An", en: "Day 3: Marble Mountains, Hoi An Ancient Town" },
    ],
    pricePerGuest: 1890000,
  },
];

export const getCombo = (id: string) => combos.find((c) => c.id === id);
