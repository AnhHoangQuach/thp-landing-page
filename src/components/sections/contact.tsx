import { Mail, MapPin, MessageCircle, Navigation, PhoneCall } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { MaskReveal, Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/features/booking/contact-form";
import { mapsDirectionsUrl, mapsEmbedUrl, siteConfig, telHref } from "@/lib/site";
import { SectionHeading } from "./section-heading";

export async function Contact() {
  const t = await getTranslations("contact");
  const tc = await getTranslations("common");

  const rows = [
    { icon: MapPin, label: t("address"), value: siteConfig.address.full, href: mapsDirectionsUrl, external: true },
    { icon: PhoneCall, label: t("hotline"), value: siteConfig.hotline, href: siteConfig.hotline ? telHref(siteConfig.hotline) : undefined },
    { icon: MessageCircle, label: tc("zalo"), value: siteConfig.zaloUrl ? "Zalo" : "", href: siteConfig.zaloUrl || undefined, external: true },
    { icon: Mail, label: t("email"), value: siteConfig.email, href: siteConfig.email ? `mailto:${siteConfig.email}` : undefined },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-ivory-200 py-24 sm:py-32 lg:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading id="contact-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} size="md" />
          <Reveal as="ul" className="mt-10 divide-y divide-charcoal/10 border-y border-charcoal/10" stagger={0.06}>
            {rows.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label} data-reveal-item className="flex items-center gap-4 py-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ocean text-gold">
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.65rem] uppercase tracking-[0.2em] text-mist">{label}</p>
                  {value && href ? (
                    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="link-underline font-medium text-ocean">
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-mist">{t("pending")}</p>
                  )}
                </div>
              </li>
            ))}
          </Reveal>
          <div className="mt-8">
            <Button asChild variant="primary" size="lg">
              <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer">
                <Navigation /> {t("directions")}
              </a>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-7">
          <MaskReveal className="aspect-[16/10] overflow-hidden rounded-[22px] bg-sand">
            <iframe
              title={t("mapTitle")}
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[35%] contrast-[1.05]"
              allowFullScreen
            />
          </MaskReveal>
          <Reveal className="rounded-[22px] bg-white p-6 sm:p-8">
            <h3 className="font-display text-3xl text-ocean">{t("form.title")}</h3>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
