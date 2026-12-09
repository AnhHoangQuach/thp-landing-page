"use client";

import { useRef } from "react";
import { SmartImage } from "@/components/ui/smart-image";
import { img } from "@/data/images";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { RevealText, Reveal } from "@/components/motion/reveal";

/**
 * Full-bleed Bà Nà Hills banner: the image frame expands from an inset card to
 * full width while the photo scales down — a scroll-scrubbed GSAP transition.
 * Three stacked photos (Golden Bridge, cable car, French Village) crossfade as
 * the visitor scrolls through.
 */
export function CinematicBanner({ eyebrow, title, lead, titleId }: { eyebrow: string; title: string; lead: string; titleId: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const frame = root.current?.querySelector("[data-frame]");
        const layers = gsap.utils.toArray<HTMLElement>("[data-layer]", root.current);
        gsap.fromTo(
          frame!,
          { clipPath: "inset(8% 6% 8% 6% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 10%", scrub: true },
          },
        );
        gsap.fromTo("[data-zoom]", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 40%", scrub: true } });
        layers.slice(1).forEach((layer) => tl.fromTo(layer, { autoAlpha: 0 }, { autoAlpha: 1, ease: "none" }));
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative h-[115svh] min-h-[640px]">
      <div data-frame className="sticky top-0 h-[100svh] overflow-hidden bg-ocean-950">
        <div data-zoom className="absolute inset-0">
          <div data-layer className="absolute inset-0">
            <SmartImage src={img.goldenBridgeHands} alt="Cầu Vàng — Golden Bridge" fill sizes="100vw" className="object-cover" />
          </div>
          <div data-layer className="invisible absolute inset-0 opacity-0">
            <SmartImage src={img.cableCar} alt="Cáp treo Bà Nà — cable car" fill sizes="100vw" className="object-cover" />
          </div>
          <div data-layer className="invisible absolute inset-0 opacity-0">
            <SmartImage src={img.banaCastle} alt="Làng Pháp — French Village" fill sizes="100vw" className="object-cover" />
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(7_26_25/0.15)_0%,rgb(7_26_25/0.25)_45%,rgb(7_26_25/0.85)_100%)]" />
        <div className="container-x absolute inset-x-0 bottom-0 pb-40 text-white sm:pb-48">
          <Reveal as="p" className="eyebrow eyebrow-light">{eyebrow}</Reveal>
          <RevealText id={titleId} as="h2" className="display-xl mt-6 max-w-5xl text-white">
            {title}
          </RevealText>
          <Reveal as="p" delay={0.2} className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {lead}
          </Reveal>
        </div>
      </div>
    </div>
  );
}
