"use client";

import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { Check } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Checkbox({ className, ...props }: ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border border-charcoal/25 bg-white transition-colors data-[state=checked]:border-ocean data-[state=checked]:bg-ocean aria-[invalid=true]:border-red-500",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="text-ivory">
        <Check className="size-3.5" strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
