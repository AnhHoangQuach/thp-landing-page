import { getRoom } from "@/data/rooms";
import { getMotorbike } from "@/data/motorbikes";
import { getTicketPackage } from "@/data/tickets";
import { getCombo } from "@/data/combos";
import type { AppLocale, BookingType } from "@/types";
import { daysBetween, type ServiceRequest } from "./schema";

/**
 * Reference price calculation. Runs on the client for display and again on the
 * server, where the result is the only number that reaches Telegram — client
 * supplied prices are never trusted.
 */

export function nightsBetween(checkIn?: string, checkOut?: string): number {
  if (!checkIn || !checkOut) return 0;
  return Math.max(0, daysBetween(checkIn, checkOut));
}

/** Rental days are counted in started 24h blocks, minimum one day. */
export function rentalDays(pickupDate?: string, pickupTime?: string, returnDate?: string, returnTime?: string): number {
  if (!pickupDate || !returnDate) return 0;
  const start = new Date(`${pickupDate}T${pickupTime || "08:00"}:00Z`).getTime();
  const end = new Date(`${returnDate}T${returnTime || "08:00"}:00Z`).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return 0;
  return Math.max(1, Math.ceil((end - start) / 86_400_000));
}

export function addDaysISO(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export interface Estimate {
  total: number;
  /** Units used in the calculation, e.g. nights or rental days. */
  units: number;
  itemName: string;
  unitPrice: number;
}

type PartialService = { type: BookingType; itemId?: string } & Partial<Record<string, unknown>>;

const num = (v: unknown, fallback = 0) => (typeof v === "number" && Number.isFinite(v) ? v : fallback);
const str = (v: unknown) => (typeof v === "string" ? v : undefined);

/** Lenient estimate for in-progress form values. Returns null when not computable yet. */
export function estimateService(s: PartialService, locale: AppLocale = "vi"): Estimate | null {
  switch (s.type) {
    case "HOTEL": {
      const room = s.itemId ? getRoom(s.itemId) : undefined;
      const nights = nightsBetween(str(s.checkIn), str(s.checkOut));
      if (!room || nights < 1) return null;
      const qty = Math.max(1, num(s.rooms, 1));
      return { total: room.pricePerNight * nights * qty, units: nights, itemName: room.name[locale], unitPrice: room.pricePerNight };
    }
    case "MOTORBIKE": {
      const bike = s.itemId ? getMotorbike(s.itemId) : undefined;
      const days = rentalDays(str(s.pickupDate), str(s.pickupTime), str(s.returnDate), str(s.returnTime));
      if (!bike || days < 1) return null;
      const qty = Math.max(1, num(s.quantity, 1));
      return { total: bike.pricePerDay * days * qty, units: days, itemName: bike.model, unitPrice: bike.pricePerDay };
    }
    case "BANA_HILLS": {
      const pkg = s.itemId ? getTicketPackage(s.itemId) : undefined;
      if (!pkg) return null;
      const adults = Math.max(0, num(s.adults, 1));
      const children = Math.max(0, num(s.children, 0));
      if (adults + children < 1) return null;
      return {
        total: pkg.adultPrice * adults + pkg.childPrice * children,
        units: adults + children,
        itemName: pkg.name[locale],
        unitPrice: pkg.adultPrice,
      };
    }
    case "COMBO": {
      const combo = s.itemId ? getCombo(s.itemId) : undefined;
      if (!combo) return null;
      const guests = Math.max(1, num(s.guests, 1));
      return { total: combo.pricePerGuest * guests, units: guests, itemName: combo.name[locale], unitPrice: combo.pricePerGuest };
    }
  }
}

/** Strict server-side estimate for an already validated request. */
export function estimateRequest(service: ServiceRequest): Estimate {
  const estimate = estimateService(service as PartialService, "vi");
  if (!estimate) throw new Error("UNPRICEABLE_SERVICE");
  return estimate;
}
