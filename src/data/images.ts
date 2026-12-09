/**
 * STOCK PHOTOGRAPHY (not the hotel): replace with own photos when available.
 * Destination, Bà Nà and scooter imagery from Unsplash (Unsplash License).
 * Photos of the hotel itself live in ./hotel-photos.ts (from its Booking.com
 * listing).
 */
const u = (id: string, w = 2000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const img = {
  // Da Nang & Bà Nà
  goldenBridge: u("photo-1559592413-7cec4d0cae2b"),
  goldenBridgeHands: u("photo-1603852452378-a4e8d84324a2"),
  goldenBridgeAlt: u("photo-1741138327956-dfa75763b50d"),
  dragonBridge: u("photo-1781963577464-aae78aa7be67"),
  dragonBridgeAlt: u("photo-1558002890-c0b30998d1e6"),
  cityBeachAerial: u("photo-1674296067534-0f9769040781"),
  riverFireworks: u("photo-1780631392137-f3abcbeb16e2"),
  banaVillage: u("photo-1696993545245-2d1ed1c6a727"),
  banaAerial: u("photo-1696993545232-2b2717676c40"),
  banaNight: u("photo-1696993545220-dac9e5fb72fc"),
  banaFunicular: u("photo-1786617748816-04b381f37f2f"),
  banaCastle: u("photo-1732162933724-c068d4aef0e2"),
  cableCar: u("photo-1582473789185-aa541f2c5cc6"),
  myKhe: u("photo-1649372315722-b6d9cc9737dc"),
  myKheCity: u("photo-1723142282970-1fd415eec1ad"),
  marbleMountains: u("photo-1527428050273-21bd264db1b5"),
  marblePagoda: u("photo-1750900142319-33e8dba747af"),
  sonTra: u("photo-1707807562742-bf69e7feaf4e"),
  ladyBuddha: u("photo-1764611809199-5a11234dc7fc"),
  hoiAnLanterns: u("photo-1563354860-799d15199ac3"),
  hoiAnRiver: u("photo-1761150285751-c593ab20159c"),
  hoiAnBridge: u("photo-1787731218441-1ed95e59b54d"),
  market: u("photo-1746362723270-ae6fba4c1436"),
  marketSeafood: u("photo-1746362723195-c42946f3633b"),
  // Scooters
  scooterStreet: u("photo-1773414001281-7e1cadd04a79"),
  scooterCouple: u("photo-1591866605101-67aa6d498cce"),
  scooterRoad: u("photo-1613131145282-9476375618e1"),
  scooterRider: u("photo-1713246716661-adcbe27c6b5e"),
  scooterMan: u("photo-1679058398687-9e739dac45de"),
  scooterAlley: u("photo-1712994121512-33d1261919c7"),
} as const;
