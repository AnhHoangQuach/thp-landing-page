import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/motion/reveal";
import { TicketPlanner } from "@/features/tickets/ticket-planner";
import { CinematicBanner } from "./cinematic-banner";

export async function BanaHills() {
  const t = await getTranslations("tickets");
  return (
    <section id="tickets" aria-labelledby="tickets-title" className="relative bg-ivory pb-24 sm:pb-32 lg:pb-40">
      <CinematicBanner eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} titleId="tickets-title" />
      <div className="container-x relative z-10 -mt-24 sm:-mt-32">
        <Reveal y={60}>
          <TicketPlanner />
        </Reveal>
      </div>
    </section>
  );
}
