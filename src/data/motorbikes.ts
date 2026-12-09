import type { LocalizedText, Motorbike, VehicleCategory } from "@/types";
import { img } from "./images";

/**
 * REFERENCE PRICES — confirm with the hotel before launch.
 * Daily rates follow what Da Nang rental shops published in 2026 (checked Dec 2026):
 *   manual 80–120k, scooter 120–175k (premium 155cc 200–250k), clutch 150–200k, electric 150–200k.
 *   Sources: mia.vn/cam-nang-du-lich/cho-thue-xe-may-da-nang-15261,
 *   sunparadiseland.com (Đà Nẵng rental guides, Aug 2026), vinpearl.com Da Nang rental guide.
 * Which models the hotel actually has is NOT confirmed (MOCK fleet).
 * Vehicle photos are generic street scenes, not the actual bikes.
 */
const commonConditions: LocalizedText[] = [
  { vi: "Xuất trình CCCD/Hộ chiếu khi nhận xe", en: "Show your ID card or passport at pickup" },
  { vi: "Bằng lái phù hợp loại xe", en: "A licence valid for the vehicle class" },
  { vi: "Đã gồm 2 mũ bảo hiểm", en: "Two helmets included" },
];
const clutchConditions: LocalizedText[] = [...commonConditions, { vi: "Yêu cầu kinh nghiệm lái côn tay", en: "Manual-clutch experience required" }];
const electricConditions: LocalizedText[] = [
  ...commonConditions,
  { vi: "Pin được sạc đầy khi giao xe", en: "Battery fully charged at handover" },
  { vi: "Sạc miễn phí tại khách sạn", en: "Free charging at the hotel" },
];

export const vehicleCategories: { id: VehicleCategory; label: LocalizedText; hint: LocalizedText }[] = [
  { id: "manual", label: { vi: "Xe số", en: "Semi-automatic" }, hint: { vi: "Tiết kiệm, bền bỉ", en: "Economical and tough" } },
  { id: "scooter", label: { vi: "Xe ga", en: "Scooter" }, hint: { vi: "Dễ lái, cốp rộng", en: "Easy to ride, big storage" } },
  { id: "electric", label: { vi: "Xe điện", en: "Electric" }, hint: { vi: "Êm, không xăng", en: "Quiet, no fuel" } },
  { id: "clutch", label: { vi: "Xe côn tay", en: "Manual clutch" }, hint: { vi: "Cho người đã quen côn", en: "For experienced riders" } },
];

type BikeSeed = Omit<Motorbike, "conditions" | "transmission"> & { conditions?: LocalizedText[] };
const T = {
  manual: { vi: "Xe số 4 cấp", en: "4-speed semi-auto" },
  scooter: { vi: "Tay ga tự động", en: "Automatic" },
  clutch: { vi: "Côn tay 6 cấp", en: "6-speed manual clutch" },
  electric: { vi: "Điện, tự động", en: "Electric, automatic" },
} satisfies Record<VehicleCategory, LocalizedText>;
const bike = (b: BikeSeed): Motorbike => ({
  ...b,
  transmission: T[b.category],
  conditions: b.conditions ?? (b.category === "clutch" ? clutchConditions : b.category === "electric" ? electricConditions : commonConditions),
});

