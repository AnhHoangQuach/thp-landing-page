"use client";

import { BedDouble, Bike, MountainSnow, Sparkles, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { MOTORBIKE_TIME_SLOTS, LIMITS } from "@/features/booking/constants";
import { buildDefaults, itemsByType } from "@/features/booking/defaults";
import { useBooking } from "@/features/booking/booking-provider";
import { addDaysISO } from "@/features/booking/pricing";
import { todayInVietnam, type BookingFormValues } from "@/features/booking/schema";
import { cn } from "@/lib/utils";
import type { AppLocale, BookingType } from "@/types";

const TABS: { type: BookingType; icon: LucideIcon }[] = [
  { type: "HOTEL", icon: BedDouble },
  { type: "MOTORBIKE", icon: Bike },
  { type: "BANA_HILLS", icon: MountainSnow },
  { type: "COMBO", icon: Sparkles },
];

/** A cell in the widget grid: small caps label above a borderless control. */
function Cell({ label, htmlFor, children, className }: { label: string; htmlFor?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-w-0 flex-col justify-center gap-1 border-charcoal/10 px-4 py-3 sm:px-5 xl:flex-1 xl:border-l xl:first:border-l-0", className)}>
      <label htmlFor={htmlFor} className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-mist">
        {label}
      </label>
      {children}
    </div>
  );
}

const bareSelect = "w-full cursor-pointer appearance-none truncate bg-transparent py-1 text-[0.95rem] font-medium text-ocean outline-none";

export function BookingWidget() {
  const t = useTranslations("widget");
  const tc = useTranslations("common");
  const locale = useLocale() as AppLocale;
  const { openBooking } = useBooking();
  const uid = useId();
  const [active, setActive] = useState<BookingType>("HOTEL");
  const [drafts, setDrafts] = useState<Record<BookingType, BookingFormValues>>(() => ({
    HOTEL: buildDefaults({ type: "HOTEL" }),
    MOTORBIKE: buildDefaults({ type: "MOTORBIKE" }),
    BANA_HILLS: buildDefaults({ type: "BANA_HILLS" }),
    COMBO: buildDefaults({ type: "COMBO" }),
  }));
  const v = drafts[active];
  const set = (patch: Partial<BookingFormValues>) => setDrafts((d) => ({ ...d, [active]: { ...d[active], ...patch } }));
  const today = todayInVietnam();
  const id = (n: string) => `${uid}-${n}`;

  const itemSelect = (label: string) => (
    <Cell label={label} htmlFor={id("item")} className="max-sm:col-span-2 xl:min-w-[12rem] xl:flex-[1.8]">
      <select id={id("item")} className={bareSelect} value={v.itemId} onChange={(e) => set({ itemId: e.target.value })}>
        {itemsByType[active].map((item) => (
          <option key={item.id} value={item.id}>
            {item.name[locale]}
          </option>
        ))}
      </select>
    </Cell>
  );
  const date = (label: string, key: keyof BookingFormValues, min: string, onPick?: (iso: string) => Partial<BookingFormValues>) => (
    <Cell label={label} htmlFor={id(key)}>
      <DatePicker
        id={id(key)}
        variant="bare"
        className="py-1 text-[0.95rem] font-medium text-ocean"
        value={v[key] as string | undefined}
        min={min}
        max={addDaysISO(today, LIMITS.maxDaysAhead)}
        onChange={(iso) => set({ [key]: iso, ...(onPick?.(iso) ?? {}) })}
      />
    </Cell>
  );
  const stepper = (label: string, key: keyof BookingFormValues, min: number, max: number) => (
    <Cell label={label}>
      <QuantityStepper label={label} value={Number(v[key] ?? min)} onChange={(n) => set({ [key]: n })} min={min} max={max} className="h-10 [&_button]:size-8" />
    </Cell>
  );
  const time = (label: string, dateKey: keyof BookingFormValues, timeKey: keyof BookingFormValues, min: string, onPick?: (iso: string) => Partial<BookingFormValues>) => (
    <Cell label={label} htmlFor={id(dateKey)} className="max-sm:col-span-2 max-sm:border-t xl:min-w-[13rem] xl:flex-[1.6]">
      <div className="flex items-center gap-2">
        <DatePicker
          id={id(dateKey)}
          variant="bare"
          className="py-1 text-[0.95rem] font-medium text-ocean"
          value={v[dateKey] as string | undefined}
          min={min}
          max={addDaysISO(today, LIMITS.maxDaysAhead)}
          onChange={(iso) => set({ [dateKey]: iso, ...(onPick?.(iso) ?? {}) })}
        />
        <select
          aria-label={`${label} — ${t("time")}`}
          className="cursor-pointer appearance-none rounded-md bg-ocean/5 px-2 py-1 text-sm font-medium text-ocean outline-none"
          value={v[timeKey] as string}
          onChange={(e) => set({ [timeKey]: e.target.value })}
        >
          {MOTORBIKE_TIME_SLOTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
    </Cell>
  );

  return (
    <section aria-label={t("label")} className="container-x relative z-20 -mt-28 sm:-mt-32 lg:-mt-36">
      <div className="mx-auto max-w-6xl">
        {/* Tabs */}
        <div role="tablist" aria-label={t("label")} className="no-scrollbar flex gap-1 overflow-x-auto rounded-t-3xl bg-ocean-950/45 p-1.5 backdrop-blur-xl sm:inline-flex sm:rounded-full">
          {TABS.map(({ type, icon: Icon }) => {
            const selected = type === active;
            return (
              <button
                key={type}
                role="tab"
                type="button"
                id={id(`tab-${type}`)}
                aria-selected={selected}
                aria-controls={id("panel")}
                onClick={() => setActive(type)}
                className={cn(
                  "relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors sm:px-5",
                  selected ? "text-ocean" : "text-white/80 hover:text-white",
                )}
              >
                {selected ? (
                  <motion.span layoutId="widget-tab" className="absolute inset-0 rounded-full bg-ivory" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                ) : null}
                <Icon className="relative size-4" />
                <span className="relative">{t(`tabs.${type}`)}</span>
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div
          id={id("panel")}
          role="tabpanel"
          aria-labelledby={id(`tab-${active}`)}
          className="mt-0 overflow-hidden rounded-b-3xl rounded-tr-3xl border border-white/70 bg-ivory/95 shadow-[0_40px_100px_-40px_rgb(7_26_25/0.55)] backdrop-blur-xl sm:mt-3 sm:rounded-3xl"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col xl:flex-row xl:items-stretch"
            >
              <div className="grid flex-1 grid-cols-2 divide-charcoal/10 max-xl:[&>*:nth-child(n+3)]:border-t sm:grid-cols-3 xl:flex xl:divide-x-0">
                {active === "HOTEL" && (
                  <>
                    {date(t("checkIn"), "checkIn", today, (iso) => (v.checkOut && v.checkOut > iso ? {} : { checkOut: addDaysISO(iso, 1) }))}
                    {date(t("checkOut"), "checkOut", v.checkIn ? addDaysISO(v.checkIn, 1) : today)}
                    {itemSelect(t("roomType"))}
                    {stepper(tc("adults"), "adults", 1, LIMITS.adults.max)}
                    {stepper(tc("children"), "children", 0, LIMITS.children.max)}
                    {stepper(tc("rooms"), "rooms", 1, LIMITS.rooms.max)}
                  </>
                )}
                {active === "MOTORBIKE" && (
                  <>
                    {itemSelect(t("vehicleType"))}
                    {time(t("pickup"), "pickupDate", "pickupTime", today, (iso) => (v.returnDate && v.returnDate >= iso ? {} : { returnDate: addDaysISO(iso, 1) }))}
                    {time(t("return"), "returnDate", "returnTime", v.pickupDate || today)}
                    {stepper(tc("vehicles"), "quantity", 1, LIMITS.vehicles.max)}
                  </>
                )}
                {active === "BANA_HILLS" && (
                  <>
                    {date(t("visitDate"), "visitDate", today)}
                    {itemSelect(t("package"))}
                    {stepper(tc("adults"), "adults", 1, LIMITS.guests.max)}
                    {stepper(tc("children"), "children", 0, LIMITS.guests.max)}
                  </>
                )}
                {active === "COMBO" && (
                  <>
                    {date(t("travelDate"), "startDate", today)}
                    {itemSelect(t("comboPackage"))}
                    {stepper(tc("guests"), "guests", 1, LIMITS.guests.max)}
                  </>
                )}
              </div>
              <div className="flex shrink-0 items-center border-t border-charcoal/10 p-3 xl:w-52 xl:border-l xl:border-t-0">
                <Magnetic className="w-full">
                  <Button size="lg" className="w-full xl:h-full xl:min-h-16 xl:rounded-2xl" onClick={() => openBooking({ ...v, type: active })}>
                    {t(`cta.${active}`)}
                  </Button>
                </Magnetic>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-4 text-center text-xs text-mist">{t("note")}</p>
      </div>
    </section>
  );
}
