import { localHotelPhotos } from "./hotel-photos.local";

/**
 * REAL PROPERTY PHOTOS of Thiên Hân Phát Hotel, as published on the hotel's
 * Booking.com listing (https://www.booking.com/hotel/vn/thien-han-phat-cam-le.vi.html).
 *
 * They are served from Booking.com's CDN for now. Before launch, run
 * `pnpm photos:download` to copy them into /public/images/hotel and serve them
 * from our own domain (CDN URLs carry a signature that Booking can rotate).
 * Make sure the hotel owns / approves use of these photos on its own website.
 */
const BOOKING_PHOTOS = {
  "668156136": "311267891198e998861950bad08404bee15bbc31543f601ed9bfa3adbc2da219",
  "668156139": "e8f3ce663a56b1eb2a4e97b796bd27f611955604000342d9e67189c8d561100a",
  "668156140": "d3a3703d8ccca15f65bfa0a4c672f6f8f211ee4960951231f095330bfa5de478",
  "668156141": "81125c5285b468cabedc219c742b329420fe5c59c965c903b2948db459ae30c0",
  "668156144": "b6f01224c563056ae4e1cf097148ca9f0f4522261da854bff5c1b6cf117ce1f3",
  "668156147": "4a87f8da04fdc6fc0c49b468ce65af20f39fa75cd3983aff77289408a114c9ca",
  "668156153": "a256731bc128198ec63f1b3a2ba9d757bc051540ff5a86733dfe4a7247604c42",
  "668156164": "fc6c445d4ff26f9dfbb007a0fb8bac8b15e0c2c12f903126a59fcf6d0a03c00e",
  "668156165": "123e7d92bfa103ea3f30e216baa7e8f557b731419f293fc35c222139cb581aa3",
  "668156168": "ae44becc19d84a6715d267202bafe5fc06afa81f3186360b500fdf97ea62353f",
  "668156170": "472db46617909edd1d1f75656e8cd3519cb3927924adeec1dd5d4efc931db836",
  "668156172": "b0cd933947a82d0af3873bd05dc457c826c5d5a952dcfc576aebe388ae503c2a",
  "668156174": "dc8ad29db3287daaa1b37e4199a41ec109821745bfaec3a95b88575fc19c8eec",
  "668156177": "0d25cefec60cf9feebca1cfe3e4e194c03da270308d035d3fe4d385b1ce96ab9",
  "668156189": "8af0fdec6a67d42e131d754383d0c80b10044b145857f8d991666bd70c7683c7",
  "668156192": "d962c27d8419bf1644609003f3856a049f95cf4333b4b499eeb8baa8ff055182",
  "668156198": "907cbf27354afa47f27fd162e3396004463b5e1c80ff84dbdfd588923c7b0587",
  "668156210": "aa1ff115af9f65e6ea2a58337ac68b4630800bfb6754f96506a9fd507d2e6c94",
  "668156211": "aa09d23596039e26dbf309b5092cc327369e29c13a7ea9ad6a3f7d9b97684797",
  "668156212": "4176cfb3dcd4e36ac9db5aa618d7cd5c30a9f19c4ec20e9968adbd1fefbc02c0",
  "668156220": "e32185577fa09ba92b6d0be24ab90e77cbecc09f8d72ae49f1aea45a06c04d9f",
  "668156222": "5d90ec754a16cefb46d56b40763ee6d95692af13345c02dae9dfce80551f3882",
  "668156224": "6b2f3945f03c59d9a2d8c42b4a4adcd1435cb8acdd577038cd9ba05527c02345",
  "668156226": "e9da2e755fdfa67b82a4e07daf6cb19eb710b0e80e37fc7e726106c2940b6036",
  "668156237": "b1df43ad10fd1f25bdb0e072a6a09a5da0b0f473be9cd09bb94761e98e786b04",
  "668156239": "32aa45f01c1b1714913aa093b9364e982bd60f0fb2236f52aec6aea46ae56629",
  "668156250": "5f8e4c617ada493edda4c438722df47d67f05f965b3c927b0447fc2af51dd0fe",
  "668156251": "9f0a213494d489d7bb3823bb31e7fe61d4e406573eba0927a81cb085c4665caa",
  "668156356": "0a5cb82f2f17d5682bf19934ab0503c0490a3444af87c2e7c62b122510b5f2e5",
} as const;

export type HotelPhotoId = keyof typeof BOOKING_PHOTOS;

/** Self-hosted copies (created by `pnpm photos:download`) take precedence. */
export function hotelPhoto(id: HotelPhotoId): string {
  if (localHotelPhotos.has(id)) return `/images/hotel/${id}.jpg`;
  return `https://cf.bstatic.com/xdata/images/hotel/max1920x1080/${id}.jpg?k=${BOOKING_PHOTOS[id]}&o=`;
}

export const BOOKING_PHOTO_KEYS = BOOKING_PHOTOS;

/** Photo groups, curated by looking at each picture. */
export const hotelGallery = {
  facade: ["668156140", "668156164", "668156165", "668156174"],
  lobby: ["668156141", "668156136", "668156147", "668156153"],
  standardDouble: ["668156139", "668156168", "668156189", "668156211", "668156198"],
  deluxeDouble: ["668156144", "668156170", "668156172", "668156212", "668156210", "668156222"],
  twin: ["668156177", "668156192", "668156220", "668156224", "668156226"],
  family: ["668156250", "668156251", "668156356", "668156239", "668156237"],
} as const satisfies Record<string, readonly HotelPhotoId[]>;
