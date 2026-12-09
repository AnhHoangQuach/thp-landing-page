"use client";

import { ArrowDown, ChevronLeft, ChevronRight, MapPin, Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { useSmoothScroll } from "@/components/motion/smooth-scroll";
import { Button } from "@/components/ui/button";
import { SmartImage } from "@/components/ui/smart-image";
import { img } from "@/data/images";
import { hotelPhoto } from "@/data/hotel-photos";
import { useBooking } from "@/features/booking/booking-provider";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const SLIDES = [
  { src: img.goldenBridge, alt: "Cầu Vàng, Bà Nà Hills", caption: "Bà Nà Hills" },
  { src: img.dragonBridge, alt: "Cầu Rồng bên sông Hàn", caption: "Cầu Rồng · Sông Hàn" },
  { src: hotelPhoto("668156141"), alt: "Sảnh khách sạn Thiên Hân Phát", caption: "Thiên Hân Phát Hotel" },
  { src: img.cityBeachAerial, alt: "Biển và thành phố Đà Nẵng nhìn từ trên cao", caption: "Biển Mỹ Khê" },
  { src: img.hoiAnLanterns, alt: "Đèn lồng phố cổ Hội An", caption: "Phố cổ Hội An" },
];
const INTERVAL = 6500;

export function Hero() {
  const t = useTranslations("hero");
  const tc = useTranslations("common");
  const { openBooking } = useBooking();
  const { scrollTo } = useSmoothScroll();
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const autoplay = !paused && !reduced;

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [index, autoplay]);

  // Intro: masked headline, staggered content, scroll parallax.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.15 });
        tl.from("[data-hero-line]", { yPercent: 115, duration: 1.6, stagger: 0.12 })
          .from("[data-hero-fade]", { autoAlpha: 0, y: 24, duration: 1.2, stagger: 0.08 }, "-=1.1")
          .from("[data-hero-frame]", { scale: 1.08, duration: 2.4, ease: "power3.out" }, 0);

        gsap.to("[data-hero-media]", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-content]", {
          yPercent: -12,
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Crossfade + slow zoom on the active slide.
  useGSAP(
    () => {
      const slides = gsap.utils.toArray<HTMLElement>("[data-slide]", root.current);
      slides.forEach((slide, i) => {
        const active = i === index;
        gsap.to(slide, { autoAlpha: active ? 1 : 0, duration: reduced ? 0 : 1.8, ease: "power2.inOut", overwrite: "auto" });
        if (active && !reduced) {
          gsap.fromTo(slide.querySelector("[data-slide-img]"), { scale: 1.14 }, { scale: 1, duration: INTERVAL / 1000 + 2, ease: "none", overwrite: "auto" });
        }
      });
    },
    { scope: root, dependencies: [index, reduced] },
  );

  return (
    <section ref={root} id="top" aria-label={t("eyebrow")} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ocean-950 text-white">
      <div data-hero-media className="absolute inset-0 -z-10 will-change-transform">
        <div data-hero-frame className="absolute inset-0">
          {SLIDES.map((slide, i) => (
            <div key={slide.src} data-slide className={cn("absolute inset-0", i === 0 ? "opacity-100" : "invisible opacity-0")} aria-hidden={i !== index}>
              <div data-slide-img className="absolute inset-0 will-change-transform">
                <SmartImage
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={i === 0}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  sizes="100vw"
                  quality={75}
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(7_26_25/0.55)_0%,rgb(7_26_25/0.15)_35%,rgb(7_26_25/0.35)_65%,rgb(7_26_25/0.9)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_15%_70%,rgb(18_60_58/0.55),transparent_70%)]" />
        <div className="grain absolute inset-0" />
      </div>

      <div data-hero-content className="container-x relative flex flex-1 flex-col justify-end pb-60 pt-36 sm:pb-64 lg:pb-[18rem]">
        <div className="max-w-6xl">
          <p data-hero-fade className="eyebrow eyebrow-light mb-6">{t("eyebrow")}</p>
          <h1 className="display-xl font-medium text-white">
            <span className="-mt-[0.18em] block overflow-hidden pb-[0.04em] pt-[0.18em]">
              <span data-hero-line className="block">{t("line1")}</span>
            </span>
            <span className="-mt-[0.18em] block overflow-hidden pb-[0.12em] pt-[0.18em]">
              <span data-hero-line className="block italic text-gold-300">{t("line2")}</span>
            </span>
          </h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,32rem)_1fr] lg:items-end">
            <p data-hero-fade className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {t("description")}
            </p>
            <div data-hero-fade className="flex flex-wrap items-center gap-3 lg:justify-end">
              <Magnetic>
                <Button variant="gold" size="lg" onClick={() => scrollTo("#explore")}>
                  {t("primary")}
                </Button>
              </Magnetic>
              <Magnetic>
                <Button variant="outline-light" size="lg" onClick={() => openBooking({ type: "HOTEL" })}>
                  {t("secondary")}
                </Button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      {/* Slide meta + controls */}
      <div className="container-x pointer-events-none absolute inset-x-0 bottom-40 flex items-end justify-end gap-6 lg:justify-between lg:bottom-[12.5rem]">
        <p data-hero-fade className="hidden min-w-0 items-center gap-2 text-xs uppercase tracking-[0.24em] text-white/70 lg:flex">
          <MapPin className="size-3.5 text-gold" /> {t("location")} — <span className="text-white">{SLIDES[index]?.caption}</span>
        </p>
        <div data-hero-fade className="pointer-events-auto flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
            className="grid size-9 place-items-center rounded-full border border-white/25 text-white/80 transition hover:bg-white hover:text-ocean"
            aria-label={tc("previous")}
          >
            <ChevronLeft className="size-4" />
          </button>
          <div className="flex items-center gap-1.5 sm:gap-2">
            {SLIDES.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={t("slideLabel", { index: i + 1, total: SLIDES.length })}
                aria-current={i === index ? "true" : undefined}
                className="group relative h-6 w-7 sm:w-10"
              >
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/30" />
                <span
                  key={`${i}-${index}-${autoplay}`}
                  className={cn("absolute left-0 top-1/2 h-px -translate-y-1/2 bg-gold", i === index ? "w-full" : "w-0")}
                  style={i === index && autoplay ? { animation: `hero-progress ${INTERVAL}ms linear` } : undefined}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % SLIDES.length)}
            className="grid size-9 place-items-center rounded-full border border-white/25 text-white/80 transition hover:bg-white hover:text-ocean"
            aria-label={tc("next")}
          >
            <ChevronRight className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="grid size-9 place-items-center rounded-full border border-white/25 text-white/80 transition hover:bg-white hover:text-ocean"
            aria-label={paused ? t("play") : t("pause")}
          >
            {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo("#about")}
        className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-white/60 xl:flex"
        aria-label={t("scroll")}
      >
        <span className="relative h-12 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-dot bg-gold" />
        </span>
        <ArrowDown className="size-3" />
      </button>
      <style>{`@keyframes hero-progress{from{width:0}to{width:100%}}`}</style>
    </section>
  );
}
