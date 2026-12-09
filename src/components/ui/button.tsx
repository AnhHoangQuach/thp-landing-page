import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "group/btn relative inline-flex shrink-0 select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap font-medium tracking-wide transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-ocean text-ivory hover:bg-emerald shadow-[0_10px_30px_-12px_rgb(18_60_58/0.6)]",
        gold: "bg-gold text-ocean-950 hover:bg-gold-300 shadow-[0_10px_30px_-12px_rgb(198_164_119/0.7)]",
        outline: "border border-ocean/25 text-ocean hover:border-ocean hover:bg-ocean hover:text-ivory",
        "outline-light": "border border-white/40 text-white hover:bg-white hover:text-ocean",
        ghost: "text-ocean hover:bg-ocean/5",
        link: "px-0 text-ocean underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 rounded-full px-4 text-xs",
        md: "h-11 rounded-full px-6 text-sm",
        lg: "h-14 rounded-full px-8 text-[0.95rem]",
        icon: "size-10 rounded-full",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild, type, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      type={asChild ? undefined : (type ?? "button")}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
