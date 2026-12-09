import type { LocalizedText } from "@/types";

/**
 * Facts below come from the hotel's Booking.com listing (checked 2026-12-10):
 * https://www.booking.com/hotel/vn/thien-han-phat-cam-le.vi.html
 * Distances are Booking.com / OpenStreetMap estimates of the shortest route.
 */
export const hotelFacts = {
  stars: 3,
  checkIn: "14:00",
  checkOut: "12:00",
  minCheckInAge: 18,
};

export const amenities: { icon: string; label: LocalizedText }[] = [
  { icon: "wifi", label: { vi: "Wi-Fi miễn phí", en: "Free Wi-Fi" } },
  { icon: "parking", label: { vi: "Chỗ đỗ xe riêng miễn phí", en: "Free private parking" } },
  { icon: "snowflake", label: { vi: "Phòng có điều hòa", en: "Air-conditioned rooms" } },
  { icon: "concierge", label: { vi: "Dịch vụ phòng", en: "Room service" } },
  { icon: "luggage", label: { vi: "Phòng giữ hành lý", en: "Luggage storage" } },
  { icon: "family", label: { vi: "Phòng gia đình", en: "Family rooms" } },
  { icon: "nosmoking", label: { vi: "Phòng không hút thuốc", en: "Non-smoking rooms" } },
  { icon: "tv", label: { vi: "TV màn hình phẳng, bàn làm việc", en: "Flat-screen TV & desk" } },
  { icon: "bath", label: { vi: "Phòng tắm riêng", en: "Private bathroom" } },
];

export const houseRules: LocalizedText[] = [
  { vi: "Nhận phòng từ 14:00, trả phòng trước 12:00", en: "Check-in from 14:00, check-out by 12:00" },
  { vi: "Xuất trình giấy tờ tùy thân có ảnh khi nhận phòng", en: "Photo ID required at check-in" },
  { vi: "Trẻ từ 7 tuổi tính như người lớn · không có giường phụ", en: "Children 7+ count as adults · no extra beds" },
  { vi: "Không mang theo vật nuôi · không tổ chức tiệc", en: "No pets · no parties" },
];

export type NearbyCategory = "transport" | "landmark" | "beach" | "family";

/** Where the hotel sits relative to what guests care about. */
export const nearby: { label: LocalizedText; distance: string; category: NearbyCategory; highlight?: boolean }[] = [
  { label: { vi: "Sân bay Quốc tế Đà Nẵng", en: "Da Nang International Airport" }, distance: "6 km", category: "transport", highlight: true },
  { label: { vi: "Trung tâm thành phố", en: "City centre" }, distance: "4,7 km", category: "transport", highlight: true },
  { label: { vi: "Cầu Rồng", en: "Dragon Bridge" }, distance: "5 km", category: "landmark", highlight: true },
  { label: { vi: "Biển Mỹ Khê", en: "My Khe Beach" }, distance: "6 km", category: "beach", highlight: true },
  { label: { vi: "Ngũ Hành Sơn", en: "Marble Mountains" }, distance: "6 km", category: "landmark" },
  { label: { vi: "Cầu sông Hàn", en: "Han River Bridge" }, distance: "6 km", category: "landmark" },
  { label: { vi: "Cầu Trần Thị Lý", en: "Tran Thi Ly Bridge" }, distance: "4,5 km", category: "landmark" },
  { label: { vi: "Bảo tàng Điêu khắc Chăm", en: "Museum of Cham Sculpture" }, distance: "5 km", category: "landmark" },
  { label: { vi: "Asia Park (Sun World)", en: "Asia Park (Sun World)" }, distance: "3,1 km", category: "family" },
  { label: { vi: "Lotte Mart", en: "Lotte Mart" }, distance: "3 km", category: "family" },
  { label: { vi: "Biển Bắc Mỹ An", en: "Bac My An Beach" }, distance: "5 km", category: "beach" },
  { label: { vi: "Biển Non Nước", en: "Non Nuoc Beach" }, distance: "7 km", category: "beach" },
];
