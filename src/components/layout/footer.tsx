import { MapPin, Mail, PhoneCall } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { mapsDirectionsUrl, siteConfig, telHref } from "@/lib/site";
import { Logo } from "./logo";
import { NAV_ITEMS } from "./nav-items";

export async function Footer() {
  const t = await getTranslations("footer");
  const tn = await getTranslations("nav");
  const tc = await getTranslations("contact");
  const year = new Date().getFullYear();
  const services = NAV_ITEMS.filter((n) => ["rooms", "motorbikes", "tickets", "combos"].includes(n.key));

  return (
    <footer className="relative overflow-hidden bg-ocean-950 pb-28 pt-20 text-ivory/80 md:pb-12">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-[520px] rounded-full bg-emerald/20 blur-[120px]" />
      <div className="container-x relative">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm font-display text-3xl leading-tight text-white">{t("tagline")}</p>
          </div>
          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold">{t("services")}</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="link-underline hover:text-white">
                    {tn(n.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold">{t("explore")}</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href="#explore" className="link-underline hover:text-white">{tn("explore")}</a></li>
              <li><a href="#about" className="link-underline hover:text-white">{tn("home")}</a></li>
              <li><a href="#contact" className="link-underline hover:text-white">{tn("contact")}</a></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold">{t("contact")}</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                  <span>{siteConfig.address.full}</span>
                </a>
              </li>
              <li className="flex gap-3">
                <PhoneCall className="mt-0.5 size-4 shrink-0 text-gold" />
                {siteConfig.hotline ? <a href={telHref(siteConfig.hotline)} className="hover:text-white">{siteConfig.hotline}</a> : <span className="text-ivory/50">{tc("pending")}</span>}
              </li>
              {siteConfig.email ? (
                <li className="flex gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-gold" />
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-white">{siteConfig.email}</a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-8 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>{t("rights", { year })}</p>
          <p className="max-w-xl md:text-right">{t("disclaimer")}</p>
        </div>
      </div>
    </footer>
  );
}
