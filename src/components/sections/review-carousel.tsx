"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { SmartImage } from "@/components/ui/smart-image";
import type { Review } from "@/types";

export function ReviewCarousel({ reviews }: { reviews: Review[] }) {
  const t = useTranslations("reviews");
  const tc = useTranslations("common");
  const [ref, api] = useEmblaCarousel({ align: "start", loop: reviews.length > 2 });
  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={t("title")}>
      <div ref={ref} className="overflow-hidden">
        <div className="-ml-5 flex touch-pan-y">
          {reviews.map((r) => (
            <figure key={r.id} className="min-w-0 flex-[0_0_90%] pl-5 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
              <div className="flex h-full flex-col rounded-[22px] border border-charcoal/10 bg-ivory p-7">
                <Quote className="size-8 text-gold" aria-hidden />
                <div className="mt-4 flex gap-0.5" role="img" aria-label={t("rating", { rating: r.rating })}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className={i < r.rating ? "size-4 fill-gold text-gold" : "size-4 text-charcoal/20"} />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 font-display text-xl leading-snug text-ocean">“{r.content}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-charcoal/10 pt-5">
                  {r.photo ? (
                    <span className="relative size-11 overflow-hidden rounded-full">
                      <SmartImage src={r.photo} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                  ) : null}
                  <span>
                    <span className="block font-medium text-charcoal">{r.name}</span>
                    <span className="block text-xs text-mist">
                      {r.origin ? `${r.origin} · ` : ""}
                      {t("verified", { source: r.source })}
                    </span>
                  </span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
      <div className="mt-8 flex gap-2">
        <button type="button" onClick={() => api?.scrollPrev()} aria-label={tc("previous")} className="grid size-11 place-items-center rounded-full border border-charcoal/15 text-ocean transition hover:bg-ocean hover:text-ivory">
          <ChevronLeft className="size-4" />
        </button>
        <button type="button" onClick={() => api?.scrollNext()} aria-label={tc("next")} className="grid size-11 place-items-center rounded-full border border-charcoal/15 text-ocean transition hover:bg-ocean hover:text-ivory">
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
