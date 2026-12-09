import type { Room } from "@/types";
import { hotelGallery, hotelPhoto, type HotelPhotoId } from "./hotel-photos";

const photos = (ids: readonly HotelPhotoId[], vi: string, en: string) =>
  ids.map((id, i) => ({ src: hotelPhoto(id), alt: { vi: `${vi} — ảnh ${i + 1}`, en: `${en} — photo ${i + 1}` } }));

/**
 * Photos are the hotel's own (see hotel-photos.ts), grouped by room style.
 * Room-wide facilities (air-con, Wi-Fi, flat-screen TV, desk, wardrobe, private
 * bathroom) are confirmed by the Booking.com listing.
 *
 * STILL TO CONFIRM WITH THE HOTEL: official room names, sizes (m²) and the
 * reference prices — marked MOCK. The server recalculates every estimate from
 * this file (see src/features/booking/pricing.ts).
 */
const roomAmenities = [
  { vi: "Điều hòa", en: "Air conditioning" },
  { vi: "Wi-Fi miễn phí", en: "Free Wi-Fi" },
  { vi: "TV màn hình phẳng", en: "Flat-screen TV" },
  { vi: "Bàn làm việc", en: "Desk" },
  { vi: "Tủ quần áo", en: "Wardrobe" },
  { vi: "Phòng tắm riêng", en: "Private bathroom" },
];

export const rooms: Room[] = [
  {
    id: "superior-double",
    name: { vi: "Phòng Đôi Tiêu Chuẩn", en: "Standard Double Room" },
    summary: { vi: "Ấm cúng, gọn gàng cho cặp đôi", en: "Cosy and tidy, made for two" },
    description: {
      vi: "Giường đôi êm với ga trắng, tường ốp gỗ và tranh trang trí — không gian yên tĩnh để nghỉ ngơi sau một ngày khám phá Đà Nẵng.",
      en: "A comfortable double bed with crisp linen, wood-panelled walls and artwork — a quiet base after a day exploring Da Nang.",
    },
    size: 20, // MOCK — confirm with the hotel
    bed: { vi: "1 giường đôi", en: "1 double bed" },
    maxGuests: 2,
    view: { vi: "Cửa sổ", en: "Window" },
    amenities: roomAmenities,
    pricePerNight: 400000, // MOCK
    images: photos(hotelGallery.standardDouble, "Phòng Đôi Tiêu Chuẩn", "Standard Double Room"),
  },
  {
    id: "deluxe-double",
    name: { vi: "Phòng Đôi Deluxe", en: "Deluxe Double Room" },
    summary: { vi: "Rộng hơn, đầu giường tranh nghệ thuật", en: "More space, artwork headboard" },
    description: {
      vi: "Không gian rộng rãi với đầu giường tranh thủy mặc, ánh đèn ấm và phòng tắm hiện đại có bồn rửa đá — phù hợp cho kỳ nghỉ dài ngày hoặc công tác.",
      en: "A roomier layout with an ink-painting headboard, warm lighting and a modern bathroom with a vessel basin — ideal for longer stays or business trips.",
    },
    size: 25, // MOCK
    bed: { vi: "1 giường đôi lớn", en: "1 large double bed" },
    maxGuests: 2,
    view: { vi: "Cửa sổ", en: "Window" },
    amenities: roomAmenities,
    pricePerNight: 500000, // MOCK
    images: photos(hotelGallery.deluxeDouble, "Phòng Đôi Deluxe", "Deluxe Double Room"),
  },
  {
    id: "deluxe-twin",
    name: { vi: "Phòng Hai Giường", en: "Twin Room" },
    summary: { vi: "Hai giường cho bạn bè, đồng nghiệp", en: "Two beds for friends or colleagues" },
    description: {
      vi: "Hai giường riêng biệt, tường gỗ ấm và bàn làm việc — thoải mái cho bạn bè hoặc đồng nghiệp đi cùng nhau.",
      en: "Two separate beds, warm timber walls and a desk — comfortable for friends or colleagues travelling together.",
    },
    size: 25, // MOCK
    bed: { vi: "2 giường", en: "2 beds" },
    maxGuests: 3,
    view: { vi: "Cửa sổ", en: "Window" },
    amenities: roomAmenities,
    pricePerNight: 550000, // MOCK
    images: photos(hotelGallery.twin, "Phòng Hai Giường", "Twin Room"),
  },
  {
    id: "family-suite",
    name: { vi: "Phòng Gia Đình", en: "Family Room" },
    summary: { vi: "Hai giường lớn, trần trang trí, nhiều ánh sáng", en: "Two large beds, ornate ceiling, bright" },
    description: {
      vi: "Phòng rộng với hai giường lớn, trần gỗ chạm khắc, cửa sổ lớn và phòng tắm riêng — để cả gia đình nghỉ ngơi trọn vẹn. Khách sạn không có giường phụ hay nôi em bé.",
      en: "A generous room with two large beds, a carved timber ceiling, big windows and a private bathroom. Please note the hotel has no extra beds or cots.",
    },
    size: 32, // MOCK
    bed: { vi: "2 giường đôi lớn", en: "2 large double beds" },
    maxGuests: 4,
    view: { vi: "Cửa sổ lớn", en: "Large windows" },
    amenities: roomAmenities,
    pricePerNight: 750000, // MOCK
    images: photos(hotelGallery.family, "Phòng Gia Đình", "Family Room"),
  },
];

export const getRoom = (id: string) => rooms.find((r) => r.id === id);
