import { Bike, Clock, ConciergeBell, MapPin, CircleParking, Snowflake, Ticket, Wifi, type LucideIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { MaskReveal, Parallax, Reveal } from "@/components/motion/reveal";
import { SmartImage } from "@/components/ui/smart-image";
import { amenities, hotelFacts, nearby } from "@/data/hotel";
import { img } from "@/data/images";
import { siteConfig } from "@/lib/site";
import type { AppLocale } from "@/types";
import { ScrollLinkButton } from "./scroll-link-button";
import { SectionHeading } from "./section-heading";

const ICONS: Record<string, LucideIcon> = {
  wifi: Wifi,
  snowflake: Snowflake,
  concierge: ConciergeBell,
  bike: Bike,
  ticket: Ticket,
  parking: CircleParking,
};

export async function About() {
  const t = await getTranslations("about");
  const locale = (await getLocale()) as AppLocale;

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 lg:pr-8">
          <SectionHeading id="about-title" eyebrow={t("eyebrow")} title={t("title")} />
          <Reveal className="mt-10 flex max-w-xl flex-col gap-6 text-charcoal/75" stagger={0.1}>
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

          <Reveal className="mt-16 grid gap-10 border-t border-charcoal/10 pt-10 sm:grid-cols-2" stagger={0.12}>
            <div data-reveal-item>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">{t("locationTitle")}</h3>
              <p className="mt-4 flex gap-3 text-charcoal">
                <MapPin className="mt-1 size-4 shrink-0 text-emerald" />
                {siteConfig.address.full}
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-mist">{t("checkIn")}</dt>
                  <dd className="mt-1 flex items-center gap-2 font-medium text-ocean"><Clock className="size-3.5" />{hotelFacts.checkIn}</dd>
                </div>
                <div>
                  <dt className="text-mist">{t("checkOut")}</dt>
                  <dd className="mt-1 flex items-center gap-2 font-medium text-ocean"><Clock className="size-3.5" />{hotelFacts.checkOut}</dd>
                </div>
              </dl>
            </div>
            <div data-reveal-item>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">{t("nearbyTitle")}</h3>
              <ul className="mt-4 divide-y divide-charcoal/10 text-sm">
                {nearby.map((n) => (
                  <li key={n.label.vi} className="flex items-center justify-between py-2.5">
                    <span>{n.label[locale]}</span>
                    <span className="font-medium tabular-nums text-ocean">{n.distance}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6">
          <div className="grid grid-cols-6 gap-4 sm:gap-5">
            <MaskReveal parallax={6} className="col-span-6 aspect-[4/5] rounded-[2px] sm:col-span-5 sm:col-start-2 lg:aspect-[4/5]">
              <SmartImage src={img.lobby} alt={locale === "vi" ? "Sảnh khách sạn (ảnh minh họa)" : "Hotel lobby (illustrative)"} fill sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" />
            </MaskReveal>
            <Parallax speed={18} className="col-span-3 -mt-28 sm:-mt-40 sm:col-span-3">
              <MaskReveal delay={0.2} className="aspect-[3/4] border-[6px] border-ivory shadow-[0_30px_80px_-30px_rgb(7_26_25/0.5)]">
                <SmartImage src={img.roomSunlight} alt={locale === "vi" ? "Phòng nghỉ (ảnh minh họa)" : "Guest room (illustrative)"} fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover" />
              </MaskReveal>
            </Parallax>
            <Reveal className="col-span-3 flex flex-col justify-end pb-2 sm:pb-6">
              <p className="font-display text-5xl italic text-gold-600 sm:text-6xl">“</p>
              <p className="font-display text-xl leading-snug text-ocean sm:text-2xl">
                {locale === "vi" ? "Một điểm đến, trọn vẹn hành trình." : "One destination, a complete journey."}
              </p>
            </Reveal>
          </div>

          <Reveal className="mt-14 rounded-3xl border border-charcoal/10 bg-white/60 p-6 sm:p-8" stagger={0.05}>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">{t("amenitiesTitle")}</h3>
              <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[0.65rem] font-medium text-gold-600">{t("amenitiesNote")}</span>
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
