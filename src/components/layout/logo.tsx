import { cn } from "@/lib/utils";

/** Monogram + wordmark. Replace with the hotel's official logo when available. */
export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 40 40" aria-hidden className="size-9 shrink-0">
        <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeOpacity=".35" />
        <path d="M11 13h18M20 13v15" stroke="var(--color-gold)" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M13 28c2.5-3 4.6-4.4 7-4.4s4.5 1.4 7 4.4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[1.35rem] font-semibold tracking-tight", tone === "light" ? "text-white" : "text-ocean")}>
          Thiên Hân Phát
        </span>
        <span className={cn("mt-1 text-[0.58rem] font-medium uppercase tracking-[0.42em]", tone === "light" ? "text-gold-300" : "text-gold-600")}>
          Hotel · Đà Nẵng
        </span>
      </span>
    </span>
  );
}
