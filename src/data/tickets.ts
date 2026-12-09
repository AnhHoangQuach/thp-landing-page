import type { TicketPackage } from "@/types";
import { img } from "./images";

/**
 * REFERENCE PRICES ONLY — VERIFY WITH SUN WORLD BÀ NÀ HILLS BEFORE PUBLISHING.
 * Public 2026 listings quote ~1.000.000 VNĐ for an adult cable-car ticket and
 * ~1.000.000+ for cable car + lunch buffet combos; child prices depend on height.
 * Update every number here from the official price list before going live.
 */
export const ticketPackages: TicketPackage[] = [
  {
    id: "cable-car",
    name: { vi: "Vé cáp treo khứ hồi", en: "Return cable car ticket" },
    tagline: { vi: "Trọn vẹn khu du lịch trên đỉnh Núi Chúa", en: "The full mountaintop experience" },
    image: { src: img.cableCar, alt: { vi: "Cáp treo Bà Nà Hills", en: "Ba Na Hills cable car" } },
    includes: [
      { vi: "Cáp treo khứ hồi", en: "Return cable car" },
      { vi: "Cầu Vàng & Làng Pháp", en: "Golden Bridge & French Village" },
      { vi: "Fantasy Park (phần lớn trò chơi)", en: "Fantasy Park (most rides)" },
    ],
    conditions: [
      { vi: "Trẻ em cao 1m – 1m4 áp dụng giá trẻ em", en: "Child price for 1m – 1.4m in height" },
      { vi: "Dưới 1m miễn phí vé", en: "Free under 1m" },
      { vi: "Vé có giá trị trong ngày tham quan đã chọn", en: "Valid on the selected visit date only" },
    ],
    adultPrice: 1000000,
    childPrice: 800000,
  },
  {
    id: "cable-car-buffet",
    name: { vi: "Cáp treo + Buffet trưa", en: "Cable car + lunch buffet" },
    tagline: { vi: "Tiết kiệm hơn khi mua kèm bữa trưa", en: "Save when you add lunch" },
    image: { src: img.banaCastle, alt: { vi: "Làng Pháp Bà Nà", en: "French Village at Ba Na" } },
    includes: [
      { vi: "Cáp treo khứ hồi", en: "Return cable car" },
      { vi: "Buffet trưa tại nhà hàng trên đỉnh", en: "Lunch buffet on the summit" },
      { vi: "Cầu Vàng, Làng Pháp, Fantasy Park", en: "Golden Bridge, French Village, Fantasy Park" },
    ],
    conditions: [
      { vi: "Trẻ em cao 1m – 1m4 áp dụng giá trẻ em", en: "Child price for 1m – 1.4m in height" },
      { vi: "Buffet phục vụ theo khung giờ trưa", en: "Buffet served during lunch hours" },
    ],
    adultPrice: 1350000,
    childPrice: 1050000,
  },
  {
    id: "cable-car-buffet-transfer",
    name: { vi: "Trọn gói + Xe đưa đón", en: "All-in + hotel transfer" },
    tagline: { vi: "Đón tận khách sạn, không lo đường xá", en: "Picked up from the hotel, no stress" },
    image: { src: img.goldenBridgeHands, alt: { vi: "Cầu Vàng", en: "Golden Bridge" } },
    includes: [
      { vi: "Xe đưa đón khứ hồi từ khách sạn", en: "Return hotel transfer" },
      { vi: "Cáp treo khứ hồi", en: "Return cable car" },
      { vi: "Buffet trưa", en: "Lunch buffet" },
    ],
    conditions: [
      { vi: "Giờ đón dự kiến 7:30 – 8:00", en: "Pickup around 7:30 – 8:00" },
      { vi: "Trẻ em cao 1m – 1m4 áp dụng giá trẻ em", en: "Child price for 1m – 1.4m in height" },
    ],
    adultPrice: 1550000,
    childPrice: 1200000,
  },
];

export const getTicketPackage = (id: string) => ticketPackages.find((t) => t.id === id);
