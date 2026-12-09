import {
  Bath,
  CigaretteOff,
  CircleParking,
  Clock,
  ConciergeBell,
  Luggage,
  MapPin,
  Snowflake,
  Star,
  Tv,
  Users,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { MaskReveal, Parallax, Reveal } from "@/components/motion/reveal";
import { SmartImage } from "@/components/ui/smart-image";
import { amenities, hotelFacts, houseRules, nearby, type NearbyCategory } from "@/data/hotel";
import { hotelPhoto } from "@/data/hotel-photos";
import { siteConfig } from "@/lib/site";
import type { AppLocale } from "@/types";
import { ScrollLinkButton } from "./scroll-link-button";
import { SectionHeading } from "./section-heading";

const ICONS: Record<string, LucideIcon> = {
  wifi: Wifi,
  parking: CircleParking,
  snowflake: Snowflake,
  concierge: ConciergeBell,
  luggage: Luggage,
  family: Users,
  nosmoking: CigaretteOff,
  tv: Tv,
  bath: Bath,
};

const GROUPS: NearbyCategory[] = ["transport", "landmark", "beach", "family"];

export async function About() {
  const t = await getTranslations("about");
  const locale = (await getLocale()) as AppLocale;

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden py-24 sm:py-32 lg:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 lg:pr-8">
          <SectionHeading id="about-title" eyebrow={t("eyebrow")} title={t("title")} />
          <Reveal className="mt-10 flex max-w-xl flex-col gap-6 text-charcoal/75" stagger={0.1}>
            <p data-reveal-item className="flex items-center gap-2 text-sm font-medium text-gold-600">
              {Array.from({ length: hotelFacts.stars }, (_, i) => (
                <Star key={i} className="size-4 fill-gold text-gold" aria-hidden />
              ))}
              <span>{t("stars", { count: hotelFacts.stars })}</span>
            </p>
            <p data-reveal-item className="text-lg leading-relaxed text-charcoal">
              {t("lead")}
            </p>
            <p data-reveal-item className="leading-relaxed">
              {t("body")}
            </p>
            <div data-reveal-item className="mt-2">
              <ScrollLinkButton target="#rooms" variant="outline">
                {t("cta")}
              </ScrollLinkButton>
            </div>
          </Reveal>

          <Reveal className="mt-14 border-t border-charcoal/10 pt-10" stagger={0.08}>
            <h3 data-reveal-item className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
              {t("locationTitle")}
            </h3>
            <p data-reveal-item className="mt-4 flex gap-3 text-charcoal">
              <MapPin className="mt-1 size-4 shrink-0 text-emerald" />
              {siteConfig.address.full}
            </p>
            <div data-reveal-item className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {GROUPS.map((group) => (
                <div key={group}>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-mist">{t(`nearbyGroups.${group}`)}</p>
                  <ul className="mt-2 divide-y divide-charcoal/10 text-sm">
                    {nearby
                      .filter((n) => n.category === group)
                      .map((n) => (
                        <li key={n.label.vi} className="flex items-center justify-between gap-4 py-2.5">
                          <span>{n.label[locale]}</span>
                          <span className="shrink-0 font-medium tabular-nums text-ocean">{n.distance}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6">
          <div className="grid grid-cols-6 gap-4 sm:gap-5">
            <MaskReveal parallax={6} className="col-span-6 aspect-[4/5] sm:col-span-5 sm:col-start-2">
              <SmartImage
                src={hotelPhoto("668156141")}
                alt={locale === "vi" ? "Sảnh lễ tân khách sạn Thiên Hân Phát" : "Thien Han Phat Hotel lobby"}
                fill
                sizes="(min-width:1024px) 45vw, 90vw"
                className="object-cover"
              />
            </MaskReveal>
            <Parallax speed={18} className="col-span-3 -mt-28 sm:-mt-40">
              <MaskReveal delay={0.2} className="aspect-[3/4] border-[6px] border-ivory shadow-[0_30px_80px_-30px_rgb(7_26_25/0.5)]">
                <SmartImage
                  src={hotelPhoto("668156144")}
                  alt={locale === "vi" ? "Phòng Đôi Deluxe" : "Deluxe Double Room"}
                  fill
                  sizes="(min-width:1024px) 22vw, 45vw"
                  className="object-cover"
                />
              </MaskReveal>
            </Parallax>
            <Reveal className="col-span-3 flex flex-col justify-end pb-2 sm:pb-6">
              <p className="font-display text-5xl italic text-gold-600 sm:text-6xl">“</p>
              <p className="font-display text-xl leading-snug text-ocean sm:text-2xl">
                {locale === "vi" ? "Một điểm đến, trọn vẹn hành trình." : "One destination, a complete journey."}
              </p>
            </Reveal>
          </div>

          <Reveal className="mt-14 rounded-3xl border border-charcoal/10 bg-white/70 p-6 sm:p-8" stagger={0.04}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">{t("amenitiesTitle")}</h3>
              <span className="text-[0.68rem] text-mist">{t("amenitiesNote")}</span>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 min-[420px]:grid-cols-2 xl:grid-cols-3">
              {amenities.map((a) => {
                const Icon = ICONS[a.icon] ?? ConciergeBell;
                return (
                  <li key={a.icon} data-reveal-item className="flex items-center gap-3 text-sm text-charcoal">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald/10 text-emerald">
                      <Icon className="size-4" />
                    </span>
                    {a.label[locale]}
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 border-t border-charcoal/10 pt-6">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">{t("rulesTitle")}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
                {houseRules.map((r) => (
                  <li key={r.vi} className="flex gap-3">
                    <Clock className="mt-0.5 size-4 shrink-0 text-emerald" />
                    {r[locale]}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
