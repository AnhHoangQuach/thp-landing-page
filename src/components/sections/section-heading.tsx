import { Reveal, RevealText } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: "dark" | "light";
  className?: string;
  size?: "lg" | "md";
}

export function SectionHeading({ id, eyebrow, title, lead, tone = "dark", className, size = "lg" }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <Reveal as="p" className={cn("eyebrow", tone === "light" && "eyebrow-light")}>
        {eyebrow}
      </Reveal>
      <RevealText id={id} as="h2" className={cn(size === "lg" ? "display-lg" : "display-md", tone === "light" ? "text-white" : "text-ocean")}>
        {title}
      </RevealText>
      {lead ? (
        <Reveal as="p" delay={0.15} className={cn("max-w-xl text-base leading-relaxed sm:text-lg", tone === "light" ? "text-white/75" : "text-charcoal/70")}>
          {lead}
        </Reveal>
      ) : null}
    </div>
  );
}
