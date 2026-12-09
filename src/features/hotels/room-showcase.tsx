"use client";

import { ArrowUpRight, BedDouble, Check, Eye, Maximize2, Users, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ImageCarousel } from "@/components/ui/image-carousel";
import { rooms } from "@/data/rooms";
import { useBooking } from "@/features/booking/booking-provider";
import { cn, formatVND } from "@/lib/utils";
import type { AppLocale, Room } from "@/types";
import { Lightbox } from "./lightbox";

export function RoomShowcase() {
  const [detail, setDetail] = useState<Room | null>(null);
  return (
    <>
      <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:gap-x-12">
        {rooms.map((room, i) => (
          <div key={room.id} data-reveal-item className={cn(i % 2 === 1 && "md:mt-24")}>
            <RoomCard room={room} index={i} onDetails={() => setDetail(room)} />
          </div>
        ))}
      </div>
      <RoomDialog room={detail} onClose={() => setDetail(null)} />
    </>
  );
}

function RoomCard({ room, index, onDetails }: { room: Room; index: number; onDetails: () => void }) {
  const t = useTranslations("rooms");
  const tc = useTranslations("common");
  const locale = useLocale() as AppLocale;
  const { openBooking } = useBooking();
  const images = room.images.map((im) => ({ src: im.src, alt: im.alt[locale] }));

  return (
    <motion.article
      className="group flex flex-col"
      whileHover="hover"
      initial="rest"
      animate="rest"
      aria-labelledby={`room-${room.id}`}
    >
      <div className="relative overflow-hidden">
        <motion.div variants={{ rest: { scale: 1 }, hover: { scale: 1.015 } }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <ImageCarousel images={images} sizes="(min-width: 768px) 46vw, 100vw" className="aspect-[4/3] bg-sand" label={t("gallery", { name: room.name[locale] })} />
        </motion.div>
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 font-display text-sm italic text-ocean backdrop-blur">
          0{index + 1}
        </span>
      </div>
      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <h3 id={`room-${room.id}`} className="font-display text-3xl text-ocean sm:text-4xl">{room.name[locale]}</h3>
          <p className="mt-1 text-sm text-mist">{room.summary[locale]}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[0.65rem] uppercase tracking-[0.2em] text-mist">{tc("from")}</p>
          <p className="font-display text-2xl font-semibold text-ocean">{formatVND(room.pricePerNight)}</p>
          <p className="text-xs text-mist">{tc("perNight")}</p>
        </div>
      </div>
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-y border-charcoal/10 py-4 text-sm text-charcoal/80">
        <li className="flex items-center gap-2"><Maximize2 className="size-4 text-emerald" /> {room.size} m²</li>
        <li className="flex items-center gap-2"><BedDouble className="size-4 text-emerald" /> {room.bed[locale]}</li>
        <li className="flex items-center gap-2"><Users className="size-4 text-emerald" /> {t("maxGuests", { count: room.maxGuests })}</li>
      </ul>
      <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-charcoal/70">{room.description[locale]}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={() => openBooking({ type: "HOTEL", itemId: room.id })}>{t("book")}</Button>
        <Button variant="outline" onClick={onDetails}>
          {t("details")}
          <motion.span variants={{ rest: { x: 0, y: 0 }, hover: { x: 2, y: -2 } }}>
            <ArrowUpRight />
          </motion.span>
        </Button>
      </div>
    </motion.article>
  );
}

function RoomDialog({ room, onClose }: { room: Room | null; onClose: () => void }) {
  const t = useTranslations("rooms");
  const tc = useTranslations("common");
  const locale = useLocale() as AppLocale;
  const { openBooking } = useBooking();
  const [lightbox, setLightbox] = useState<number | null>(null);
  const images = room?.images.map((im) => ({ src: im.src, alt: im.alt[locale] })) ?? [];

  return (
    <>
      <Dialog.Root open={Boolean(room)} onOpenChange={(o) => !o && onClose()}>
        <AnimatePresence>
          {room ? (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div className="fixed inset-0 z-[70] bg-ocean-950/60 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
              </Dialog.Overlay>
              <div className="pointer-events-none fixed inset-0 z-[71] flex items-end justify-center md:items-center md:p-6">
                <Dialog.Content asChild forceMount>
                  <motion.div
                    className="pointer-events-auto relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[28px] bg-ivory outline-none md:grid md:max-h-[88dvh] md:grid-cols-[1.15fr_1fr] md:rounded-[28px]"
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 40 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ImageCarousel
                      images={images}
                      sizes="(min-width: 768px) 55vw, 100vw"
                      className="aspect-[4/3] shrink-0 bg-sand md:aspect-auto md:h-full"
                      label={t("gallery", { name: room.name[locale] })}
                      onImageClick={setLightbox}
                    />
                    <div className="min-h-0 flex-1 overflow-y-auto p-6 sm:p-8" data-lenis-prevent>
                      <Dialog.Close className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-white/90 text-ocean shadow backdrop-blur transition hover:bg-ocean hover:text-ivory" aria-label={tc("close")}>
                        <X className="size-4" />
                      </Dialog.Close>
                      <p className="eyebrow">{t("eyebrow")}</p>
                      <Dialog.Title className="display-md mt-3 text-ocean">{room.name[locale]}</Dialog.Title>
                      <Dialog.Description className="mt-4 leading-relaxed text-charcoal/75">{room.description[locale]}</Dialog.Description>
                      <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-charcoal/10 py-5 text-sm">
                        <div><dt className="text-mist">{t("size")}</dt><dd className="mt-1 font-medium text-ocean">{room.size} m²</dd></div>
                        <div><dt className="text-mist">{t("bed")}</dt><dd className="mt-1 font-medium text-ocean">{room.bed[locale]}</dd></div>
                        <div><dt className="text-mist">{tc("guests")}</dt><dd className="mt-1 font-medium text-ocean">{t("maxGuests", { count: room.maxGuests })}</dd></div>
                        <div><dt className="text-mist">{t("view")}</dt><dd className="mt-1 font-medium text-ocean">{room.view[locale]}</dd></div>
                      </dl>
                      <h4 className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">{t("amenities")}</h4>
                      <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
                        {room.amenities.map((a) => (
                          <li key={a.vi} className="flex items-center gap-2"><Check className="size-3.5 text-emerald" />{a[locale]}</li>
                        ))}
                      </ul>
                      <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-[0.65rem] uppercase tracking-[0.2em] text-mist">{tc("referencePrice")}</p>
                          <p className="font-display text-3xl font-semibold text-ocean">
                            {formatVND(room.pricePerNight)} <span className="font-sans text-sm font-normal text-mist">{tc("perNight")}</span>
                          </p>
                        </div>
                        <Button
                          size="lg"
                          onClick={() => {
                            onClose();
                            openBooking({ type: "HOTEL", itemId: room.id });
                          }}
                        >
                          {t("book")}
                        </Button>
                      </div>
                      <button type="button" onClick={() => setLightbox(0)} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald hover:underline">
                        <Eye className="size-4" /> {t("gallery", { name: room.name[locale] })}
                      </button>
                      <p className="mt-4 text-xs text-mist">{tc("referenceNote")}</p>
                    </div>
                  </motion.div>
                </Dialog.Content>
              </div>
            </Dialog.Portal>
          ) : null}
        </AnimatePresence>
      </Dialog.Root>
      <Lightbox images={images} index={lightbox} onClose={() => setLightbox(null)} label={room ? t("gallery", { name: room.name[locale] }) : ""} />
    </>
  );
}
