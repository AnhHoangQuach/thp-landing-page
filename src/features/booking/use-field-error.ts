"use client";

import { useTranslations } from "next-intl";
import { useCallback } from "react";

/** Translate a schema error key (e.g. "invalidPhone") into a user-facing message. */
export function useFieldErrorTranslator() {
  const t = useTranslations("booking.errors");
  return useCallback(
    (key?: string) => {
      if (!key) return undefined;
      return t.has(key as never) ? t(key as never) : t("fallback");
    },
    [t],
  );
}
