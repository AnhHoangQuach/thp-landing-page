import { Building, Landmark, Plane, WavesHorizontal, type LucideIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { nearby } from "@/data/hotel";
import type { AppLocale } from "@/types";

const ICONS: LucideIcon[] = [Plane, Building, Landmark, WavesHorizontal];

/** "How close is everything?" — the four distances guests ask about first. */
export async function LocationHighlights() {
  const t = await getTranslations("location");
  const locale = (await getLocale()) as AppLocale;
  const items = nearby.filter((n) => n.highlight).slice(0, 4);

  return (
    <section aria-labelledby="location-title" className="container-x pt-16 sm:pt-20">
      <h2 id="location-title" className="sr-only">
        {t("title")}
      </h2>
      <Reveal as="ul" stagger={0.08} className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-charcoal/10 bg-charcoal/10 lg:grid-cols-4">
        {items.map((item, i) => {
          const Icon = ICONS[i] ?? Landmark;
          return (
            <li key={item.label.vi} data-reveal-item className="flex flex-col gap-3 bg-ivory p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-7">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ocean text-gold sm:size-12">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-3xl font-semibold leading-none text-ocean sm:text-4xl">{item.distance}</p>
                <p className="mt-1.5 text-sm leading-snug text-charcoal/70">{item.label[locale]}</p>
              </div>
            </li>
          );
        })}
      </Reveal>
      <p className="mt-3 text-center text-xs text-mist">{t("note")}</p>
    </section>
  );
}
