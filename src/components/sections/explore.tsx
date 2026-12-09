import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { destinations } from "@/data/destinations";
import type { AppLocale } from "@/types";
import { DestinationCard } from "./destination-card";
import { ScrollLinkButton } from "./scroll-link-button";
import { SectionHeading } from "./section-heading";

/** Editorial bento layout — spans chosen per position for an asymmetric rhythm. */
const LAYOUT = [
  "md:col-span-4 md:row-span-2", // Mỹ Khê
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-3 md:row-span-2", // Sơn Trà
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-2",
  "md:col-span-4",
];

export async function Explore() {
  const t = await getTranslations("explore");
  const locale = (await getLocale()) as AppLocale;
  return (
    <section id="explore" aria-labelledby="explore-title" className="relative bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="explore-title" eyebrow={t("eyebrow")} title={t("title")} className="lg:col-span-8" />
          <Reveal className="lg:col-span-4">
            <p className="leading-relaxed text-charcoal/70">{t("lead")}</p>
            <div className="mt-6">
              <ScrollLinkButton target="#motorbikes" variant="outline">
                {t("plan")}
              </ScrollLinkButton>
            </div>
          </Reveal>
        </div>
        <Reveal className="grid auto-rows-[260px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[240px] md:grid-cols-6 lg:auto-rows-[280px] lg:gap-5" stagger={0.07} y={50}>
          {destinations.map((d, i) => (
            <div key={d.id} data-reveal-item className={LAYOUT[i] ?? "md:col-span-2"}>
              <DestinationCard
                name={d.name[locale]}
                kicker={d.kicker[locale]}
                description={d.description[locale]}
                distance={`${d.distance[locale]} ${t("fromHotel")}`}
                image={d.image.src}
                alt={d.image.alt[locale]}
                index={i}
                large={i === 0 || i === 3}
              />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
