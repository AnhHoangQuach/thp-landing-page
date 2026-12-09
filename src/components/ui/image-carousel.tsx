"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { SmartImage } from "./smart-image";

export interface CarouselImage {
  src: string;
  alt: string;
}

interface ImageCarouselProps {
  images: CarouselImage[];
  sizes: string;
  className?: string;
  imageClassName?: string;
  startIndex?: number;
  onImageClick?: (index: number) => void;
  label: string;
  fit?: "cover" | "contain";
  priority?: boolean;
}

/** Swipeable Embla gallery with prev/next arrows and dots. */
export function ImageCarousel({ images, sizes, className, imageClassName, startIndex = 0, onImageClick, label, fit = "cover", priority }: ImageCarouselProps) {
  const t = useTranslations("common");
  const tr = useTranslations("rooms");
  const [viewportRef, api] = useEmblaCarousel({ loop: images.length > 1, startIndex, duration: 28 });
  const [selected, setSelected] = useState(startIndex);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    api.on("select", onSelect).on("reInit", onSelect);
    return () => {
      api.off("select", onSelect).off("reInit", onSelect);
    };
  }, [api]);

  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);

  return (
    <div
      className={cn("group/carousel relative overflow-hidden", className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }}
    >
      <div ref={viewportRef} className="h-full overflow-hidden">
        <div className="flex h-full touch-pan-y">
          {images.map((image, i) => (
            <div key={`${image.src}-${i}`} className="relative h-full min-w-0 flex-[0_0_100%]" role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${images.length}`}>
              {onImageClick ? (
                <button type="button" className="absolute inset-0 cursor-zoom-in" onClick={() => onImageClick(i)} aria-label={tr("openImage", { index: i + 1 })}>
                  <SmartImage src={image.src} alt={image.alt} fill sizes={sizes} priority={priority && i === 0} className={cn(fit === "cover" ? "object-cover" : "object-contain", imageClassName)} />
                </button>
              ) : (
                <SmartImage src={image.src} alt={image.alt} fill sizes={sizes} priority={priority && i === 0} className={cn(fit === "cover" ? "object-cover" : "object-contain", imageClassName)} />
              )}
            </div>
          ))}
        </div>
      </div>
      {images.length > 1 ? (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label={t("previous")}
            className="absolute left-3 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ocean shadow-md backdrop-blur transition hover:bg-white active:scale-95 md:size-10 md:opacity-80 md:group-hover/carousel:opacity-100 md:focus-visible:opacity-100"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={t("next")}
            className="absolute right-3 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ocean shadow-md backdrop-blur transition hover:bg-white active:scale-95 md:size-10 md:opacity-80 md:group-hover/carousel:opacity-100 md:focus-visible:opacity-100"
          >
            <ChevronRight className="size-4" />
          </button>
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {images.map((image, i) => (
              <button
                key={`dot-${image.src}-${i}`}
                type="button"
                onClick={() => api?.scrollTo(i)}
                aria-label={`${i + 1} / ${images.length}`}
                aria-current={i === selected ? "true" : undefined}
                className={cn("pointer-events-auto h-1.5 rounded-full bg-white transition-all duration-500", i === selected ? "w-6 opacity-100" : "w-1.5 opacity-60")}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
