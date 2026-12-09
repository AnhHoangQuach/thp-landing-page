import { getTranslations } from "next-intl/server";
import { reviews } from "@/data/reviews";
import { ReviewCarousel } from "./review-carousel";
import { SectionHeading } from "./section-heading";

/** Renders nothing until verified reviews exist in src/data/reviews.ts. */
export async function Reviews() {
  if (reviews.length === 0) return null;
  const t = await getTranslations("reviews");
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading id="reviews-title" eyebrow={t("eyebrow")} title={t("title")} size="md" className="mb-14" />
        <ReviewCarousel reviews={reviews} />
      </div>
    </section>
  );
}
