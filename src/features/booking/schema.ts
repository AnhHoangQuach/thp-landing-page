import { z } from "zod";
import { LIMITS } from "./constants";
import { rooms } from "@/data/rooms";
import { motorbikes } from "@/data/motorbikes";
import { ticketPackages } from "@/data/tickets";
import { combos } from "@/data/combos";

/**
 * Validation messages are translation keys under `booking.errors.*` so the same
 * schema runs on the client (translated) and on the server (machine readable).
 */
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
// Vietnamese mobile/landline or international format: 9–15 digits, optional leading +.
const PHONE = /^\+?[0-9]{9,15}$/;

/** Today's date (YYYY-MM-DD) in Vietnam, independent of the server's timezone. */
export function todayInVietnam(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function daysBetween(fromISO: string, toISO: string): number {
  const a = Date.UTC(+fromISO.slice(0, 4), +fromISO.slice(5, 7) - 1, +fromISO.slice(8, 10));
  const b = Date.UTC(+toISO.slice(0, 4), +toISO.slice(5, 7) - 1, +toISO.slice(8, 10));
  return Math.round((b - a) / 86_400_000);
}

function isRealDate(iso: string) {
  if (!ISO_DATE.test(iso)) return false;
  const d = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(iso);
}

const dateField = z
  .string({ error: "required" })
  .min(1, "required")
  .refine(isRealDate, "invalidDate");

const futureDate = dateField
  .refine((v) => v >= todayInVietnam(), "pastDate")
  .refine((v) => daysBetween(todayInVietnam(), v) <= LIMITS.maxDaysAhead, "tooFar");

const timeField = z.string({ error: "required" }).regex(TIME, "invalidTime");

const int = (min: number, max: number) =>
  z.coerce.number({ error: "invalidNumber" }).int("invalidNumber").min(min, "min").max(max, "max");

const ids = <T extends { id: string }>(list: readonly T[]) => list.map((x) => x.id) as [string, ...string[]];

export const roomIds = ids(rooms);
export const motorbikeIds = ids(motorbikes);
export const ticketIds = ids(ticketPackages);
export const comboIds = ids(combos);

/** Strip control characters and collapse whitespace in free text. */
const cleanText = (max: number) =>
  z
    .string()
    .transform((v) => v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim())
    .pipe(z.string().max(max, "tooLong"));

export const contactSchema = z.object({
  fullName: cleanText(80)
    .pipe(z.string().min(2, "nameShort"))
    .transform((v) => v.replace(/\s+/g, " ")),
  phone: z
    .string({ error: "required" })
    .transform((v) => v.replace(/[\s.\-()]/g, ""))
    .pipe(z.string().regex(PHONE, "invalidPhone")),
  email: z
    .string()
    .trim()
    .max(120, "tooLong")
    .optional()
    .transform((v) => (v ? v : undefined))
    .pipe(z.email("invalidEmail").optional()),
  note: cleanText(500).optional(),
  consent: z.literal(true, { error: "consentRequired" }),
});

const meta = {
  /** Honeypot: real users never see or fill this field. */
  website: z.string().max(0, "spam").optional(),
  startedAt: z.number().int().positive(),
  idempotencyKey: z.string().regex(/^[a-zA-Z0-9-]{8,64}$/),
  turnstileToken: z.string().max(4096).optional(),
  locale: z.enum(["vi", "en"]).default("vi"),
};

/* ---------------------------------- server ---------------------------------- */

export const hotelRequest = z
  .object({
    type: z.literal("HOTEL"),
    itemId: z.enum(roomIds),
    checkIn: futureDate,
    checkOut: dateField,
    adults: int(LIMITS.adults.min, LIMITS.adults.max),
    children: int(LIMITS.children.min, LIMITS.children.max),
    rooms: int(LIMITS.rooms.min, LIMITS.rooms.max),
  })
  .refine((v) => v.checkOut > v.checkIn, { path: ["checkOut"], message: "checkoutBeforeCheckin" })
  .refine((v) => daysBetween(v.checkIn, v.checkOut) <= LIMITS.maxNights, { path: ["checkOut"], message: "tooLong" });

export const motorbikeRequest = z
  .object({
    type: z.literal("MOTORBIKE"),
    itemId: z.enum(motorbikeIds),
    pickupDate: futureDate,
    pickupTime: timeField,
    returnDate: dateField,
    returnTime: timeField,
    quantity: int(LIMITS.vehicles.min, LIMITS.vehicles.max),
  })
  .refine((v) => `${v.returnDate}T${v.returnTime}` > `${v.pickupDate}T${v.pickupTime}`, {
    path: ["returnDate"],
    message: "returnBeforePickup",
  })
  .refine((v) => daysBetween(v.pickupDate, v.returnDate) <= LIMITS.maxRentalDays, { path: ["returnDate"], message: "tooLong" });

export const banaRequest = z.object({
  type: z.literal("BANA_HILLS"),
  itemId: z.enum(ticketIds),
  visitDate: futureDate,
  adults: int(LIMITS.adults.min, LIMITS.guests.max),
  children: int(LIMITS.children.min, LIMITS.guests.max),
});

export const comboRequest = z.object({
  type: z.literal("COMBO"),
  itemId: z.enum(comboIds),
  startDate: futureDate,
  guests: int(LIMITS.guests.min, LIMITS.guests.max),
});

export const serviceSchema = z.discriminatedUnion("type", [hotelRequest, motorbikeRequest, banaRequest, comboRequest]);

export const bookingRequestSchema = z.object({
  service: serviceSchema,
  contact: contactSchema,
  ...meta,
});

export type ServiceRequest = z.output<typeof serviceSchema>;
export type HotelRequest = z.output<typeof hotelRequest>;
export type MotorbikeRequest = z.output<typeof motorbikeRequest>;
export type BanaRequest = z.output<typeof banaRequest>;
export type ComboRequest = z.output<typeof comboRequest>;
export type ContactDetails = z.output<typeof contactSchema>;
export type BookingRequest = z.output<typeof bookingRequestSchema>;
export type BookingRequestInput = z.input<typeof bookingRequestSchema>;

/* ---------------------------------- client ---------------------------------- */

/**
 * Flat shape used by React Hook Form. Every service field is optional here and
 * the per-type rules come from re-using the server schemas in `superRefine`, so
 * client and server validation can never drift apart.
 */
export const bookingFormSchema = z
  .object({
    type: z.enum(["HOTEL", "MOTORBIKE", "BANA_HILLS", "COMBO"]),
    itemId: z.string().min(1, "required"),
    checkIn: z.string().optional(),
    checkOut: z.string().optional(),
    pickupDate: z.string().optional(),
    pickupTime: z.string().optional(),
    returnDate: z.string().optional(),
    returnTime: z.string().optional(),
    visitDate: z.string().optional(),
    startDate: z.string().optional(),
    adults: z.number().optional(),
    children: z.number().optional(),
    rooms: z.number().optional(),
    quantity: z.number().optional(),
    guests: z.number().optional(),
    fullName: z.string(),
    phone: z.string(),
    email: z.string().optional(),
    note: z.string().optional(),
    consent: z.boolean(),
    website: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    const service = serviceSchema.safeParse(pickService(values));
    if (!service.success) {
      for (const issue of service.error.issues) {
        ctx.addIssue({ code: "custom", path: issue.path.filter((p) => p !== "type"), message: issue.message });
      }
    }
    const contact = contactSchema.safeParse({
      fullName: values.fullName,
      phone: values.phone,
      email: values.email,
      note: values.note,
      consent: values.consent,
    });
    if (!contact.success) {
      for (const issue of contact.error.issues) {
        ctx.addIssue({ code: "custom", path: issue.path, message: issue.message });
      }
    }
  });

export type BookingFormValues = z.input<typeof bookingFormSchema>;

/** Extract only the fields relevant to the selected service type. */
export function pickService(v: BookingFormValues) {
  switch (v.type) {
    case "HOTEL":
      return { type: v.type, itemId: v.itemId, checkIn: v.checkIn, checkOut: v.checkOut, adults: v.adults, children: v.children, rooms: v.rooms };
    case "MOTORBIKE":
      return {
        type: v.type,
        itemId: v.itemId,
        pickupDate: v.pickupDate,
        pickupTime: v.pickupTime,
        returnDate: v.returnDate,
        returnTime: v.returnTime,
        quantity: v.quantity,
      };
    case "BANA_HILLS":
      return { type: v.type, itemId: v.itemId, visitDate: v.visitDate, adults: v.adults, children: v.children };
    case "COMBO":
      return { type: v.type, itemId: v.itemId, startDate: v.startDate, guests: v.guests };
  }
}

/* --------------------------------- contact ---------------------------------- */

export const contactMessageSchema = z.object({
  fullName: contactSchema.shape.fullName,
  phone: contactSchema.shape.phone,
  email: contactSchema.shape.email,
  message: cleanText(1000).pipe(z.string().min(5, "messageShort")),
  consent: contactSchema.shape.consent,
  website: meta.website,
  startedAt: meta.startedAt,
  turnstileToken: meta.turnstileToken,
});

export type ContactMessageInput = z.input<typeof contactMessageSchema>;
