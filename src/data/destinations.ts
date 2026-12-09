import type { Destination } from "@/types";
import { img } from "./images";

/** Distances are approximate from the hotel — verify before launch. */
export const destinations: Destination[] = [
  {
    id: "my-khe",
    name: { vi: "Biển Mỹ Khê", en: "My Khe Beach" },
    kicker: { vi: "Biển", en: "Beach" },
    description: {
      vi: "Bãi cát trắng dài, nước trong xanh — nơi đón bình minh đẹp nhất thành phố.",
      en: "A long ribbon of white sand and clear water — the city's best sunrise.",
    },
    distance: { vi: "~6 km", en: "~6 km" },
    image: { src: img.myKhe, alt: { vi: "Biển Mỹ Khê", en: "My Khe Beach" } },
  },
  {
    id: "dragon-bridge",
    name: { vi: "Cầu Rồng", en: "Dragon Bridge" },
    kicker: { vi: "Biểu tượng", en: "Icon" },
    description: {
      vi: "Rồng thép vươn qua sông Hàn, phun lửa và nước vào tối cuối tuần.",
      en: "A steel dragon over the Han River that breathes fire and water on weekend nights.",
    },
    distance: { vi: "~5 km", en: "~5 km" },
    image: { src: img.dragonBridge, alt: { vi: "Cầu Rồng", en: "Dragon Bridge" } },
  },
  {
    id: "ba-na",
    name: { vi: "Bà Nà Hills", en: "Ba Na Hills" },
    kicker: { vi: "Trên mây", en: "Above the clouds" },
    description: {
      vi: "Cầu Vàng giữa mây trời, Làng Pháp cổ kính và tuyến cáp treo kỷ lục.",
      en: "The Golden Bridge in the clouds, a French village and a record-breaking cable car.",
    },
    distance: { vi: "~25 km", en: "~25 km" },
    image: { src: img.banaAerial, alt: { vi: "Cầu Vàng Bà Nà nhìn từ trên cao", en: "Golden Bridge from above" } },
  },
  {
    id: "son-tra",
    name: { vi: "Bán đảo Sơn Trà", en: "Son Tra Peninsula" },
    kicker: { vi: "Thiên nhiên", en: "Nature" },
    description: {
      vi: "Rừng nguyên sinh ôm biển, nơi sinh sống của loài voọc chà vá chân nâu.",
      en: "Primary forest meeting the sea, home of the red-shanked douc langur.",
    },
    distance: { vi: "~13 km", en: "~13 km" },
    image: { src: img.sonTra, alt: { vi: "Sơn Trà", en: "Son Tra" } },
  },
  {
    id: "marble-mountains",
    name: { vi: "Ngũ Hành Sơn", en: "Marble Mountains" },
    kicker: { vi: "Tâm linh", en: "Spiritual" },
    description: {
      vi: "Năm ngọn núi đá vôi với hang động, chùa chiền và tầm nhìn ra biển.",
      en: "Five limestone peaks with caves, pagodas and sea views.",
    },
    distance: { vi: "~6 km", en: "~6 km" },
    image: { src: img.marbleMountains, alt: { vi: "Ngũ Hành Sơn", en: "Marble Mountains" } },
  },
  {
    id: "hoi-an",
    name: { vi: "Phố cổ Hội An", en: "Hoi An Ancient Town" },
    kicker: { vi: "Di sản", en: "Heritage" },
    description: {
      vi: "Di sản UNESCO với phố đèn lồng, sông Hoài và những mái nhà rêu phong.",
      en: "A UNESCO town of lanterns, the Hoai River and moss-covered rooftops.",
    },
    distance: { vi: "~25 km", en: "~25 km" },
    image: { src: img.hoiAnBridge, alt: { vi: "Hội An về đêm", en: "Hoi An at night" } },
  },
  {
    id: "han-market",
    name: { vi: "Chợ Hàn", en: "Han Market" },
    kicker: { vi: "Ẩm thực", en: "Food" },
    description: {
      vi: "Khu chợ lâu đời giữa lòng thành phố — đặc sản, hải sản khô và đồ lưu niệm.",
      en: "The city's historic market — local specialties, dried seafood and souvenirs.",
    },
    distance: { vi: "~6 km", en: "~6 km" },
    image: { src: img.market, alt: { vi: "Chợ trái cây", en: "Fruit market" } },
  },
  {
    id: "linh-ung",
    name: { vi: "Chùa Linh Ứng", en: "Linh Ung Pagoda" },
    kicker: { vi: "Tâm linh", en: "Spiritual" },
    description: {
      vi: "Tượng Phật Bà cao 67m nhìn ra vịnh Đà Nẵng — yên bình và linh thiêng.",
      en: "A 67m Lady Buddha overlooking Da Nang Bay — serene and sacred.",
    },
    distance: { vi: "~14 km", en: "~14 km" },
    image: { src: img.ladyBuddha, alt: { vi: "Tượng Phật Bà Linh Ứng", en: "Lady Buddha, Linh Ung" } },
  },
];
