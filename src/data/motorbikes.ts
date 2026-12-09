import type { ImageCredit, LocalizedText, Motorbike, VehicleCategory } from "@/types";

/**
 * REFERENCE PRICES — confirm with the hotel before launch.
 * Daily rates follow what Da Nang rental shops published in 2026 (checked Dec 2026):
 *   manual 80–120k, scooter 120–175k (155cc 200–250k), clutch 150–200k, electric 150–200k.
 *   Sources: mia.vn/cam-nang-du-lich/cho-thue-xe-may-da-nang-15261,
 *   sunparadiseland.com (Đà Nẵng rental guides, Aug 2026), vinpearl.com Da Nang rental guide.
 * Which models the hotel actually has is NOT confirmed (MOCK fleet).
 *
 * PHOTOS: each photo shows the actual model, from Wikimedia Commons under the
 * licence in `credit` (attribution is rendered under the catalogue). Replace
 * with photos of the hotel's own bikes when available.
 */
export const vehicleCategories: { id: VehicleCategory; label: LocalizedText }[] = [
  { id: "manual", label: { vi: "Xe số", en: "Semi-auto" } },
  { id: "scooter", label: { vi: "Xe ga", en: "Scooter" } },
  { id: "electric", label: { vi: "Xe điện", en: "Electric" } },
  { id: "clutch", label: { vi: "Côn tay", en: "Manual" } },
];

/** Shared rental terms, shown once under the catalogue. */
export const rentalTerms: LocalizedText[] = [
  { vi: "Giao nhận xe tại khách sạn", en: "Pick-up and drop-off at the hotel" },
  { vi: "Kèm 2 mũ bảo hiểm", en: "Two helmets included" },
  { vi: "Cần CCCD/hộ chiếu và bằng lái phù hợp", en: "ID or passport and a valid licence required" },
];

/**
 * A Wikimedia Commons photo. `dir` is the two-character upload folder
 * (first two hex digits of md5 of the file name with spaces as underscores).
 */
const photo = (dir: string, file: string, author: string, license: string, alt: LocalizedText, width?: number) => {
  const name = encodeURIComponent(file.replace(/ /g, "_"));
  const root = "https://upload.wikimedia.org/wikipedia/commons";
  const credit: ImageCredit = { author, license, url: `https://commons.wikimedia.org/wiki/File:${name}` };
  const src = width ? `${root}/thumb/${dir[0]}/${dir}/${name}/${width}px-${name}` : `${root}/${dir[0]}/${dir}/${name}`;
  return { src, alt, credit };
};

export const motorbikes: Motorbike[] = [
  {
    id: "honda-wave",
    model: "Honda Wave 110",
    category: "manual",
    engine: "110cc",
    pricePerDay: 100000,
    image: photo("ac", "2022 Honda Wave 110i (Alloy).png", "Chanokchon", "CC BY-SA 4.0", { vi: "Xe Honda Wave 110", en: "Honda Wave 110" }, 960),
  },
  {
    id: "honda-future",
    model: "Honda Future 125",
    category: "manual",
    engine: "125cc",
    pricePerDay: 120000,
    image: photo("0e", "Future 125 FI.jpg", "Baoothersks", "CC BY-SA 4.0", { vi: "Xe Honda Future 125", en: "Honda Future 125" }, 960),
  },
  {
    id: "honda-vision",
    model: "Honda Vision",
    category: "scooter",
    engine: "110cc",
    pricePerDay: 150000,
    image: photo("40", "Honda-vision-2024-xe-tay-ga-pho-thong-viet-nam.jpg", "Blemo25", "CC BY-SA 4.0", { vi: "Xe Honda Vision", en: "Honda Vision" }, 960),
  },
  {
    id: "honda-lead",
    model: "Honda Lead 125",
    category: "scooter",
    engine: "125cc",
    pricePerDay: 160000,
    image: photo("4f", "2021 Honda Lead 125.jpg", "Chanokchon", "CC BY-SA 4.0", { vi: "Xe Honda Lead 125", en: "Honda Lead 125" }, 960),
  },
  {
    id: "honda-air-blade",
    model: "Honda Air Blade",
    category: "scooter",
    engine: "125cc",
    pricePerDay: 160000,
    image: photo("71", "Xe-Air-Blade-Tai-Viet-Nam.jpg", "Levanhungqb1990", "CC BY-SA 4.0", { vi: "Xe Honda Air Blade", en: "Honda Air Blade" }, 960),
  },
  {
    id: "yamaha-nvx",
    model: "Yamaha NVX 155",
    category: "scooter",
    engine: "155cc",
    pricePerDay: 220000,
    image: photo("60", "2022 Yamaha Aerox 155 ABS.jpg", "Chanokchon", "CC BY-SA 4.0", { vi: "Xe Yamaha NVX 155 (Aerox 155)", en: "Yamaha NVX 155 (Aerox 155)" }, 960),
  },
  {
    id: "vinfast-evo200",
    model: "VinFast Evo200",
    category: "electric",
    engine: "electric",
    pricePerDay: 150000,
    image: photo("a6", "Vinfast Evo200 in Pearl White.jpg", "Turtle-bienhoa", "CC BY-SA 4.0", { vi: "Xe máy điện VinFast Evo200", en: "VinFast Evo200 electric scooter" }, 960),
  },
  {
    id: "vinfast-klara",
    model: "VinFast Klara S",
    category: "electric",
    engine: "electric",
    pricePerDay: 200000,
    image: photo("6d", "Newone -VinFast Klara S red.jpg", "Newone", "CC BY-SA 4.0", { vi: "Xe máy điện VinFast Klara S", en: "VinFast Klara S electric scooter" }, 960),
  },
  {
    id: "yamaha-exciter",
    model: "Yamaha Exciter 150",
    category: "clutch",
    engine: "150cc",
    pricePerDay: 200000,
    image: photo("31", "Yamaha Y15ZR V2.jpg", "Jolt737", "CC BY-SA 4.0", { vi: "Xe Yamaha Exciter 150 (Y15ZR)", en: "Yamaha Exciter 150 (Y15ZR)" }, 960),
  },
  {
    id: "honda-winner-x",
    model: "Honda Winner X",
    category: "clutch",
    engine: "150cc",
    pricePerDay: 200000,
    image: photo("57", "Honda winner in anthoi phuquoc.jpg", "Phan long hậu", "CC BY-SA 4.0", { vi: "Xe Honda Winner X", en: "Honda Winner X" }, 960),
  },
];

export const getMotorbike = (id: string) => motorbikes.find((m) => m.id === id);

/** Lowest daily price in a category ("from" price for the type tabs). */
export const fromPriceByCategory = (category: VehicleCategory) =>
  Math.min(...motorbikes.filter((m) => m.category === category).map((m) => m.pricePerDay));
