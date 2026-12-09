import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { MotorbikeCatalog } from "@/features/motorbikes/motorbike-catalog";
import { SectionHeading } from "./section-heading";

export async function Motorbikes() {
  const t = await getTranslations("motorbikes");
  return (
    <section id="motorbikes" aria-labelledby="motorbikes-title" className="relative overflow-hidden bg-ocean py-24 text-white sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 size-[600px] rounded-full bg-emerald/25 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeading id="motorbikes-title" tone="light" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} className="mb-10 max-w-3xl lg:mb-12" />
        <Reveal>
          <MotorbikeCatalog />
        </Reveal>
      </div>
    </section>
  );
}
