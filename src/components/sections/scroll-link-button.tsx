"use client";

import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { useSmoothScroll } from "@/components/motion/smooth-scroll";
import { Button, type ButtonProps } from "@/components/ui/button";

export function ScrollLinkButton({ target, children, variant, size }: { target: string; children: ReactNode } & Pick<ButtonProps, "variant" | "size">) {
  const { scrollTo } = useSmoothScroll();
  return (
    <Button asChild variant={variant} size={size}>
      <a
        href={target}
        onClick={(e) => {
          e.preventDefault();
          scrollTo(target);
        }}
      >
        {children}
        <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
      </a>
    </Button>
  );
}
