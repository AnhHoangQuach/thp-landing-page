import type { LocalizedText, Motorbike, VehicleCategory } from "@/types";
import { img } from "./images";

/**
 * MOCK FLEET & PRICES — REPLACE BEFORE PRODUCTION.
 * Vehicle photos are generic street scenes, not the actual bikes.
 */
const commonConditions: LocalizedText[] = [
  { vi: "Xuất trình CCCD/Hộ chiếu khi nhận xe", en: "Show your ID card or passport at pickup" },
  { vi: "Bằng lái phù hợp loại xe", en: "A licence valid for the vehicle class" },
  { vi: "Đã gồm 2 mũ bảo hiểm", en: "Two helmets included" },
];

export const vehicleCategories: { id: VehicleCategory; label: LocalizedText }[] = [
  { id: "manual", label: { vi: "Xe số", en: "Semi-automatic" } },
  { id: "scooter", label: { vi: "Xe tay ga", en: "Scooter" } },
  { id: "clutch", label: { vi: "Xe côn tay", en: "Manual clutch" } },
];

export const motorbikes: Motorbike[] = [
  {
    id: "honda-wave-alpha",
    model: "Honda Wave Alpha",
    category: "manual",
    transmission: { vi: "Xe số 4 cấp", en: "4-speed semi-auto" },
    engine: "110cc",
    pricePerDay: 120000,
    description: {
      vi: "Bền bỉ, tiết kiệm xăng, dễ lái — người bạn đồng hành quen thuộc trên mọi cung đường.",
      en: "Reliable, fuel-efficient and easy to ride — the classic Vietnamese companion.",
    },
    conditions: commonConditions,
    image: { src: img.scooterRoad, alt: { vi: "Xe số trên phố", en: "Motorbike on the street" } },
  },
  {
    id: "yamaha-sirius",
    model: "Yamaha Sirius",
    category: "manual",
    transmission: { vi: "Xe số 4 cấp", en: "4-speed semi-auto" },
    engine: "110cc",
    pricePerDay: 130000,
    description: {
      vi: "Nhẹ, linh hoạt, phù hợp dạo phố và chạy đường đèo Sơn Trà.",
      en: "Light and nimble — great for the city and the Son Tra pass.",
    },
    conditions: commonConditions,
    image: { src: img.scooterMan, alt: { vi: "Người lái xe máy", en: "Rider on a motorbike" } },
  },
  {
    id: "honda-vision",
    model: "Honda Vision",
    category: "scooter",
    transmission: { vi: "Tay ga tự động", en: "Automatic" },
    engine: "110cc",
    pricePerDay: 150000,
    description: {
      vi: "Thon gọn, cốp rộng, dễ điều khiển — lựa chọn số một cho người mới.",
      en: "Compact, roomy storage and effortless handling — perfect for first-timers.",
    },
    conditions: commonConditions,
    image: { src: img.scooterStreet, alt: { vi: "Xe tay ga trên phố", en: "Scooter on a sunny street" } },
  },
  {
    id: "honda-air-blade",
    model: "Honda Air Blade",
    category: "scooter",
    transmission: { vi: "Tay ga tự động", en: "Automatic" },
    engine: "125cc",
    pricePerDay: 180000,
    description: {
      vi: "Mạnh mẽ, êm ái, phù hợp cho chuyến đi Hội An hoặc Bà Nà.",
      en: "Smooth and powerful — comfortable for a day trip to Hoi An or Ba Na.",
    },
    conditions: commonConditions,
    image: { src: img.scooterCouple, alt: { vi: "Cặp đôi đi xe tay ga", en: "Couple on a scooter" } },
  },
  {
    id: "honda-lead",
    model: "Honda Lead",
    category: "scooter",
    transmission: { vi: "Tay ga tự động", en: "Automatic" },
    engine: "125cc",
    pricePerDay: 200000,
    description: {
      vi: "Yên rộng, cốp lớn — thoải mái cho hai người và hành lý nhỏ.",
      en: "Wide seat and big storage — comfortable for two with light luggage.",
    },
    conditions: commonConditions,
    image: { src: img.scooterAlley, alt: { vi: "Xe máy trong hẻm", en: "Motorbike in an alley" } },
  },
  {
    id: "yamaha-exciter",
    model: "Yamaha Exciter 155",
    category: "clutch",
    transmission: { vi: "Côn tay 6 cấp", en: "6-speed manual clutch" },
    engine: "155cc",
    pricePerDay: 250000,
    description: {
      vi: "Thể thao, bốc, dành cho người đã quen côn tay muốn chinh phục đèo Hải Vân.",
      en: "Sporty and punchy — for experienced riders heading over the Hai Van Pass.",
    },
    conditions: [...commonConditions, { vi: "Yêu cầu kinh nghiệm lái côn tay", en: "Manual-clutch experience required" }],
    image: { src: img.scooterRider, alt: { vi: "Xe côn tay", en: "Manual motorbike" } },
  },
  {
    id: "honda-winner-x",
    model: "Honda Winner X",
    category: "clutch",
    transmission: { vi: "Côn tay 6 cấp", en: "6-speed manual clutch" },
    engine: "150cc",
    pricePerDay: 250000,
    description: {
      vi: "Tư thế lái thoải mái, ổn định trên đường dài ven biển.",
      en: "Comfortable riding position and stable on long coastal roads.",
    },
    conditions: [...commonConditions, { vi: "Yêu cầu kinh nghiệm lái côn tay", en: "Manual-clutch experience required" }],
    image: { src: img.scooterRoad, alt: { vi: "Xe côn tay trên đường", en: "Manual motorbike on the road" } },
  },
];

export const getMotorbike = (id: string) => motorbikes.find((m) => m.id === id);
