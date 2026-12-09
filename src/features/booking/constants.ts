import type { BookingType } from "@/types";

export const BOOKING_TYPES = ["HOTEL", "MOTORBIKE", "BANA_HILLS", "COMBO"] as const satisfies readonly BookingType[];

export const LIMITS = {
  adults: { min: 1, max: 20 },
  children: { min: 0, max: 20 },
  rooms: { min: 1, max: 10 },
  vehicles: { min: 1, max: 10 },
  guests: { min: 1, max: 30 },
  maxNights: 30,
  maxRentalDays: 60,
  /** How far ahead a booking can be requested. */
  maxDaysAhead: 365,
  /** Requests submitted faster than this after the form opened are treated as bots. */
  minFillMs: 2500,
  maxBodyBytes: 8 * 1024,
} as const;

export const MOTORBIKE_TIME_SLOTS = Array.from({ length: 29 }, (_, i) => {
  const minutes = 7 * 60 + i * 30; // 07:00 → 21:00
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
});
