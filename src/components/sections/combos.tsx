import { getTranslations } from "next-intl/server";
import { ComboGallery } from "@/features/combos/combo-gallery";
import { SectionHeading } from "./section-heading";

export async function Combos() {
  const t = await getTranslations("combos");
  const tc = await getTranslations("common");
  return (
    <section id="combos" aria-labelledby="combos-title" className="relative bg-ocean-950 text-white">
      <div aria-hidden className="pointer-events-none absolute right-0 top-0 size-[700px] rounded-full bg-emerald/20 blur-[160px]" />
      <ComboGallery
        intro={
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading id="combos-title" tone="light" eyebrow={t("eyebrow")} title={t("title")} size="md" className="lg:col-span-7" />
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="leading-relaxed text-white/70">{t("lead")}</p>
              <p className="mt-3 text-xs text-white/45">{tc("referenceNote")}</p>
            </div>
          </div>
        }
      />
    </section>
  );
}
