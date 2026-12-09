"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useCallback, useId, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Input, Textarea } from "@/components/ui/input";
import { contactMessageSchema } from "./schema";
import { Turnstile } from "./turnstile";
import { useFieldErrorTranslator } from "./use-field-error";

const clientSchema = contactMessageSchema.omit({ startedAt: true, turnstileToken: true });
type Values = z.input<typeof clientSchema>;

export function ContactForm() {
  const t = useTranslations("contact.form");
  const tb = useTranslations("booking");
  const translateError = useFieldErrorTranslator();
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [startedAt] = useState(() => Date.now());
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | { error: string }>("idle");
  const inFlight = useRef(false);
  const [token, setToken] = useState<string>();
  const onToken = useCallback((v: string | undefined) => setToken(v), []);

  const { register, handleSubmit, control, formState, reset } = useForm<Values>({
    resolver: zodResolver(clientSchema),
    defaultValues: { fullName: "", phone: "", email: "", message: "", consent: false as unknown as true, website: "" },
    mode: "onTouched",
  });
  const err = (k: keyof Values) => translateError(formState.errors[k]?.message as string | undefined);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) =>
    handleSubmit(async (v) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, email: v.email || undefined, startedAt, turnstileToken: token }),
      });
      const json = (await res.json().catch(() => null)) as { ok: boolean; code?: string } | null;
      if (res.ok && json?.ok) {
        setStatus("success");
        reset();
      } else setStatus({ error: json?.code ?? "generic" });
    } catch {
      setStatus({ error: "NETWORK" });
    } finally {
      inFlight.current = false;
    }
  })(event);

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "success" ? (
        <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 flex flex-col items-start gap-4" role="status">
          <p className="flex items-start gap-3 text-charcoal">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald" /> {t("success")}
          </p>
          <Button variant="outline" onClick={() => setStatus("idle")}>
            {t("sendAnother")}
          </Button>
        </motion.div>
      ) : (
        <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <input tabIndex={-1} autoComplete="off" {...register("website")} />
          </div>
          <Field id={id("name")} label={tb("fullName")} error={err("fullName")}>
            <Input id={id("name")} autoComplete="name" aria-invalid={!!formState.errors.fullName || undefined} {...register("fullName")} />
          </Field>
          <Field id={id("phone")} label={tb("phone")} error={err("phone")}>
            <Input id={id("phone")} type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!formState.errors.phone || undefined} {...register("phone")} />
          </Field>
          <Field id={id("email")} label={tb("email")} error={err("email")} className="sm:col-span-2">
            <Input id={id("email")} type="email" autoComplete="email" aria-invalid={!!formState.errors.email || undefined} {...register("email")} />
          </Field>
          <Field id={id("message")} label={t("message")} error={err("message")} className="sm:col-span-2">
            <Textarea id={id("message")} rows={4} maxLength={1000} placeholder={t("messagePlaceholder")} aria-invalid={!!formState.errors.message || undefined} {...register("message")} />
          </Field>
          <Controller
            control={control}
            name="consent"
            render={({ field, fieldState }) => (
              <div className="sm:col-span-2">
                <label htmlFor={id("consent")} className="flex cursor-pointer items-start gap-3 text-sm text-charcoal/75">
                  <Checkbox id={id("consent")} checked={field.value === true} onCheckedChange={(c) => field.onChange(c === true)} aria-invalid={!!fieldState.error || undefined} />
                  <span>{tb("consent")}</span>
                </label>
                {fieldState.error ? <p role="alert" className="mt-2 text-xs font-medium text-red-600">{translateError(fieldState.error.message)}</p> : null}
              </div>
            )}
          />
          <div className="sm:col-span-2">
            <Turnstile onToken={onToken} />
          </div>
          {typeof status === "object" ? (
            <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-800 sm:col-span-2">
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              {tb.has(`error.${status.error}` as never) ? tb(`error.${status.error}` as never) : tb("error.generic")}
            </p>
          ) : null}
          <div className="sm:col-span-2">
            <Button type="submit" size="lg" disabled={status === "submitting"}>
              {status === "submitting" ? <Loader2 className="animate-spin" /> : null}
              {status === "submitting" ? tb("submitting") : t("submit")}
            </Button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
