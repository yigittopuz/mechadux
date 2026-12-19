import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./container";

type Tone = "white" | "muted" | "dark";

const TONE: Record<Tone, string> = {
  white: "bg-surface",
  muted: "bg-canvas",
  dark: "bg-ink text-white",
};

export function Section({
  id,
  tone = "white",
  className,
  containerClassName,
  children,
  "aria-labelledby": labelledBy,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
  "aria-labelledby"?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("scroll-mt-28 py-16 md:py-24", TONE[tone], tone !== "dark" && "border-t border-line", className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  lead,
  action,
  dark = false,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-[46rem]">
        {eyebrow && <p className={cn("eyebrow", dark && "text-accent-bright")}>{eyebrow}</p>}
        <h2 id={id} className={cn("text-[28px] sm:text-[34px] lg:text-[38px]", eyebrow && "mt-3")}>
          {title}
        </h2>
        {lead && (
          <p className={cn("mt-4 text-[17px] leading-relaxed", dark ? "text-white/70" : "text-fg-muted")}>{lead}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
