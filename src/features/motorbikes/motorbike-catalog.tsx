"use client";

import { Check } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { SmartImage } from "@/components/ui/smart-image";
import { fromPriceByCategory, motorbikes, rentalTerms, vehicleCategories } from "@/data/motorbikes";
import { useBooking } from "@/features/booking/booking-provider";
import { cn, formatVND } from "@/lib/utils";
import type { AppLocale, Motorbike, VehicleCategory } from "@/types";

type Filter = "all" | VehicleCategory;

/** Compact rental catalogue: type tabs, one small card per model, shared terms below. */
export function MotorbikeCatalog() {
  const t = useTranslations("motorbikes");
  const locale = useLocale() as AppLocale;
  const uid = useId();
  const [filter, setFilter] = useState<Filter>("all");
  const list = filter === "all" ? motorbikes : motorbikes.filter((m) => m.category === filter);
  const tabs: { id: Filter; label: string; from?: number }[] = [
    { id: "all", label: t("all") },
    ...vehicleCategories.map((c) => ({ id: c.id, label: c.label[locale], from: fromPriceByCategory(c.id) })),
  ];

  return (
    <div className="flex flex-col gap-8">
      <LayoutGroup id="bike-filter">
        <div role="tablist" aria-label={t("filterLabel")} className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:self-start sm:rounded-full sm:bg-white/5 sm:p-1">
          {tabs.map((tab) => {
            const selected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${uid}-list`}
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors max-sm:bg-white/5",
                  selected ? "text-ocean" : "text-white/75 hover:text-white",
                )}
              >
                {selected ? <motion.span layoutId="bike-filter-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 400, damping: 34 }} /> : null}
                <span className="relative">{tab.label}</span>
                {tab.from ? (
                  <span className={cn("relative ml-1.5 text-xs font-normal", selected ? "text-ocean/70" : "text-white/45")}>
                    {t("fromShort", { price: formatVND(tab.from) })}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <ul id={`${uid}-list`} role="tabpanel" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
        {list.map((bike) => (
          <li key={bike.id}>
            <BikeCard bike={bike} />
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/70 lg:flex-row lg:items-center lg:justify-between">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {rentalTerms.map((term) => (
            <li key={term.vi} className="flex items-center gap-2">
              <Check className="size-4 text-gold" /> {term[locale]}
            </li>
          ))}
        </ul>
        <p className="text-xs text-white/45">{t("priceNote")}</p>
      </div>
      <PhotoCredits />
    </div>
  );
}

function BikeCard({ bike }: { bike: Motorbike }) {
  const t = useTranslations("motorbikes");
  const tc = useTranslations("common");
  const locale = useLocale() as AppLocale;
  const { openBooking } = useBooking();
  const category = vehicleCategories.find((c) => c.id === bike.category);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-ivory text-charcoal">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <SmartImage
          src={bike.image.src}
          alt={bike.image.alt[locale]}
          fill
          unoptimized={bike.image.src.includes("upload.wikimedia.org")}
          sizes="(min-width:1280px) 20vw, (min-width:1024px) 25vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-emerald">
          {category?.label[locale]}
          {bike.engine === "electric" ? null : ` · ${bike.engine}`}
        </p>
        <h3 className="font-sans text-[0.95rem] font-semibold leading-snug text-ocean sm:text-base">{bike.model}</h3>
        <p className="mt-auto pt-2 text-sm">
          <span className="font-semibold text-ocean">{formatVND(bike.pricePerDay)}</span> <span className="text-xs text-mist">{tc("perDay")}</span>
        </p>
        <Button
          size="sm"
          className="mt-2 h-9 w-full"
          onClick={() => openBooking({ type: "MOTORBIKE", itemId: bike.id, quantity: 1 })}
          aria-label={`${t("rent")} ${bike.model}`}
        >
          {t("rent")}
        </Button>
      </div>
    </article>
  );
}

/** CC BY / CC BY-SA attribution for the model photos. */
function PhotoCredits() {
  const t = useTranslations("motorbikes");
  const credited = motorbikes.filter((m) => m.image.credit);
  if (credited.length === 0) return null;
  return (
    <details className="text-[0.7rem] text-white/40">
      <summary className="cursor-pointer select-none hover:text-white/60">{t("photoCredits")}</summary>
      <p className="mt-2 leading-relaxed">
        {credited.map((m, i) => (
          <span key={m.id}>
            {i > 0 ? " · " : null}
            {m.model}:{" "}
            <a href={m.image.credit!.url} target="_blank" rel="noreferrer noopener" className="underline underline-offset-2 hover:text-white/70">
              {m.image.credit!.author}
            </a>{" "}
            ({m.image.credit!.license})
          </span>
        ))}
      </p>
    </details>
  );
}
