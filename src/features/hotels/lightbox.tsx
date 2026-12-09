"use client";

import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { ImageCarousel, type CarouselImage } from "@/components/ui/image-carousel";

/** Fullscreen swipeable image viewer. */
export function Lightbox({ images, index, onClose, label }: { images: CarouselImage[]; index: number | null; onClose: () => void; label: string }) {
  const t = useTranslations("common");
  const open = index !== null;
  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div className="fixed inset-0 z-[90] bg-ocean-950/95" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[91] flex flex-col p-4 outline-none sm:p-10"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <Dialog.Title className="sr-only">{label}</Dialog.Title>
                <Dialog.Description className="sr-only">{label}</Dialog.Description>
                <Dialog.Close className="ml-auto grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-ocean" aria-label={t("close")}>
                  <X className="size-5" />
                </Dialog.Close>
                <ImageCarousel images={images} startIndex={index ?? 0} sizes="100vw" fit="contain" label={label} className="mt-4 flex-1 [&_.group\/carousel]:h-full" />
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
