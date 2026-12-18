import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CornerMarks } from "./corner-marks";

type Tone = "light" | "dark";

const TONE: Record<Tone, { section: string; frame: string; rule: string }> = {
  light: { section: "bg-canvas text-fg", frame: "border-line", rule: "bg-line" },
  dark: { section: "bg-ink text-white", frame: "border-ink-line", rule: "bg-ink-line" },
};

/**
 * Swiss grid bölüm kabuğu.
 * - Tam genişlikte 1px üst/alt çizgi
 * - Ortada max-w konteyner, iki yanında 1px dikey çizgi
 * - Konteyner köşelerinde "+" işaretleri
 * - İsteğe bağlı mono etiket (ör. "02 / 2027 UYUM")
 */
export function GridSection({
  tone = "light",
  label,
  index,
  marks = true,
  className,
  innerClassName,
  children,
  ...rest
}: {
  tone?: Tone;
  label?: string;
  index?: string;
  marks?: boolean;
  innerClassName?: string;
  children: ReactNode;
} & ComponentPropsWithoutRef<"section">) {
  const t = TONE[tone];
  return (
    <section className={cn("relative", t.section, className)} {...rest}>
      <div className={cn("absolute inset-x-0 top-0 h-px", t.rule)} aria-hidden />
      <div
        className={cn(
          "relative mx-auto w-full max-w-[1240px] border-x",
          t.frame,
          innerClassName,
        )}
      >
        {marks && <CornerMarks corners={["tl", "tr"]} tone={tone} />}
        {(label || index) && (
          <div
            className={cn(
              "label-mono flex items-center gap-3 border-b px-5 py-3 md:px-8",
              t.frame,
              tone === "dark" ? "text-white/55" : "text-fg-muted",
            )}
          >
            {index && (
              <span className={tone === "dark" ? "text-accent-bright" : "text-accent"}>{index}</span>
            )}
            {label && <span>{label}</span>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/** Bölüm içi yatay 1px ayırıcı; uçlarında "+" işaretleri. */
export function GridDivider({ tone = "light", className }: { tone?: Tone; className?: string }) {
  const t = TONE[tone];
  return (
    <div className={cn("relative h-px w-full", t.rule, className)} aria-hidden>
      <CornerMarks corners={["tl", "tr"]} tone={tone} />
    </div>
  );
}
