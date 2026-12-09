import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      className={cn(
        "animate-shimmer bg-[linear-gradient(90deg,var(--color-ivory-200)_0%,var(--color-sand)_50%,var(--color-ivory-200)_100%)] bg-[length:200%_100%]",
        className,
      )}
      {...props}
    />
  );
}
