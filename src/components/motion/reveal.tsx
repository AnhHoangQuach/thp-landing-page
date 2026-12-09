"use client";

import { useRef, type ElementType, type ReactNode, type ComponentPropsWithoutRef } from "react";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type PolymorphicProps<T extends ElementType> = { as?: T; className?: string; children: ReactNode } & Omit<
  ComponentPropsWithoutRef<T>,
  "as" | "className" | "children"
>;

/**
 * Masked line-by-line text reveal (GSAP SplitText). Lines slide up from behind
 * an overflow mask when the element scrolls into view.
 */
export function RevealText<T extends ElementType = "h2">({
  as,
  className,
  children,
  delay = 0,
  immediate = false,
  ...rest
}: PolymorphicProps<T> & { delay?: number; immediate?: boolean }) {
  const Tag = (as ?? "h2") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "reveal-line",
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { visibility: "visible" });
            return gsap.from(self.lines, {
              yPercent: 115,
              duration: 1.3,
              stagger: 0.09,
              delay,
              ease: "expo.out",
              scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
            });
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-split="" className={className} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Fade-up reveal for a block. Children marked with `data-reveal-item` are
 * staggered; otherwise the block itself animates.
 */
export function Reveal<T extends ElementType = "div">({
  as,
  className,
  children,
  stagger = 0.08,
  y = 36,
  delay = 0,
  ...rest
}: PolymorphicProps<T> & { stagger?: number; y?: number; delay?: number }) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const items = el.querySelectorAll<HTMLElement>("[data-reveal-item]");
        const targets = items.length ? Array.from(items) : [el];
        gsap.set(el, { opacity: 1 });
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            delay,
            stagger,
            ease: "expo.out",
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-reveal="" className={className} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Masked image reveal: the frame wipes open from the bottom while the image
 * inside settles from a slight zoom. Optional scroll parallax on desktop.
 */
export function MaskReveal({
  className,
  children,
  parallax = 0,
  delay = 0,
}: {
  className?: string;
  children: ReactNode;
  parallax?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const inner = el.querySelector<HTMLElement>("[data-mask-inner]");
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true }, delay });
        tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" });
        if (inner) tl.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0);
      });
      if (parallax && inner) {
        mm.add(MQ.desktopMotion, () => {
          gsap.fromTo(
            inner.firstElementChild ?? inner,
            { yPercent: -parallax },
            { yPercent: parallax, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      }
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-mask="" className={cn("relative overflow-hidden", className)}>
      <div data-mask-inner="" className="absolute inset-0">
        <div className={cn("absolute inset-0", parallax ? "-inset-y-[12%]" : "")}>{children}</div>
      </div>
    </div>
  );
}

/** Scroll-scrubbed vertical parallax for decorative layers (desktop only). */
export function Parallax({ className, children, speed = 12 }: { className?: string; children: ReactNode; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.desktopMotion, () => {
        gsap.fromTo(
          el,
          { yPercent: -speed },
          { yPercent: speed, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
