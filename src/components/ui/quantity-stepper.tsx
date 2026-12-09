"use client";

import { Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

interface QuantityStepperProps {
  id?: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
  tone?: "light" | "dark";
}

export function QuantityStepper({ id, label, value, onChange, min = 0, max = 20, className, tone = "light" }: QuantityStepperProps) {
  const t = useTranslations("common");
  const btn =
    "grid size-10 place-items-center rounded-full border transition-colors disabled:opacity-30 active:scale-95 " +
    (tone === "light"
      ? "border-charcoal/15 text-ocean hover:border-ocean hover:bg-ocean hover:text-ivory"
      : "border-white/25 text-white hover:bg-white hover:text-ocean");
  return (
    <div
      id={id}
      role="group"
      aria-label={label}
      className={cn("flex h-12 items-center justify-between gap-2", className)}
    >
      <button
        type="button"
        className={btn}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={t("decrease", { label })}
      >
        <Minus className="size-4" />
      </button>
      <span className="relative h-6 min-w-8 overflow-hidden text-center text-lg font-medium tabular-nums" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            className="absolute inset-0"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
      <button
        type="button"
        className={btn}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={t("increase", { label })}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
