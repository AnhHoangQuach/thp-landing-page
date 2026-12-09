export const NAV_ITEMS = [
  { id: "top", key: "home" },
  { id: "rooms", key: "rooms" },
  { id: "motorbikes", key: "motorbikes" },
  { id: "tickets", key: "tickets" },
  { id: "combos", key: "combos" },
  { id: "explore", key: "explore" },
  { id: "contact", key: "contact" },
] as const;

export type NavKey = (typeof NAV_ITEMS)[number]["key"];
