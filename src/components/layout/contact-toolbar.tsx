"use client";

import { CalendarCheck, MessageCircle, PhoneCall } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useBooking } from "@/features/booking/booking-provider";
import { siteConfig, telHref } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Desktop: floating vertical toolbar (phone, Zalo, booking).
 * Mobile: sticky bottom booking bar with the same actions.
 * Phone/Zalo buttons only render when the hotel's details are configured.
 */
export function ContactToolbar() {
  const t = useTranslations("toolbar");
  const { openBooking, open } = useBooking();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 480));

  const items = [
    siteConfig.hotline ? { key: "call", href: telHref(siteConfig.hotline), icon: PhoneCall, label: t("call"), external: false } : null,
    siteConfig.zaloUrl ? { key: "zalo", href: siteConfig.zaloUrl, icon: MessageCircle, label: t("zalo"), external: true } : null,
  ].filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      {/* Desktop floating toolbar */}
      <motion.aside
        aria-label={t("label")}
        initial={false}
        animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : 24, pointerEvents: visible ? "auto" : "none" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-8 right-6 z-40 hidden flex-col gap-2 md:flex"
      >
        {items.map(({ key, href, icon: Icon, label, external }) => (
          <motion.a
            key={key}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="group relative grid size-12 place-items-center rounded-full border border-white/60 bg-white/85 text-ocean shadow-[0_15px_40px_-15px_rgb(7_26_25/0.45)] backdrop-blur-xl"
            aria-label={label}
          >
            <Icon className="size-5" />
            <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-ocean px-3 py-1 text-xs text-ivory opacity-0 transition-opacity group-hover:opacity-100">
              {label}
            </span>
          </motion.a>
        ))}
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => openBooking({ type: "HOTEL" })}
          className="group relative grid size-12 place-items-center rounded-full bg-gold text-ocean-950 shadow-[0_15px_40px_-15px_rgb(198_164_119/0.9)]"
          aria-label={t("book")}
        >
          <CalendarCheck className="size-5" />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-ocean px-3 py-1 text-xs text-ivory opacity-0 transition-opacity group-hover:opacity-100">
            {t("book")}
          </span>
        </motion.button>
      </motion.aside>

      {/* Mobile sticky bottom bar */}
      <motion.nav
        aria-label={t("label")}
        initial={false}
        animate={{ y: visible && !open ? 0 : "120%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 md:hidden"
      >
        <div className="flex items-center gap-2 rounded-full border border-white/60 bg-white/90 p-1.5 shadow-[0_20px_50px_-20px_rgb(7_26_25/0.55)] backdrop-blur-xl">
          {items.map(({ key, href, icon: Icon, label, external }) => (
            <a
              key={key}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-sm font-medium text-ocean active:bg-ocean/5"
            >
              <Icon className="size-4" /> {label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => openBooking({ type: "HOTEL" })}
            className={cn(
              "flex h-12 items-center justify-center gap-2 rounded-full bg-ocean px-6 text-sm font-medium text-ivory active:scale-[0.98]",
              items.length ? "flex-[1.4]" : "flex-1",
            )}
          >
            <CalendarCheck className="size-4" /> {t("book")}
          </button>
        </div>
      </motion.nav>
    </>
  );
}
