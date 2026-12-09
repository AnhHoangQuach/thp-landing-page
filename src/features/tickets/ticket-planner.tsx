"use client";

import { Check, CircleCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Label } from "@/components/ui/label";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { SmartImage } from "@/components/ui/smart-image";
import { ticketPackages } from "@/data/tickets";
import { useBooking } from "@/features/booking/booking-provider";
import { LIMITS } from "@/features/booking/constants";
import { addDaysISO } from "@/features/booking/pricing";
import { todayInVietnam } from "@/features/booking/schema";
import { cn, formatVND } from "@/lib/utils";
import type { AppLocale } from "@/types";

export function TicketPlanner() {
  const t = useTranslations("tickets");
  const tc = useTranslations("common");
  const tb = useTranslations("booking");
  const locale = useLocale() as AppLocale;
  const uid = useId();
  const { openBooking } = useBooking();
  const today = todayInVietnam();
  const [selectedId, setSelectedId] = useState(ticketPackages[1]?.id ?? ticketPackages[0]!.id);
  const [visitDate, setVisitDate] = useState(() => addDaysISO(today, 1));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const pkg = ticketPackages.find((p) => p.id === selectedId) ?? ticketPackages[0]!;
  const total = pkg.adultPrice * adults + pkg.childPrice * children;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div role="radiogroup" aria-label={t("eyebrow")} className="grid gap-5 lg:col-span-8 md:grid-cols-3">
        {ticketPackages.map((p) => {
          const selected = p.id === selectedId;
          return (
            <motion.div
              key={p.id}
              role="radio"
              aria-checked={selected}
              tabIndex={0}
              onClick={() => setSelectedId(p.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedId(p.id);
                }
              }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className={cn(
                "group relative flex cursor-pointer flex-col overflow-hidden rounded-[22px] border bg-white text-left outline-none transition-[border-color,box-shadow] duration-300 focus-visible:ring-4 focus-visible:ring-gold/40",
                selected ? "border-emerald shadow-[0_30px_60px_-30px_rgb(23_107_98/0.6)]" : "border-charcoal/10",
              )}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <SmartImage src={p.image.src} alt={p.image.alt[locale]} fill sizes="(min-width:1024px) 22vw, (min-width:768px) 30vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
                <AnimatePresence>
                  {selected ? (
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald px-3 py-1 text-xs font-medium text-white"
                    >
                      <Check className="size-3.5" /> {t("selected")}
                    </motion.span>
                  ) : null}
                </AnimatePresence>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-2xl leading-tight text-ocean">{p.name[locale]}</h3>
                <p className="mt-1 text-sm text-mist">{p.tagline[locale]}</p>
                <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-600">{t("includes")}</p>
                <ul className="mt-2 space-y-1.5 text-sm text-charcoal/80">
                  {p.includes.map((inc) => (
                    <li key={inc.vi} className="flex gap-2"><CircleCheck className="mt-0.5 size-4 shrink-0 text-emerald" />{inc[locale]}</li>
                  ))}
                </ul>
                <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-600">{t("conditions")}</p>
                <ul className="mt-2 space-y-1 text-xs text-mist">
                  {p.conditions.map((c) => <li key={c.vi}>· {c[locale]}</li>)}
                </ul>
                <div aria-hidden className="min-h-5 flex-1" />
                <div className="grid grid-cols-2 gap-2 border-t border-charcoal/10 pt-4 text-sm">
                  <div>
                    <p className="text-xs text-mist">{t("adultPrice")}</p>
                    <p className="font-semibold text-ocean">{formatVND(p.adultPrice)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-mist">{t("childPrice")}</p>
                    <p className="font-semibold text-ocean">{formatVND(p.childPrice)}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <aside className="lg:col-span-4">
        <div className="sticky top-28 flex flex-col gap-5 rounded-[26px] bg-ocean p-6 text-white shadow-[0_40px_80px_-40px_rgb(7_26_25/0.8)] sm:p-8">
          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.24em] text-gold-300">{t("eyebrow")}</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={pkg.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-2 font-display text-3xl leading-tight">
                {pkg.name[locale]}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor={`${uid}-date`} className="text-white/55">{tb("visitDate")}</Label>
            <DatePicker id={`${uid}-date`} value={visitDate} onChange={setVisitDate} min={today} max={addDaysISO(today, LIMITS.maxDaysAhead)} className="border-white/15 bg-white/10 text-white" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white/55">{tc("adults")}</span>
              <QuantityStepper tone="dark" label={tc("adults")} value={adults} onChange={setAdults} min={1} max={LIMITS.guests.max} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white/55">{tc("children")}</span>
              <QuantityStepper tone="dark" label={tc("children")} value={children} onChange={setChildren} min={0} max={LIMITS.guests.max} />
            </div>
          </div>
          <div className="border-t border-white/15 pt-5" aria-live="polite">
            <p className="text-[0.65rem] uppercase tracking-[0.24em] text-white/55">{t("total")}</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={total} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="mt-1 font-display text-4xl font-semibold text-gold-300">
                {formatVND(total)}
              </motion.p>
            </AnimatePresence>
            <p className="mt-1 text-xs text-white/55">
              {adults} × {formatVND(pkg.adultPrice)}
              {children ? ` + ${children} × ${formatVND(pkg.childPrice)}` : ""}
            </p>
          </div>
          <Magnetic className="w-full">
            <Button variant="gold" size="lg" className="w-full" onClick={() => openBooking({ type: "BANA_HILLS", itemId: pkg.id, visitDate, adults, children })}>
              {t("book")}
            </Button>
          </Magnetic>
          <p className="text-[0.7rem] leading-relaxed text-white/50">{t("verifyNote")}</p>
        </div>
      </aside>
    </div>
  );
}
