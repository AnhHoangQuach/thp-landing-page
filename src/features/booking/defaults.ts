import { rooms } from "@/data/rooms";
import { motorbikes } from "@/data/motorbikes";
import { ticketPackages } from "@/data/tickets";
import { combos } from "@/data/combos";
import type { BookingType } from "@/types";
import { addDaysISO } from "./pricing";
import { todayInVietnam, type BookingFormValues } from "./schema";

export type BookingPrefill = Partial<BookingFormValues> & { type: BookingType };

export const itemsByType = {
  HOTEL: rooms.map((r) => ({ id: r.id, name: r.name, price: r.pricePerNight })),
  MOTORBIKE: motorbikes.map((m) => ({ id: m.id, name: { vi: m.model, en: m.model }, price: m.pricePerDay })),
  BANA_HILLS: ticketPackages.map((t) => ({ id: t.id, name: t.name, price: t.adultPrice })),
  COMBO: combos.map((c) => ({ id: c.id, name: c.name, price: c.pricePerGuest })),
} as const;

/** Sensible defaults per service, merged with whatever the CTA pre-selected. */
export function buildDefaults(prefill: BookingPrefill): BookingFormValues {
  const today = todayInVietnam();
  const tomorrow = addDaysISO(today, 1);
  const base: BookingFormValues = {
    type: prefill.type,
    itemId: itemsByType[prefill.type][0]?.id ?? "",
    fullName: "",
    phone: "",
    email: "",
    note: "",
    consent: false,
    website: "",
  };
  const byType: Record<BookingType, Partial<BookingFormValues>> = {
    HOTEL: { checkIn: tomorrow, checkOut: addDaysISO(tomorrow, 1), adults: 2, children: 0, rooms: 1 },
    MOTORBIKE: { pickupDate: tomorrow, pickupTime: "08:00", returnDate: addDaysISO(tomorrow, 1), returnTime: "08:00", quantity: 1 },
    BANA_HILLS: { visitDate: tomorrow, adults: 2, children: 0 },
    COMBO: { startDate: tomorrow, guests: 2 },
  };
  const cleaned = Object.fromEntries(Object.entries(prefill).filter(([, v]) => v !== undefined && v !== ""));
  return { ...base, ...byType[prefill.type], ...cleaned } as BookingFormValues;
}
