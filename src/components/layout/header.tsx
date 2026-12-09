"use client";

import { Menu, PhoneCall, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { useLockScroll, useSmoothScroll } from "@/components/motion/smooth-scroll";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/features/booking/booking-provider";
import { useActiveSection } from "@/hooks/use-active-section";
import { siteConfig, telHref } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { NAV_ITEMS } from "./nav-items";

const SECTION_IDS = NAV_ITEMS.map((n) => n.id);

export function Header() {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const { openBooking } = useBooking();
  const { scrollTo } = useSmoothScroll();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = useActiveSection(SECTION_IDS);
  useLockScroll(menuOpen);

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 40));

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const go = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollTo(id === "top" ? 0 : `#${id}`);
    history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
  };

  const light = !solid && !menuOpen;
  const indicator = hovered ?? active;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter,color] duration-500 ease-out-expo",
          solid ? "bg-ivory/85 shadow-[0_1px_0_rgb(28_37_36/0.08)] backdrop-blur-xl" : "bg-transparent",
          menuOpen && "bg-ivory",
        )}
      >
        <div className={cn("container-x flex items-center justify-between gap-6 transition-[height] duration-500", solid ? "h-[68px]" : "h-[84px]")}>
          <a href="#top" onClick={go("top")} aria-label="Thiên Hân Phát Hotel" className={cn("shrink-0", light ? "text-white" : "text-ocean")}>
            <Logo tone={light ? "light" : "dark"} />
          </a>

          <nav aria-label={t("mainNav")} className="hidden min-w-0 xl:block">
            <ul className="flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
              {NAV_ITEMS.map((item) => (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    onMouseEnter={() => setHovered(item.id)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={cn(
                      "relative block whitespace-nowrap px-2 py-2 text-[0.8rem] font-medium transition-colors 2xl:px-3 2xl:text-[0.82rem]",
                      light ? "text-white/85 hover:text-white" : "text-charcoal/75 hover:text-ocean",
                      active === item.id && (light ? "text-white" : "text-ocean"),
                    )}
                  >
                    {t(item.key)}
                    {indicator === item.id ? (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-2 -bottom-0.5 h-px bg-gold 2xl:inset-x-3"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <LanguageSwitcher tone={light ? "light" : "dark"} className="hidden sm:flex" />
            {siteConfig.hotline ? (
              <a
                href={telHref(siteConfig.hotline)}
                className={cn("hidden items-center gap-2 text-sm font-medium lg:flex", light ? "text-white" : "text-ocean")}
              >
                <PhoneCall className="size-4 text-gold" /> {siteConfig.hotline}
              </a>
            ) : null}
            <Magnetic className="hidden sm:inline-flex">
              <Button variant={light ? "gold" : "primary"} size="md" onClick={() => openBooking({ type: "HOTEL" })}>
                {tc("bookNow")}
              </Button>
            </Magnetic>
            <button
              type="button"
              className={cn("grid size-11 place-items-center rounded-full xl:hidden", light ? "text-white" : "text-ocean")}
              aria-label={menuOpen ? t("closeMenu") : t("menu")}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={menuOpen ? "x" : "m"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label={t("mainNav")}
            className="fixed inset-0 z-40 flex flex-col bg-ivory pt-[84px] xl:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="container-x flex flex-1 flex-col justify-between overflow-y-auto pb-10 pt-6">
              <ul className="flex flex-col">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-charcoal/10"
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      className={cn("flex items-baseline justify-between py-4 font-display text-[2rem] leading-none", active === item.id ? "text-emerald" : "text-ocean")}
                    >
                      {t(item.key)}
                      <span className="font-sans text-xs text-mist">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.5 } }} className="mt-8 flex flex-col gap-5">
                <LanguageSwitcher />
                <Button size="lg" onClick={() => { setMenuOpen(false); openBooking({ type: "HOTEL" }); }}>
                  {tc("bookNow")}
                </Button>
                <p className="text-sm text-mist">{siteConfig.address.full}</p>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
