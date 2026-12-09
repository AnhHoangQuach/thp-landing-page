import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["vi", "en"],
  defaultLocale: "vi",
  localePrefix: "as-needed",
  // Vietnamese is always the default at "/"; visitors switch language explicitly.
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];
