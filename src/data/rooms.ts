import type { Room } from "@/types";
import { img } from "./images";

/**
 * MOCK ROOM DATA — REPLACE BEFORE PRODUCTION.
 * Names, sizes and reference prices are placeholders. The server recalculates
 * every estimate from this file (see src/features/booking/pricing.ts).
 */
export const rooms: Room[] = [
  {
    id: "superior-double",
    name: { vi: "Superior Double", en: "Superior Double" },
    summary: { vi: "Gọn gàng, ấm cúng cho cặp đôi", en: "Cosy and calm, made for two" },
    description: {
      vi: "Căn phòng ấm áp với giường đôi êm ái, ánh sáng tự nhiên và không gian yên tĩnh — lựa chọn hợp lý cho chuyến đi ngắn ngày khám phá Đà Nẵng.",
      en: "A warm room with a comfortable double bed, natural light and a quiet atmosphere — a sensible base for a short Da Nang getaway.",
    },
    size: 22,
    bed: { vi: "1 giường đôi", en: "1 double bed" },
    maxGuests: 2,
    view: { vi: "Hướng phố", en: "Street view" },
    amenities: [
      { vi: "Điều hòa", en: "Air conditioning" },
      { vi: "Wi-Fi", en: "Wi-Fi" },
      { vi: "Smart TV", en: "Smart TV" },
      { vi: "Phòng tắm riêng", en: "Private bathroom" },
    ],
    pricePerNight: 400000,
    images: [
      { src: img.roomWhite, alt: { vi: "Phòng Superior Double", en: "Superior Double room" } },
      { src: img.roomLinen, alt: { vi: "Giường đôi trải ga trắng", en: "Double bed with white linen" } },
      { src: img.roomSunlight, alt: { vi: "Ánh nắng qua rèm cửa", en: "Sunlight through sheer curtains" } },
    ],
  },
  {
    id: "deluxe-double",
    name: { vi: "Deluxe Double", en: "Deluxe Double" },
    summary: { vi: "Rộng rãi, tinh tế, nhiều ánh sáng", en: "Spacious, refined and bright" },
    description: {
      vi: "Không gian rộng hơn với nội thất gỗ ấm, cửa sổ lớn và góc thư giãn riêng. Phù hợp cho kỳ nghỉ dài ngày hoặc công tác.",
      en: "More space, warm wooden furnishings, a large window and a quiet reading corner. Ideal for longer stays or business trips.",
    },
    size: 28,
    bed: { vi: "1 giường King", en: "1 king bed" },
    maxGuests: 2,
    view: { vi: "Cửa sổ lớn", en: "Large window" },
    amenities: [
      { vi: "Điều hòa", en: "Air conditioning" },
      { vi: "Wi-Fi", en: "Wi-Fi" },
      { vi: "Smart TV", en: "Smart TV" },
      { vi: "Bàn làm việc", en: "Work desk" },
      { vi: "Tủ lạnh mini", en: "Mini fridge" },
    ],
    pricePerNight: 550000,
    images: [
      { src: img.roomWood, alt: { vi: "Phòng Deluxe Double", en: "Deluxe Double room" } },
      { src: img.roomGarden, alt: { vi: "Giường gỗ và gối xanh", en: "Wooden bed with teal pillows" } },
      { src: img.roomMarble, alt: { vi: "Tường đá cẩm thạch", en: "Marble accent wall" } },
    ],
  },
  {
    id: "deluxe-twin",
    name: { vi: "Deluxe Twin", en: "Deluxe Twin" },
    summary: { vi: "Hai giường đơn cho bạn bè, đồng nghiệp", en: "Two beds for friends or colleagues" },
    description: {
      vi: "Hai giường đơn thoải mái, bố trí thông minh, phù hợp cho bạn bè hoặc đồng nghiệp đi cùng nhau.",
      en: "Two comfortable single beds in a smart layout — perfect for friends or colleagues travelling together.",
    },
    size: 26,
    bed: { vi: "2 giường đơn", en: "2 single beds" },
    maxGuests: 2,
    view: { vi: "Hướng phố", en: "Street view" },
    amenities: [
      { vi: "Điều hòa", en: "Air conditioning" },
      { vi: "Wi-Fi", en: "Wi-Fi" },
      { vi: "Smart TV", en: "Smart TV" },
      { vi: "Phòng tắm riêng", en: "Private bathroom" },
    ],
    pricePerNight: 500000,
    images: [
      { src: img.roomGray, alt: { vi: "Phòng Deluxe Twin", en: "Deluxe Twin room" } },
      { src: img.roomLinen2, alt: { vi: "Ga giường trắng", en: "Crisp white linen" } },
    ],
  },
  {
    id: "family-suite",
    name: { vi: "Family Room", en: "Family Room" },
    summary: { vi: "Không gian rộng cho cả gia đình", en: "Room for the whole family" },
    description: {
      vi: "Phòng rộng với giường lớn và giường phụ, góc sofa sinh hoạt chung — để cả gia đình nghỉ ngơi trọn vẹn sau một ngày dài khám phá.",
      en: "A generous room with a large bed, an extra bed and a lounge corner — so the whole family can unwind after a full day out.",
    },
    size: 36,
    bed: { vi: "1 giường King + 1 giường đơn", en: "1 king + 1 single bed" },
    maxGuests: 4,
    view: { vi: "Cửa sổ lớn", en: "Large window" },
    amenities: [
      { vi: "Điều hòa", en: "Air conditioning" },
      { vi: "Wi-Fi", en: "Wi-Fi" },
      { vi: "Smart TV", en: "Smart TV" },
      { vi: "Sofa", en: "Sofa" },
      { vi: "Tủ lạnh mini", en: "Mini fridge" },
    ],
    pricePerNight: 800000,
    images: [
      { src: img.roomLiving, alt: { vi: "Family Room", en: "Family Room" } },
      { src: img.roomSofa, alt: { vi: "Góc sofa trong phòng", en: "Sofa corner" } },
      { src: img.roomGarden, alt: { vi: "Giường lớn", en: "Large bed" } },
    ],
  },
];

export const getRoom = (id: string) => rooms.find((r) => r.id === id);
