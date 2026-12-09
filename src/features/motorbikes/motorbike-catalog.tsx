"use client";

import { Cog, Gauge, Info } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { NativeSelect } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SmartImage } from "@/components/ui/smart-image";
import { fromPriceByCategory, motorbikes, vehicleCategories } from "@/data/motorbikes";
import { useBooking } from "@/features/booking/booking-provider";
import { LIMITS, MOTORBIKE_TIME_SLOTS } from "@/features/booking/constants";
import { addDaysISO, rentalDays } from "@/features/booking/pricing";
import { todayInVietnam } from "@/features/booking/schema";
import { cn, formatVND } from "@/lib/utils";
import type { AppLocale, Motorbike, VehicleCategory } from "@/types";

type Filter = "all" | VehicleCategory;

export function MotorbikeCatalog() {
  const t = useTranslations("motorbikes");
  const tb = useTranslations("booking");
  const locale = useLocale() as AppLocale;
  const uid = useId();
  const today = todayInVietnam();
  const [filter, setFilter] = useState<Filter>("all");
  const [pickupDate, setPickupDate] = useState(() => addDaysISO(today, 1));
  const [pickupTime, setPickupTime] = useState("08:00");
  const [returnDate, setReturnDate] = useState(() => addDaysISO(today, 3));
  const [returnTime, setReturnTime] = useState("08:00");
  const days = rentalDays(pickupDate, pickupTime, returnDate, returnTime);

  const groups = useMemo(
    () =>
      vehicleCategories
        .filter((c) => filter === "all" || c.id === filter)
        .map((c) => ({ ...c, bikes: motorbikes.filter((m) => m.category === c.id) }))
        .filter((g) => g.bikes.length > 0),
    [filter],
  );
  const filters: { id: Filter; label: string; from?: number }[] = [
    { id: "all", label: t("all") },
    ...vehicleCategories.map((c) => ({ id: c.id, label: c.label[locale], from: fromPriceByCategory(c.id) })),
  ];
  const rent = { pickupDate, pickupTime, returnDate, returnTime };

  return (
    <div className="flex flex-col gap-10">
      {/* Controls */}
      <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:p-6 2xl:grid-cols-[auto_1fr] 2xl:items-end 2xl:gap-10">
        <div>
          <p className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/50" id={`${uid}-filter`}>
            {t("filterLabel")}
          </p>
          <LayoutGroup id="bike-filter">
            <div role="radiogroup" aria-labelledby={`${uid}-filter`} className="no-scrollbar flex gap-1 overflow-x-auto rounded-full bg-white/5 p-1">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="radio"
                  aria-checked={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={cn("relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors", filter === f.id ? "text-ocean" : "text-white/70 hover:text-white")}
                >
                  {filter === f.id ? <motion.span layoutId="bike-filter-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 400, damping: 34 }} /> : null}
                  <span className="relative">{f.label}</span>
                  {f.from ? (
                    <span className={cn("relative ml-1.5 text-xs font-normal", filter === f.id ? "text-ocean/70" : "text-white/45")}>
                      {t("fromShort", { price: formatVND(f.from) })}
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="sr-only">{t("rentalDates")}</legend>
          <div className="flex flex-col gap-2">
            <Label htmlFor={`${uid}-pickup`} className="text-white/50">{tb("pickupDate")}</Label>
            <div className="grid grid-cols-[1fr_6.5rem] gap-2">
              <DatePicker
                id={`${uid}-pickup`}
                value={pickupDate}
                min={today}
                max={addDaysISO(today, LIMITS.maxDaysAhead)}
                onChange={(v) => {
                  setPickupDate(v);
                  if (returnDate <= v) setReturnDate(addDaysISO(v, 1));
                }}
                className="border-white/15 bg-white/5 text-white"
              />
              <NativeSelect aria-label={tb("pickupTime")} value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} className="border-white/15 bg-white/5 text-white [&>option]:text-charcoal">
                {MOTORBIKE_TIME_SLOTS.map((s) => <option key={s}>{s}</option>)}
              </NativeSelect>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor={`${uid}-return`} className="text-white/50">{tb("returnDate")}</Label>
            <div className="grid grid-cols-[1fr_6.5rem] gap-2">
              <DatePicker
                id={`${uid}-return`}
                value={returnDate}
                min={pickupDate}
                max={addDaysISO(today, LIMITS.maxDaysAhead)}
                onChange={setReturnDate}
                className="border-white/15 bg-white/5 text-white"
              />
              <NativeSelect aria-label={tb("returnTime")} value={returnTime} onChange={(e) => setReturnTime(e.target.value)} className="border-white/15 bg-white/5 text-white [&>option]:text-charcoal">
                {MOTORBIKE_TIME_SLOTS.map((s) => <option key={s}>{s}</option>)}
              </NativeSelect>
            </div>
          </div>
        </fieldset>
      </div>

      {/* Catalog, grouped by vehicle type */}
      <div className="flex flex-col gap-14">
        {groups.map((group) => (
          <section key={group.id} aria-labelledby={`${uid}-${group.id}`}>
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-white/10 pb-4">
              <h3 id={`${uid}-${group.id}`} className="font-display text-2xl text-white sm:text-3xl">
                {group.label[locale]} <span className="font-sans text-sm text-white/50">· {group.hint[locale]}</span>
              </h3>
              <p className="text-sm text-white/60">
                {(() => {
                  const prices = group.bikes.map((b) => b.pricePerDay);
                  const [min, max] = [Math.min(...prices), Math.max(...prices)];
                  return min === max ? t("priceSingle", { price: formatVND(min) }) : t("priceRange", { min: formatVND(min), max: formatVND(max) });
                })()}
              </p>
            </div>
            <motion.ul layout className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {group.bikes.map((bike) => (
                  <motion.li
                    key={bike.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <BikeCard bike={bike} days={days} onRent={rent} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </section>
        ))}
      </div>
      {groups.length === 0 ? <p className="text-white/60">{t("empty")}</p> : null}
      <p className="text-xs leading-relaxed text-white/50">{t("priceNote")}</p>
    </div>
  );
}

function BikeCard({
  bike,
  days,
  onRent,
}: {
  bike: Motorbike;
  days: number;
  onRent: { pickupDate: string; pickupTime: string; returnDate: string; returnTime: string };
}) {
  const t = useTranslations("motorbikes");
  const tc = useTranslations("common");
  const locale = useLocale() as AppLocale;
  const { openBooking } = useBooking();
  const [showConditions, setShowConditions] = useState(false);
  const category = vehicleCategories.find((c) => c.id === bike.category);

  return (
    <motion.article whileHover="hover" initial="rest" animate="rest" className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-ivory text-charcoal">
      <div className="relative aspect-[16/11] overflow-hidden bg-sand">
        <motion.div className="absolute inset-0" variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
          <SmartImage src={bike.image.src} alt={bike.image.alt[locale]} fill sizes="(min-width:1280px) 30vw, (min-width:640px) 45vw, 100vw" className="object-cover" />
        </motion.div>
        <span className="absolute left-4 top-4 rounded-full bg-ocean/85 px-3 py-1 text-xs font-medium text-ivory backdrop-blur">{category?.label[locale]}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-[1.75rem] leading-tight text-ocean">{bike.model}</h3>
          <p className="shrink-0 text-right">
            <span className="block font-display text-xl font-semibold text-ocean">{formatVND(bike.pricePerDay)}</span>
            <span className="text-xs text-mist">{tc("perDay")}</span>
          </p>
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-mist">
          <li className="flex items-center gap-1.5"><Cog className="size-3.5 text-emerald" />{bike.transmission[locale]}</li>
          <li className="flex items-center gap-1.5"><Gauge className="size-3.5 text-emerald" />{bike.engine === "electric" ? t("electricMotor") : bike.engine}</li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-charcoal/70">{bike.description[locale]}</p>

        <button
          type="button"
          onClick={() => setShowConditions((s) => !s)}
          aria-expanded={showConditions}
          className="mt-4 inline-flex items-center gap-1.5 self-start text-xs font-medium text-emerald hover:underline"
        >
          <Info className="size-3.5" /> {t("conditions")}
        </button>
        <AnimatePresence initial={false}>
          {showConditions ? (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden text-xs leading-relaxed text-charcoal/70"
            >
              {bike.conditions.map((c) => (
                <li key={c.vi} className="mt-1.5 flex gap-2 first:mt-3"><span className="mt-1.5 size-1 shrink-0 rounded-full bg-gold" />{c[locale]}</li>
              ))}
            </motion.ul>
          ) : null}
        </AnimatePresence>

        <div aria-hidden className="min-h-6 flex-1" />
        <div className="flex items-end justify-between gap-4 border-t border-charcoal/10 pt-5">
          <div aria-live="polite">
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-mist">{t("estimate")}</p>
            {days > 0 ? (
              <p className="text-sm">
                <span className="font-semibold text-ocean">{formatVND(bike.pricePerDay * days)}</span>{" "}
                <span className="text-mist">· {t("days", { count: days })}</span>
              </p>
            ) : (
              <p className="text-xs text-mist">{t("pickDates")}</p>
            )}
          </div>
          <Button size="sm" className="h-10 px-5" onClick={() => openBooking({ type: "MOTORBIKE", itemId: bike.id, quantity: 1, ...onRent })}>
            {t("rent")}
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
