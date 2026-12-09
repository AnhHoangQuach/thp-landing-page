"use client";

import { Popover } from "radix-ui";
import { CalendarDays } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { enUS, vi } from "react-day-picker/locale";
import "react-day-picker/style.css";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { cn, formatDateVN, parseISODate, toISODate } from "@/lib/utils";
import { fieldBase } from "./input";

interface DatePickerProps {
  id: string;
  value?: string;
  onChange: (iso: string) => void;
  min?: string;
  max?: string;
  invalid?: boolean;
  describedBy?: string;
  className?: string;
  variant?: "field" | "bare";
  placeholder?: string;
}

/** Touch-friendly single date picker; value is an ISO date string (YYYY-MM-DD). */
export function DatePicker({ id, value, onChange, min, max, invalid, describedBy, className, variant = "field", placeholder }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const locale = useLocale();
  const t = useTranslations("common");
  const selected = parseISODate(value);
  const minDate = parseISODate(min);
  const maxDate = parseISODate(max);

  const disabled = [
    ...(minDate ? [{ before: minDate }] : []),
    ...(maxDate ? [{ after: maxDate }] : []),
  ];

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button
          id={id}
          type="button"
          data-invalid={invalid || undefined}
          aria-describedby={describedBy}
          aria-haspopup="dialog"
          className={cn(
            variant === "field" ? cn(fieldBase, "flex h-12 items-center justify-between text-left") : "flex w-full items-center justify-between gap-3 text-left",
            className,
          )}
        >
          <span className={cn(!value && "text-mist/70")}>{value ? formatDateVN(value) : (placeholder ?? t("selectDate"))}</span>
          <CalendarDays className="size-4 text-emerald" aria-hidden />
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={8}
          collisionPadding={12}
          className="z-[80] rounded-2xl border border-charcoal/10 bg-white p-3 shadow-[0_30px_80px_-20px_rgb(7_26_25/0.35)]"
        >
          <DayPicker
            mode="single"
            locale={locale === "vi" ? vi : enUS}
            selected={selected}
            defaultMonth={selected ?? minDate}
            startMonth={minDate}
            endMonth={maxDate}
            disabled={disabled}
            onSelect={(date) => {
              if (date) {
                onChange(toISODate(date));
                setOpen(false);
              }
            }}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
