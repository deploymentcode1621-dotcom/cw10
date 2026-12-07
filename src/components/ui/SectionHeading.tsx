import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow, title, subtitle, align = "center", light = false, compact = false,
}: { eyebrow?: string; title: string; subtitle?: string; align?: "center" | "left"; light?: boolean; compact?: boolean }) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      {eyebrow && (
        <span className={cn("eyebrow", light && "bg-white/10 text-sage-200")}>
          <span className="h-1.5 w-1.5 rounded-full bg-blush-400" />
          {eyebrow}
        </span>
      )}
      <h2 className={cn("font-display mt-4 text-3xl font-semibold leading-tight sm:text-4xl", compact ? "lg:mt-3 lg:text-4xl" : "lg:text-5xl", light ? "text-white" : "text-ink-900")}>
        {title}
      </h2>
      {subtitle && <p className={cn("mt-4 text-base sm:text-lg", compact && "lg:mt-2", light ? "text-sage-100/80" : "text-ink-700/80")}>{subtitle}</p>}
    </Reveal>
  );
}