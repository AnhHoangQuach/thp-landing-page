"use client";

import Image, { type ImageProps } from "next/image";
import { ImageOff } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * next/image with a graceful fallback: if a (placeholder) remote photo fails to
 * load, an on-brand gradient is shown instead of a broken image icon.
 */
export function SmartImage({ className, alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "absolute inset-0 grid place-items-center bg-[radial-gradient(120%_80%_at_20%_10%,var(--color-emerald)_0%,var(--color-ocean)_55%,var(--color-ocean-950)_100%)]",
          className,
        )}
      >
        <ImageOff className="size-6 text-gold/50" aria-hidden />
      </div>
    );
  }
  return <Image alt={alt} className={className} onError={() => setFailed(true)} {...props} />;
}
