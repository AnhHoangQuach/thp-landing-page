import { getTranslations } from "next-intl/server";
import { MaskReveal, Reveal } from "@/components/motion/reveal";
import { SmartImage } from "@/components/ui/smart-image";
import { img } from "@/data/images";
import { MotorbikeCatalog } from "@/features/motorbikes/motorbike-catalog";
import { SectionHeading } from "./section-heading";

export async function Motorbikes() {
  const t = await getTranslations("motorbikes");
  const tc = await getTranslations("common");
  return (
    <section id="motorbikes" aria-labelledby="motorbikes-title" className="relative overflow-hidden bg-ocean py-24 text-white sm:py-32 lg:py-40">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 size-[600px] rounded-full bg-emerald/25 blur-[140px]" />
      <div className="container-x relative">
        <div className="mb-14 grid gap-10 lg:mb-20 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="motorbikes-title" tone="light" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} className="lg:col-span-7" />
          <div className="relative hidden lg:col-span-4 lg:col-start-9 lg:block">
            <MaskReveal parallax={8} className="aspect-[4/5] rounded-[2px]">
              <SmartImage src={img.scooterStreet} alt="" fill sizes="30vw" className="object-cover" />
            </MaskReveal>
          </div>
        </div>
        <Reveal>
          <MotorbikeCatalog />
          <p className="mt-8 text-xs text-white/50">{tc("referenceNote")}</p>
        </Reveal>
      </div>
    </section>
  );
}
