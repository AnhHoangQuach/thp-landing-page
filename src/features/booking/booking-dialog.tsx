"use client";

import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Drawer } from "vaul";
import { useLockScroll } from "@/components/motion/smooth-scroll";
import { useIsDesktop } from "@/hooks/use-media-query";
import { useBooking } from "./booking-provider";
import { BookingForm } from "./booking-form";

/**
 * One booking surface for the whole site: a centred modal on tablet/desktop and
 * a swipe-to-dismiss bottom sheet on mobile. Every CTA opens it via useBooking().
 */
export function BookingDialog() {
  const { open, setOpen, prefill, session } = useBooking();
  const isDesktop = useIsDesktop();
  const t = useTranslations("booking");
  const tc = useTranslations("common");
  useLockScroll(open);

  const header = (
    <div className="flex flex-col gap-2 pr-10">
      <p className="eyebrow">Thiên Hân Phát</p>
      <Title className="display-md text-ocean">{t(`title.${prefill.type}`)}</Title>
      <Description className="text-sm leading-relaxed text-mist">{t("subtitle")}</Description>
    </div>
  );
  const body = <BookingForm key={session} prefill={prefill} onDone={() => setOpen(false)} />;

  if (!isDesktop) {
    return (
      <Drawer.Root open={open} onOpenChange={setOpen} repositionInputs={false}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-[70] bg-ocean-950/60 backdrop-blur-sm" />
          <Drawer.Content className="fixed inset-x-0 bottom-0 z-[71] flex max-h-[94dvh] flex-col rounded-t-[28px] bg-ivory outline-none">
            <div aria-hidden className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-charcoal/15" />
            <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-0 pt-5 sm:px-8" data-lenis-prevent>
              <Drawer.Close className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white text-ocean" aria-label={tc("close")}>
                <X className="size-4" />
              </Drawer.Close>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 pr-10">
                  <p className="eyebrow">Thiên Hân Phát</p>
                  <Drawer.Title className="display-md text-ocean">{t(`title.${prefill.type}`)}</Drawer.Title>
                  <Drawer.Description className="text-sm leading-relaxed text-mist">{t("subtitle")}</Drawer.Description>
                </div>
                {body}
              </div>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    );
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[70] bg-ocean-950/55 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              />
            </Dialog.Overlay>
            <div className="pointer-events-none fixed inset-0 z-[71] grid place-items-center p-6">
              <Dialog.Content asChild forceMount>
                <motion.div
                  className="pointer-events-auto relative flex max-h-[min(880px,92dvh)] w-full max-w-3xl flex-col overflow-hidden rounded-[28px] bg-ivory shadow-[0_50px_120px_-30px_rgb(7_26_25/0.6)] outline-none"
                  initial={{ opacity: 0, y: 40, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 24, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div aria-hidden className="h-1 w-full shrink-0 bg-gradient-to-r from-ocean via-emerald to-gold" />
                  <Dialog.Close className="absolute right-5 top-6 z-10 grid size-10 place-items-center rounded-full bg-white text-ocean transition hover:rotate-90 hover:bg-ocean hover:text-ivory" aria-label={tc("close")}>
                    <X className="size-4" />
                  </Dialog.Close>
                  <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-8 pt-8" data-lenis-prevent>
                    <div className="flex flex-col gap-8">
                      {header}
                      {body}
                    </div>
                  </div>
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}

const Title = Dialog.Title;
const Description = Dialog.Description;
