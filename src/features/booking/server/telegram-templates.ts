import "server-only";
import { getRoom } from "@/data/rooms";
import { getMotorbike } from "@/data/motorbikes";
import { getTicketPackage } from "@/data/tickets";
import { getCombo } from "@/data/combos";
import { escapeHtml } from "@/lib/security";
import { formatDateVN, formatVND } from "@/lib/utils";
import { addDaysISO, type Estimate } from "../pricing";
import type {
  BanaRequest,
  BookingRequest,
  ComboRequest,
  ContactDetails,
  ContactMessageInput,
  HotelRequest,
  MotorbikeRequest,
} from "../schema";

const LINE = "━━━━━━━━━━━━━━━━━━━━";

type Row = [label: string, value: string | number | undefined];

const e = (v: string | number) => escapeHtml(String(v));

function rows(list: Row[]): string {
  return list
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([label, value]) => `${label}: <b>${e(value!)}</b>`)
    .join("\n");
}

function header(title: string, reference: string, contact: ContactDetails): string {
  return [
    `<b>${title}</b>`,
    LINE,
    `Mã yêu cầu: <code>${e(reference)}</code>`,
    rows([
      ["Khách hàng", contact.fullName],
      ["Số điện thoại", contact.phone],
      ["Email", contact.email],
    ]),
  ].join("\n");
}

function footer(contact: ContactDetails, estimate: Estimate, locale: string): string {
  return [
    `Tổng tiền dự kiến: <b>${e(formatVND(estimate.total))}</b>`,
    contact.note ? `Ghi chú: ${e(contact.note)}` : "Ghi chú: —",
    LINE,
    "Trạng thái: <b>Chờ nhân viên xác nhận</b>",
    `Nguồn: Website Thiên Hân Phát${locale === "en" ? " (EN)" : ""}`,
  ].join("\n");
}

function hotelBody(s: HotelRequest, estimate: Estimate): string {
  return rows([
    ["Dịch vụ", getRoom(s.itemId)?.name.vi ?? s.itemId],
    ["Check-in", formatDateVN(s.checkIn)],
    ["Check-out", formatDateVN(s.checkOut)],
    ["Số đêm", estimate.units],
    ["Số phòng", s.rooms],
    ["Người lớn", s.adults],
    ["Trẻ em", s.children],
  ]);
}

function motorbikeBody(s: MotorbikeRequest, estimate: Estimate): string {
  return rows([
    ["Loại xe", getMotorbike(s.itemId)?.model ?? s.itemId],
    ["Nhận xe", `${s.pickupTime} ${formatDateVN(s.pickupDate)}`],
    ["Trả xe", `${s.returnTime} ${formatDateVN(s.returnDate)}`],
    ["Số ngày thuê", estimate.units],
    ["Số lượng xe", s.quantity],
  ]);
}

function banaBody(s: BanaRequest): string {
  const pkg = getTicketPackage(s.itemId);
  return rows([
    ["Gói vé", pkg?.name.vi ?? s.itemId],
    ["Ngày tham quan", formatDateVN(s.visitDate)],
    ["Người lớn", `${s.adults}${pkg ? ` × ${formatVND(pkg.adultPrice)}` : ""}`],
    ["Trẻ em", `${s.children}${pkg && s.children ? ` × ${formatVND(pkg.childPrice)}` : ""}`],
  ]);
}

function comboBody(s: ComboRequest): string {
  const combo = getCombo(s.itemId);
  return rows([
    ["Gói combo", combo?.name.vi ?? s.itemId],
    ["Thời gian", combo?.duration.vi],
    ["Ngày bắt đầu", formatDateVN(s.startDate)],
    ["Ngày kết thúc", combo ? formatDateVN(addDaysISO(s.startDate, combo.nights)) : undefined],
    ["Số khách", s.guests],
  ]);
}

const TITLES = {
  HOTEL: "🏨 YÊU CẦU ĐẶT PHÒNG MỚI",
  MOTORBIKE: "🛵 YÊU CẦU THUÊ XE MÁY MỚI",
  BANA_HILLS: "🚡 YÊU CẦU ĐẶT VÉ BÀ NÀ HILLS MỚI",
  COMBO: "🧳 YÊU CẦU ĐẶT COMBO DU LỊCH MỚI",
} as const;

/** One template per booking type; all share the header/footer layout. */
export function renderBookingMessage(request: BookingRequest, reference: string, estimate: Estimate): string {
  const { service, contact, locale } = request;
  let body: string;
  switch (service.type) {
    case "HOTEL":
      body = hotelBody(service, estimate);
      break;
    case "MOTORBIKE":
      body = motorbikeBody(service, estimate);
      break;
    case "BANA_HILLS":
      body = banaBody(service);
      break;
    case "COMBO":
      body = comboBody(service);
      break;
  }
  return [header(TITLES[service.type], reference, contact), body, footer(contact, estimate, locale)].join("\n");
}

export function renderContactMessage(
  data: Required<Pick<ContactMessageInput, "fullName" | "phone" | "message">> & { email?: string },
  reference: string,
): string {
  return [
    "<b>✉️ LIÊN HỆ MỚI TỪ WEBSITE</b>",
    LINE,
    `Mã: <code>${e(reference)}</code>`,
    rows([
      ["Khách hàng", data.fullName],
      ["Số điện thoại", data.phone],
      ["Email", data.email],
    ]),
    `Nội dung:\n${e(data.message)}`,
    LINE,
    "Nguồn: Website Thiên Hân Phát",
  ].join("\n");
}