export const motorbikes: Motorbike[] = [
  // Xe số
  bike({
    id: "honda-wave-alpha",
    model: "Honda Wave Alpha",
    category: "manual",
    engine: "110cc",
    pricePerDay: 100000,
    description: {
      vi: "Bền bỉ, tiết kiệm xăng, dễ lái — người bạn đồng hành quen thuộc trên mọi cung đường.",
      en: "Reliable, fuel-efficient and easy to ride — the classic Vietnamese companion.",
    },
    image: { src: img.scooterRoad, alt: { vi: "Xe số trên phố", en: "Motorbike on the street" } },
  }),
  bike({
    id: "yamaha-sirius",
    model: "Yamaha Sirius",
    category: "manual",
    engine: "110cc",
    pricePerDay: 110000,
    description: {
      vi: "Nhẹ, linh hoạt, phù hợp dạo phố và chạy đường đèo Sơn Trà.",
      en: "Light and nimble — great for the city and the Son Tra pass.",
    },
    image: { src: img.scooterMan, alt: { vi: "Người lái xe máy", en: "Rider on a motorbike" } },
  }),
  bike({
    id: "honda-future",
    model: "Honda Future 125",
    category: "manual",
    engine: "125cc",
    pricePerDay: 120000,
    description: {
      vi: "Xe số cỡ lớn, yên rộng và êm, đi hai người thoải mái trên đường dài.",
      en: "A larger semi-auto with a wide, smooth seat — comfortable two-up on longer rides.",
    },
    image: { src: img.scooterAlley, alt: { vi: "Xe số trong hẻm", en: "Motorbike in an alley" } },
  }),
  // Xe ga
  bike({
    id: "honda-vision",
    model: "Honda Vision",
    category: "scooter",
    engine: "110cc",
    pricePerDay: 150000,
    description: {
      vi: "Thon gọn, cốp rộng, dễ điều khiển — lựa chọn số một cho người mới.",
      en: "Compact, roomy storage and effortless handling — perfect for first-timers.",
    },
    image: { src: img.scooterStreet, alt: { vi: "Xe tay ga trên phố", en: "Scooter on a sunny street" } },
  }),
  bike({
    id: "honda-lead",
    model: "Honda Lead",
    category: "scooter",
    engine: "125cc",
    pricePerDay: 160000,
    description: {
      vi: "Yên rộng, cốp lớn — thoải mái cho hai người và hành lý nhỏ.",
      en: "Wide seat and big storage — comfortable for two with light luggage.",
    },
    image: { src: img.scooterAlley, alt: { vi: "Xe tay ga trong hẻm", en: "Scooter in an alley" } },
  }),
  bike({
    id: "honda-air-blade",
    model: "Honda Air Blade",
    category: "scooter",
    engine: "125cc",
    pricePerDay: 160000,
    description: {
      vi: "Mạnh mẽ, êm ái, phù hợp cho chuyến đi Hội An hoặc Bà Nà.",
      en: "Smooth and powerful — comfortable for a day trip to Hoi An or Ba Na.",
    },
    image: { src: img.scooterCouple, alt: { vi: "Cặp đôi đi xe tay ga", en: "Couple on a scooter" } },
  }),
  bike({
    id: "yamaha-nvx",
    model: "Yamaha NVX 155",
    category: "scooter",
    engine: "155cc",
    pricePerDay: 220000,
    description: {
      vi: "Tay ga thể thao, máy khỏe, lên dốc Bà Nà hay đèo Hải Vân nhẹ nhàng.",
      en: "Sporty, punchy scooter — climbs to Ba Na or the Hai Van Pass with ease.",
    },
    image: { src: img.scooterRider, alt: { vi: "Xe tay ga thể thao", en: "Sport scooter" } },
  }),
  bike({
    id: "honda-pcx",
    model: "Honda PCX 160",
    category: "scooter",
    engine: "160cc",
    pricePerDay: 250000,
    description: {
      vi: "Tay ga cao cấp, tư thế ngồi thư thái, ổn định cho hành trình dài hai người.",
      en: "Premium scooter with a relaxed riding position — stable for long rides two-up.",
    },
    image: { src: img.scooterCouple, alt: { vi: "Xe tay ga cao cấp", en: "Premium scooter" } },
  }),
  // Xe điện
  bike({
    id: "vinfast-evo200",
    model: "VinFast Evo200",
    category: "electric",
    engine: "electric",
    pricePerDay: 150000,
    description: {
      vi: "Gọn nhẹ, êm ái, quãng đường mỗi lần sạc dài — đủ dạo phố và ra biển cả ngày.",
      en: "Light and quiet with a long range per charge — enough for a full day around town and the beach.",
    },
    image: { src: img.scooterStreet, alt: { vi: "Xe máy điện trên phố", en: "Electric scooter on the street" } },
  }),
  bike({
    id: "vinfast-feliz",
    model: "VinFast Feliz S",
    category: "electric",
    engine: "electric",
    pricePerDay: 180000,
    description: {
      vi: "Thiết kế thanh lịch, yên rộng, chạy êm không tiếng ồn trên đường ven biển.",
      en: "Elegant design and a wide seat — silent cruising along the coast road.",
    },
    image: { src: img.scooterAlley, alt: { vi: "Xe máy điện", en: "Electric scooter" } },
  }),
  bike({
    id: "vinfast-klara",
    model: "VinFast Klara S",
    category: "electric",
    engine: "electric",
    pricePerDay: 200000,
    description: {
      vi: "Dáng cổ điển, khung chắc chắn, phù hợp đi hai người quanh trung tâm thành phố.",
      en: "Classic styling and a sturdy frame — comfortable for two around the city centre.",
    },
    image: { src: img.scooterCouple, alt: { vi: "Xe máy điện dáng cổ điển", en: "Classic-style electric scooter" } },
  }),
  // Xe côn tay
  bike({
    id: "yamaha-exciter",
    model: "Yamaha Exciter 155",
    category: "clutch",
    engine: "155cc",
    pricePerDay: 200000,
    description: {
      vi: "Thể thao, bốc, dành cho người đã quen côn tay muốn chinh phục đèo Hải Vân.",
      en: "Sporty and punchy — for experienced riders heading over the Hai Van Pass.",
    },
    image: { src: img.scooterRider, alt: { vi: "Xe côn tay", en: "Manual motorbike" } },
  }),
  bike({
    id: "honda-winner-x",
    model: "Honda Winner X",
    category: "clutch",
    engine: "150cc",
    pricePerDay: 200000,
    description: {
      vi: "Tư thế lái thoải mái, ổn định trên đường dài ven biển.",
      en: "Comfortable riding position and stable on long coastal roads.",
    },
    image: { src: img.scooterRoad, alt: { vi: "Xe côn tay trên đường", en: "Manual motorbike on the road" } },
  }),
];

export const getMotorbike = (id: string) => motorbikes.find((m) => m.id === id);

/** Lowest daily price in a category ("from" price for filter chips). */
export const fromPriceByCategory = (category: VehicleCategory) =>
  Math.min(...motorbikes.filter((m) => m.category === category).map((m) => m.pricePerDay));
