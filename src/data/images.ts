/**
 * MOCK PHOTOGRAPHY — REPLACE BEFORE PRODUCTION.
 * These are Unsplash photos used as placeholders (Unsplash License). The hotel
 * room/lobby photos are NOT of Thiên Hân Phát Hotel. Swap them for authentic
 * hotel photography (ideally local files in /public/images) before launch.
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
  // Hotel (placeholders, not the real property)
  roomWhite: u("photo-1618773928121-c32242e63f39"),
  roomGarden: u("photo-1611892440504-42a792e24d32"),
  roomSunlight: u("photo-1759328257280-28bdb3050be3"),
  roomLinen: u("photo-1631049307264-da0ec9d70304"),
  roomLinen2: u("photo-1631049552057-403cdb8f0658"),
  roomGray: u("photo-1629140727571-9b5c6f6267b4"),
  roomWood: u("photo-1765547090903-348b711f0eee"),
  roomMarble: u("photo-1778205015308-1ed324aea202"),
  roomLiving: u("photo-1583847268964-b28dc8f51f92"),
  roomSofa: u("photo-1578683010236-d716f9a3f461"),
  lobby: u("photo-1621293954908-907159247fc8"),
  lobbyReception: u("photo-1758193783649-13371d7fb8dd"),
  lobbyLounge: u("photo-1587702068694-a909ef4aa346"),
  pool: u("photo-1551882547-ff40c63fe5fa"),
} as const;
