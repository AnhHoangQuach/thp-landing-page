import { describe, expect, it } from "vitest";
import { estimateRequest, estimateService, rentalDays } from "@/features/booking/pricing";
import { addDaysISO } from "@/features/booking/pricing";
import { bookingFormSchema, bookingRequestSchema, todayInVietnam } from "@/features/booking/schema";
import { renderBookingMessage } from "@/features/booking/server/telegram-templates";
import { escapeHtml, generateBookingReference } from "@/lib/security";

const today = todayInVietnam();
const d = (n: number) => addDaysISO(today, n);

const base = {
  contact: { fullName: "  Nguyễn   Văn A ", phone: "0905 123 456", email: "", consent: true },
  startedAt: Date.now() - 10_000,
  idempotencyKey: "abcdef12-3456",
  locale: "vi",
};

describe("pricing", () => {
  it("prices hotel stays by nights × rooms", () => {
    const e = estimateService({ type: "HOTEL", itemId: "superior-double", checkIn: d(1), checkOut: d(3), rooms: 2 });
    expect(e?.units).toBe(2);
    expect(e?.total).toBe(400_000 * 2 * 2);
  });

  it("counts motorbike rental in started 24h blocks", () => {
    expect(rentalDays(d(1), "08:00", d(2), "08:00")).toBe(1);
    expect(rentalDays(d(1), "08:00", d(2), "09:00")).toBe(2);
    expect(rentalDays(d(2), "08:00", d(1), "08:00")).toBe(0);
  });

  it("prices Bà Nà tickets per adult and child", () => {
    const e = estimateService({ type: "BANA_HILLS", itemId: "cable-car", adults: 2, children: 1 });
    expect(e?.total).toBe(2 * 1_000_000 + 800_000);
  });
});

describe("server validation", () => {
  it("accepts a valid hotel request and normalises contact details", () => {
    const parsed = bookingRequestSchema.parse({
      ...base,
      service: { type: "HOTEL", itemId: "deluxe-double", checkIn: d(1), checkOut: d(3), adults: 2, children: 0, rooms: 1 },
    });
    expect(parsed.contact.fullName).toBe("Nguyễn Văn A");
    expect(parsed.contact.phone).toBe("0905123456");
    expect(parsed.contact.email).toBeUndefined();
    expect(estimateRequest(parsed.service).total).toBe(1_000_000);
  });

  it("ignores any client-supplied price field", () => {
    const parsed = bookingRequestSchema.parse({
      ...base,
      service: { type: "BANA_HILLS", itemId: "cable-car", visitDate: d(5), adults: 2, children: 0, price: 1 },
    });
    expect("price" in parsed.service).toBe(false);
    expect(estimateRequest(parsed.service).total).toBe(2_000_000);
  });

  it("rejects past dates, reversed ranges, unknown items and missing consent", () => {
    const bad = (service: object, contact = base.contact) => bookingRequestSchema.safeParse({ ...base, contact, service }).success;
    expect(bad({ type: "HOTEL", itemId: "deluxe-double", checkIn: d(-1), checkOut: d(1), adults: 2, children: 0, rooms: 1 })).toBe(false);
    expect(bad({ type: "HOTEL", itemId: "deluxe-double", checkIn: d(3), checkOut: d(2), adults: 2, children: 0, rooms: 1 })).toBe(false);
    expect(bad({ type: "BANA_HILLS", itemId: "nope", visitDate: d(2), adults: 1, children: 0 })).toBe(false);
    expect(bad({ type: "BANA_HILLS", itemId: "cable-car", visitDate: d(2), adults: 1, children: 0 }, { ...base.contact, consent: false })).toBe(false);
  });

  it("flags a filled honeypot", () => {
    const r = bookingRequestSchema.safeParse({
      ...base,
      website: "http://spam",
      service: { type: "BANA_HILLS", itemId: "cable-car", visitDate: d(5), adults: 2, children: 0 },
    });
    expect(r.success).toBe(false);
    expect(r.error?.issues.some((i) => i.message === "spam")).toBe(true);
  });
});

describe("client form schema", () => {
  it("reports per-type errors on flat field paths", () => {
    const r = bookingFormSchema.safeParse({
      type: "MOTORBIKE",
      itemId: "honda-vision",
      pickupDate: d(2),
      pickupTime: "10:00",
      returnDate: d(1),
      returnTime: "10:00",
      quantity: 1,
      fullName: "A",
      phone: "12",
      consent: false,
    });
    expect(r.success).toBe(false);
    const paths = r.error!.issues.map((i) => i.path.join("."));
    expect(paths).toEqual(expect.arrayContaining(["returnDate", "fullName", "phone", "consent"]));
  });
});

describe("telegram template", () => {
  it("escapes HTML and includes reference, status and server-side total", () => {
    const req = bookingRequestSchema.parse({
      ...base,
      contact: { ...base.contact, fullName: "<script>x</script>", note: "Nhận phòng sớm & <b>" },
      service: { type: "HOTEL", itemId: "superior-double", checkIn: d(1), checkOut: d(3), adults: 2, children: 0, rooms: 1 },
    });
    const html = renderBookingMessage(req, "THP-ABCDEFGH", estimateRequest(req.service));
    expect(html).toContain("🏨 YÊU CẦU ĐẶT PHÒNG MỚI");
    expect(html).toContain("THP-ABCDEFGH");
    expect(html).toContain("800.000 VNĐ");
    expect(html).toContain("Chờ nhân viên xác nhận");
    expect(html).toContain("&lt;script&gt;");
    expect(html).not.toContain("<script>");
    expect(html).toContain("&amp; &lt;b&gt;");
  });

  it("escapes the three HTML-significant characters", () => {
    expect(escapeHtml(`a<b>&"c"`)).toBe(`a&lt;b&gt;&amp;"c"`);
  });

  it("generates THP-XXXXXXXX references", () => {
    expect(generateBookingReference()).toMatch(/^THP-[A-HJ-NP-Z2-9]{8}$/);
  });
});
