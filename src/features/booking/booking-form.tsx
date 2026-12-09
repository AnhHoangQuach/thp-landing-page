"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Check, Copy, Loader2, PhoneCall, RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useId, useMemo, useRef, useState } from "react";
import { Controller, useForm, useWatch, type FieldPath } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DatePicker } from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";
import { Input, NativeSelect, Textarea } from "@/components/ui/input";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { getCombo } from "@/data/combos";
import { siteConfig, telHref } from "@/lib/site";
import { cn, formatDateVN, formatVND } from "@/lib/utils";
import type { AppLocale, BookingType } from "@/types";
import { LIMITS, MOTORBIKE_TIME_SLOTS } from "./constants";
import { buildDefaults, itemsByType, type BookingPrefill } from "./defaults";
import { addDaysISO, estimateService } from "./pricing";
import { bookingFormSchema, pickService, todayInVietnam, type BookingFormValues } from "./schema";
import { Turnstile } from "./turnstile";
import { useFieldErrorTranslator } from "./use-field-error";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; reference: string; total: number }
  | { kind: "error"; code: string };

const ease = [0.16, 1, 0.3, 1] as const;

function newKey() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function BookingForm({ prefill, onDone }: { prefill: BookingPrefill; onDone: () => void }) {
  const t = useTranslations("booking");
  const tc = useTranslations("common");
  const locale = useLocale() as AppLocale;
  const translateError = useFieldErrorTranslator();
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [startedAt] = useState(() => Date.now());
  const idempotencyKey = useRef<string>(newKey());
  const inFlight = useRef(false);
  const [turnstileToken, setTurnstileToken] = useState<string>();
  const onToken = useCallback((token: string | undefined) => setTurnstileToken(token), []);

  const defaultValues = useMemo(() => buildDefaults(prefill), [prefill]);
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues,
    mode: "onTouched",
  });
  const { control, register, handleSubmit, formState, setValue, reset } = form;
  const values = useWatch({ control }) as BookingFormValues;
  const type: BookingType = values.type ?? prefill.type;
  const estimate = estimateService(pickService({ ...values, type }) ?? { type }, locale);
  const today = todayInVietnam();
  const maxDate = addDaysISO(today, LIMITS.maxDaysAhead);

  const err = (name: FieldPath<BookingFormValues>) => translateError(formState.errors[name]?.message as string | undefined);
  const aria = (name: FieldPath<BookingFormValues>) => ({
    "aria-invalid": formState.errors[name] ? true : undefined,
    "aria-describedby": formState.errors[name] ? `${id(name)}-error` : undefined,
  });

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) =>
    handleSubmit(async (v) => {
    if (inFlight.current) return; // duplicate-click guard
    inFlight.current = true;
    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: pickService(v),
          contact: { fullName: v.fullName, phone: v.phone, email: v.email || undefined, note: v.note || undefined, consent: v.consent },
          website: v.website,
          startedAt,
          idempotencyKey: idempotencyKey.current,
          turnstileToken,
          locale,
        }),
      });
      const json = (await res.json().catch(() => null)) as
        | { ok: true; reference: string; estimatedTotal: number }
        | { ok: false; code: string }
        | null;
      if (res.ok && json?.ok) {
        setStatus({ kind: "success", reference: json.reference, total: json.estimatedTotal });
      } else {
        setStatus({ kind: "error", code: json && !json.ok ? json.code : "generic" });
      }
    } catch {
      setStatus({ kind: "error", code: "NETWORK" });
    } finally {
      inFlight.current = false;
    }
  })(event);

  const startOver = () => {
    idempotencyKey.current = newKey();
    reset(buildDefaults({ type }));
    setStatus({ kind: "idle" });
  };

  if (status.kind === "success") {
    return <SuccessState reference={status.reference} total={status.total} onDone={onDone} onAnother={startOver} />;
  }

  const items = itemsByType[type];
  const combo = type === "COMBO" && values.itemId ? getCombo(values.itemId) : undefined;
  const submitting = status.kind === "submitting";

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8" aria-busy={submitting}>
      {/* Honeypot — hidden from humans and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <section className="flex flex-col gap-5">
        <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">{t("detailsSection")}</h3>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id={id("type")} label={t("service")}>
            <Controller
              control={control}
              name="type"
              render={({ field }) => (
                <NativeSelect
                  id={id("type")}
                  value={field.value}
                  onChange={(e) => {
                    const next = e.target.value as BookingType;
                    const keep = form.getValues();
                    reset({ ...buildDefaults({ type: next }), fullName: keep.fullName, phone: keep.phone, email: keep.email, note: keep.note, consent: keep.consent });
                  }}
                >
                  {(["HOTEL", "MOTORBIKE", "BANA_HILLS", "COMBO"] as const).map((k) => (
                    <option key={k} value={k}>
                      {t(`title.${k}`)}
                    </option>
                  ))}
                </NativeSelect>
              )}
            />
          </Field>
          <Field id={id("itemId")} label={t(`item.${type}`)} error={err("itemId")}>
            <NativeSelect id={id("itemId")} {...register("itemId")} {...aria("itemId")}>
              {items.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name[locale]} — {formatVND(item.price)}
                </option>
              ))}
            </NativeSelect>
          </Field>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={type}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
            className="grid gap-5 sm:grid-cols-2"
          >
            {type === "HOTEL" && (
              <>
                {renderDateField({ name: "checkIn", label: t("checkIn"), min: today, max: maxDate })}
                {renderDateField({ name: "checkOut", label: t("checkOut"), min: values.checkIn ? addDaysISO(values.checkIn, 1) : today, max: maxDate })}
                {renderStepField({ name: "adults", label: tc("adults"), min: 1, max: LIMITS.adults.max })}
                {renderStepField({ name: "children", label: tc("children"), min: 0, max: LIMITS.children.max })}
                {renderStepField({ name: "rooms", label: tc("rooms"), min: 1, max: LIMITS.rooms.max })}
              </>
            )}
            {type === "MOTORBIKE" && (
              <>
                {renderDateField({ name: "pickupDate", label: t("pickupDate"), min: today, max: maxDate })}
                {renderTimeField({ name: "pickupTime", label: t("pickupTime") })}
                {renderDateField({ name: "returnDate", label: t("returnDate"), min: values.pickupDate || today, max: maxDate })}
                {renderTimeField({ name: "returnTime", label: t("returnTime") })}
                {renderStepField({ name: "quantity", label: t("quantity"), min: 1, max: LIMITS.vehicles.max })}
              </>
            )}
            {type === "BANA_HILLS" && (
              <>
                {renderDateField({ name: "visitDate", label: t("visitDate"), min: today, max: maxDate, className: "sm:col-span-2" })}
                {renderStepField({ name: "adults", label: tc("adults"), min: 1, max: LIMITS.guests.max })}
                {renderStepField({ name: "children", label: tc("children"), min: 0, max: LIMITS.guests.max })}
              </>
            )}
            {type === "COMBO" && (
              <>
                {renderDateField({ name: "startDate", label: t("startDate"), min: today, max: maxDate, hint: combo && values.startDate ? t("endDate", { date: formatDateVN(addDaysISO(values.startDate, combo.nights)) }) : undefined })}
                {renderStepField({ name: "guests", label: tc("guests"), min: 1, max: LIMITS.guests.max })}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      <section className="flex flex-col gap-5">
        <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">{t("contactSection")}</h3>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id={id("fullName")} label={t("fullName")} error={err("fullName")}>
            <Input id={id("fullName")} autoComplete="name" placeholder={t("fullNamePlaceholder")} {...register("fullName")} {...aria("fullName")} />
          </Field>
          <Field id={id("phone")} label={t("phone")} error={err("phone")}>
            <Input id={id("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder={t("phonePlaceholder")} {...register("phone")} {...aria("phone")} />
          </Field>
          <Field id={id("email")} label={t("email")} error={err("email")} className="sm:col-span-2">
            <Input id={id("email")} type="email" inputMode="email" autoComplete="email" placeholder={t("emailPlaceholder")} {...register("email")} {...aria("email")} />
          </Field>
          <Field id={id("note")} label={t("note")} error={err("note")} className="sm:col-span-2">
            <Textarea id={id("note")} rows={3} maxLength={500} placeholder={t("notePlaceholder")} {...register("note")} {...aria("note")} />
          </Field>
        </div>
        <Controller
          control={control}
          name="consent"
          render={({ field, fieldState }) => (
            <div className="flex flex-col gap-2">
              <label htmlFor={id("consent")} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-charcoal/80">
                <Checkbox
                  id={id("consent")}
                  checked={field.value}
                  onCheckedChange={(c) => field.onChange(c === true)}
                  onBlur={field.onBlur}
                  aria-invalid={fieldState.error ? true : undefined}
                  aria-describedby={fieldState.error ? `${id("consent")}-error` : undefined}
                />
                <span>{t("consent")}</span>
              </label>
              {fieldState.error ? (
                <p id={`${id("consent")}-error`} role="alert" className="text-xs font-medium text-red-600">
                  {translateError(fieldState.error.message)}
                </p>
              ) : null}
            </div>
          )}
        />
        <Turnstile onToken={onToken} />
      </section>

      <div className="sticky bottom-0 -mx-5 flex flex-col gap-4 border-t border-charcoal/10 bg-ivory/95 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 backdrop-blur sm:-mx-8 sm:px-8 sm:pb-8">
        <AnimatePresence>
          {status.kind === "error" ? (
            <motion.div
              role="alert"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <div>
                  <p className="font-semibold">{t("error.title")}</p>
                  <p>{t.has(`error.${status.code}` as never) ? t(`error.${status.code}` as never) : t("error.generic")}</p>
                  {siteConfig.hotline ? (
                    <a href={telHref(siteConfig.hotline)} className="mt-1 inline-flex items-center gap-1 font-semibold underline">
                      <PhoneCall className="size-3.5" /> {siteConfig.hotline}
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div aria-live="polite">
            <p className="text-[0.7rem] uppercase tracking-[0.2em] text-mist">{t("estimate")}</p>
            <AnimatePresence mode="wait" initial={false}>
              {estimate ? (
                <motion.div key={estimate.total} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                  <p className="font-display text-3xl font-semibold text-ocean">{formatVND(estimate.total)}</p>
                  <p className="text-xs text-mist">
                    {t(`estimateDetail.${type}`, { units: estimate.units, price: formatVND(estimate.unitPrice) })} · {t("estimateNote")}
                  </p>
                </motion.div>
              ) : (
                <motion.p key="pending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-mist">
                  {t("estimatePending")}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
            <AnimatePresence mode="wait" initial={false}>
              {submitting ? (
                <motion.span key="s" className="inline-flex items-center gap-2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                  <Loader2 className="animate-spin" /> {t("submitting")}
                </motion.span>
              ) : status.kind === "error" ? (
                <motion.span key="r" className="inline-flex items-center gap-2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                  <RotateCcw /> {t("error.retry")}
                </motion.span>
              ) : (
                <motion.span key="i" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                  {t("submit")}
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </div>
    </form>
  );

  /* ---------- field helpers (closures over form state) ---------- */

  function renderDateField({ name, label, min, max, className, hint }: { name: FieldPath<BookingFormValues>; label: string; min?: string; max?: string; className?: string; hint?: string }) {
    return (
      <Field id={id(name)} label={label} error={err(name)} className={className} hint={hint}>
        <Controller
          control={control}
          name={name}
          render={({ field }) => (
            <DatePicker
              id={id(name)}
              value={field.value as string | undefined}
              onChange={(v) => {
                field.onChange(v);
                // keep end dates after start dates
                if (name === "checkIn" && values.checkOut && values.checkOut <= v) setValue("checkOut", addDaysISO(v, 1), { shouldValidate: true });
                if (name === "pickupDate" && values.returnDate && values.returnDate < v) setValue("returnDate", addDaysISO(v, 1), { shouldValidate: true });
              }}
              min={min}
              max={max}
              invalid={Boolean(formState.errors[name])}
              describedBy={formState.errors[name] ? `${id(name)}-error` : undefined}
            />
          )}
        />
      </Field>
    );
  }

  function renderTimeField({ name, label }: { name: FieldPath<BookingFormValues>; label: string }) {
    return (
      <Field id={id(name)} label={label} error={err(name)}>
        <NativeSelect id={id(name)} {...register(name)} {...aria(name)}>
          {MOTORBIKE_TIME_SLOTS.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </NativeSelect>
      </Field>
    );
  }

  function renderStepField({ name, label, min, max }: { name: FieldPath<BookingFormValues>; label: string; min: number; max: number }) {
    return (
      <Field id={id(name)} label={label} error={err(name)}>
        <Controller
          control={control}
          name={name}
          render={({ field }) => (
            <QuantityStepper
              id={id(name)}
              label={label}
              value={Number(field.value ?? min)}
              onChange={(n) => field.onChange(n)}
              min={min}
              max={max}
              className="rounded-xl border border-charcoal/12 bg-white px-1"
            />
          )}
        />
      </Field>
    );
  }
}

function SuccessState({ reference, total, onDone, onAnother }: { reference: string; total: number; onDone: () => void; onAnother: () => void }) {
  const t = useTranslations("booking");
  const [copied, setCopied] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      className="flex flex-col items-center gap-6 pb-8 pt-4 text-center"
      role="status"
    >
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
        className="grid size-20 place-items-center rounded-full bg-emerald text-ivory shadow-[0_20px_50px_-15px_rgb(23_107_98/0.7)]"
      >
        <Check className="size-9" strokeWidth={2.5} />
      </motion.div>
      <div className="flex max-w-md flex-col gap-3">
        <h3 className="display-md text-ocean">{t("success.title")}</h3>
        <p className="leading-relaxed text-charcoal/80">{t("success.message")}</p>
      </div>
      <div className="w-full max-w-sm rounded-2xl border border-charcoal/10 bg-white p-5">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-mist">{t("success.reference")}</p>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(reference).then(() => setCopied(true));
          }}
          className="mt-1 inline-flex items-center gap-2 font-mono text-2xl font-semibold tracking-wider text-ocean"
        >
          {reference}
          {copied ? <Check className="size-4 text-emerald" /> : <Copy className="size-4 text-mist" />}
        </button>
        <div className="mt-4 flex items-center justify-between border-t border-charcoal/10 pt-4 text-sm">
          <span className="text-mist">{t("estimate")}</span>
          <span className="font-semibold text-ocean">{formatVND(total)}</span>
        </div>
        <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-xs font-medium text-gold-600">
          <span className="size-1.5 animate-pulse rounded-full bg-gold-600" /> {t("success.pending")}
        </p>
      </div>
      <p className={cn("max-w-md text-xs leading-relaxed text-mist")}>{t("success.notConfirmed")}</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button onClick={onDone}>{t("success.done")}</Button>
        <Button variant="outline" onClick={onAnother}>
          {t("success.another")}
        </Button>
      </div>
    </motion.div>
  );
}
