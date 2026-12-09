"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, CircleCheck, MoveHorizontal } from "lucide-react";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { SmartImage } from "@/components/ui/smart-image";
import { combos } from "@/data/combos";
import { useBooking } from "@/features/booking/booking-provider";
import { formatVND } from "@/lib/utils";
import type { AppLocale, ComboPackage } from "@/types";

/**
 * Embla carousel with prev/next buttons, drag/swipe and a progress bar. No
 * scroll hijacking: the page scrolls normally and the track moves on demand.
 */
export function ComboGallery({ intro }: { intro: React.ReactNode }) {
  const t = useTranslations("combos");
  const tc = useTranslations("common");
  const [viewportRef, api] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", dragFree: false, duration: 30 });
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setProgress(Math.max(0, Math.min(1, api.scrollProgress())));
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };
    update();
    api.on("scroll", update).on("select", update).on("reInit", update);
    return () => {
      api.off("scroll", update).off("select", update).off("reInit", update);
    };
  }, [api]);

  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);
  const navBtn =
    "grid size-11 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-ocean disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className="relative py-24 lg:py-32">
      <div className="container-x flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 flex-1">{intro}</div>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={prev} disabled={!canPrev} className={navBtn} aria-label={tc("previous")}>
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={next} disabled={!canNext} className={navBtn} aria-label={tc("next")}>
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
      <div
        ref={viewportRef}
        className="mt-12 overflow-hidden lg:mt-14"
        role="region"
        aria-roledescription="carousel"
        aria-label={t("title")}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") prev();
          if (e.key === "ArrowRight") next();
        }}
      >
        <div className="flex touch-pan-y gap-5 px-5 sm:px-8 lg:px-[max(3rem,calc((100vw-1440px)/2+3rem))]">
          {combos.map((combo, i) => (
            <ComboCard key={combo.id} combo={combo} index={i} />
          ))}
        </div>
      </div>
      <div className="container-x mt-8 flex items-center gap-4 text-xs uppercase tracking-[0.24em] text-white/50">
        <MoveHorizontal className="size-4 shrink-0 text-gold" /> <span className="shrink-0">{t("scrollHint")}</span>
        <span className="relative h-px flex-1 bg-white/15">
          <span className="absolute inset-0 origin-left bg-gold transition-transform duration-150" style={{ transform: `scaleX(${progress})` }} />
        </span>
      </div>
    </div>
  );
}

function ComboCard({ combo, index }: { combo: ComboPackage; index: number }) {
  const t = useTranslations("combos");
  const tc = useTranslations("common");
  const locale = useLocale() as AppLocale;
  const { openBooking } = useBooking();

  return (
    <motion.article
      whileHover="hover"
      initial="rest"
      animate="rest"
      className="group relative flex w-[84vw] max-w-[420px] shrink-0 flex-col overflow-hidden rounded-[26px] bg-ivory text-charcoal sm:w-[380px] lg:w-[400px]"
    >
      <div className="relative aspect-[5/4] overflow-hidden bg-sand lg:aspect-[16/10]">
        <motion.div className="absolute inset-0" variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          <SmartImage src={combo.image.src} alt={combo.image.alt[locale]} fill sizes="400px" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/70 via-transparent to-transparent" />
        <span className="absolute left-5 top-5 font-display text-lg italic text-white/90">0{index + 1}</span>
        {combo.badge ? (
          <span className="absolute right-5 top-5 rounded-full bg-gold px-3 py-1 text-xs font-medium text-ocean-950">{combo.badge[locale]}</span>
        ) : null}
        <p className="absolute bottom-5 left-5 inline-flex items-center gap-2 text-sm font-medium text-white">
          <CalendarDays className="size-4 text-gold-300" /> {combo.duration[locale]}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[1.9rem] leading-tight text-ocean">{combo.name[locale]}</h3>
        <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-600">{t("includes")}</p>
        <ul className="mt-2 space-y-1.5 text-sm text-charcoal/80">
          {combo.includes.map((inc) => (
            <li key={inc.vi} className="flex gap-2"><CircleCheck className="mt-0.5 size-4 shrink-0 text-emerald" />{inc[locale]}</li>
          ))}
        </ul>
        <p className="mt-5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-600">{t("itinerary")}</p>
        <ol className="relative mt-3 space-y-2 border-l border-gold/40 pl-4 text-sm text-charcoal/70">
          {combo.itinerary.map((step) => (
            <li key={step.vi} className="relative before:absolute before:-left-[1.3rem] before:top-2 before:size-2 before:rounded-full before:bg-gold">
              {step[locale]}
            </li>
          ))}
        </ol>
        <div aria-hidden className="min-h-6 flex-1" />
        <div className="flex items-end justify-between gap-4 border-t border-charcoal/10 pt-5">
          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-mist">{tc("from")}</p>
            <p className="font-display text-2xl font-semibold text-ocean">
              {formatVND(combo.pricePerGuest)} <span className="font-sans text-xs font-normal text-mist">{tc("perGuest")}</span>
            </p>
          </div>
          <Button size="sm" className="h-10 px-5" onClick={() => openBooking({ type: "COMBO", itemId: combo.id })}>
            {t("book")}
            <motion.span variants={{ rest: { x: 0 }, hover: { x: 3 } }}>
              <ArrowRight />
            </motion.span>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
