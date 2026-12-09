"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  return (
    <div role="group" aria-label={t("language")} className={cn("flex items-center gap-1 text-xs font-medium", pending && "opacity-60", className)}>
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 ? <span aria-hidden className={tone === "light" ? "text-white/30" : "text-charcoal/20"}>/</span> : null}
          <button
            type="button"
            lang={l}
            aria-current={l === locale ? "true" : undefined}
            onClick={() => startTransition(() => router.replace(pathname, { locale: l, scroll: false }))}
            className={cn(
              "rounded px-1 py-0.5 uppercase tracking-[0.18em] transition-colors",
              l === locale
                ? tone === "light" ? "text-white" : "text-ocean"
                : tone === "light" ? "text-white/55 hover:text-white" : "text-charcoal/45 hover:text-ocean",
            )}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
