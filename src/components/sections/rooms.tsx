import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { RoomShowcase } from "@/features/hotels/room-showcase";
import { SectionHeading } from "./section-heading";

export async function Rooms() {
  const t = await getTranslations("rooms");
  const tc = await getTranslations("common");
  return (
    <section id="rooms" aria-labelledby="rooms-title" className="relative bg-white py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="mb-16 grid gap-8 lg:mb-24 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="rooms-title" eyebrow={t("eyebrow")} title={t("title")} className="lg:col-span-7" />
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="leading-relaxed text-charcoal/70">{t("lead")}</p>
            <p className="mt-3 text-xs text-mist">{tc("referenceNote")}</p>
          </Reveal>
        </div>
        <Reveal stagger={0.15} y={60}>
          <RoomShowcase />
        </Reveal>
      </div>
    </section>
  );
}
