"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import { SmartImage } from "@/components/ui/smart-image";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface DestinationCardProps {
  name: string;
  kicker: string;
  description: string;
  distance: string;
  image: string;
  alt: string;
  index: number;
  large?: boolean;
}

/**
 * Interactive destination tile. GSAP drives the scroll parallax on the image
 * layer; Motion drives the hover overlay on the content layer (separate nodes).
 */
export function DestinationCard({ name, kicker, description, distance, image, alt, index, large }: DestinationCardProps) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktopMotion, () => {
        gsap.fromTo(
          "[data-parallax]",
          { yPercent: -8 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <motion.article
      ref={ref}
      tabIndex={0}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileFocus="hover"
      className="group relative h-full overflow-hidden rounded-[22px] bg-ocean outline-none focus-visible:ring-4 focus-visible:ring-gold/50"
    >
      <div data-parallax className="absolute -inset-y-[10%] inset-x-0">
        <motion.div className="absolute inset-0" variants={{ rest: { scale: 1 }, hover: { scale: 1.07 } }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}>
          <SmartImage src={image} alt={alt} fill sizes={large ? "(min-width:768px) 66vw, 100vw" : "(min-width:768px) 33vw, 100vw"} className="object-cover" />
        </motion.div>
      </div>
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-ocean-950/90 via-ocean-950/25 to-transparent"
        variants={{ rest: { opacity: 0.85 }, hover: { opacity: 1 } }}
      />
      <div className="relative flex h-full flex-col justify-between p-5 text-white sm:p-6">
        <div className="flex items-start justify-between">
          <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.2em] backdrop-blur">
            {kicker}
          </span>
          <motion.span
            className="grid size-10 place-items-center rounded-full bg-white text-ocean"
            variants={{ rest: { scale: 0.6, opacity: 0, rotate: -45 }, hover: { scale: 1, opacity: 1, rotate: 0 } }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <ArrowUpRight className="size-4" />
          </motion.span>
        </div>
        <div>
          <p className="font-display text-sm italic text-gold-300">0{index + 1}</p>
          <h3 className={cn("font-display leading-tight text-white", large ? "text-4xl sm:text-5xl" : "text-3xl")}>{name}</h3>
          <motion.div
            className="overflow-hidden"
            variants={{ rest: { height: large ? "auto" : 0, opacity: large ? 1 : 0 }, hover: { height: "auto", opacity: 1 } }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">{description}</p>
          </motion.div>
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-white/70">
            <MapPin className="size-3.5 text-gold" /> {distance}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
