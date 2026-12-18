import { useId } from "react";
import { cn } from "@/lib/cn";
import { BRAND_GRADIENT, LETTER_COLOR, MARK, WORDMARK } from "./logo-paths";

function Gradient({ id, x }: { id: string; x: readonly [number, number] }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x[0]} y1={0} x2={x[1]} y2={0}>
      {BRAND_GRADIENT.map((s) => (
        <stop key={s.offset} offset={s.offset} stopColor={s.color} />
      ))}
    </linearGradient>
  );
}

/** Yalnızca "m" amblemi (favicon, küçük alanlar). */
export function LogoMark({ className }: { className?: string }) {
  const gid = `mx-mark-${useId()}`;
  return (
    <svg viewBox={MARK.viewBox} aria-hidden className={cn("h-5 w-auto shrink-0", className)}>
      <defs>
        <Gradient id={gid} x={MARK.gradientX} />
      </defs>
      <path fill={`url(#${gid})`} fillRule="evenodd" d={MARK.d} />
    </svg>
  );
}

/**
 * Yatay Mechadux logosu.
 * tone="dark": orijinal renkler (koyu zemin, #A9B4C2 harfler).
 * tone="light": açık zemin varyantı (harfler ana metin rengi #0F172A).
 */
export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const gid = `mx-word-${useId()}`;
  return (
    <svg
      viewBox={WORDMARK.viewBox}
      role="img"
      aria-label="Mechadux"
      className={cn("h-[22px] w-auto shrink-0", className)}
    >
      <defs>
        <Gradient id={gid} x={WORDMARK.gradientX} />
      </defs>
      <path fill={`url(#${gid})`} fillRule="evenodd" d={WORDMARK.markD} />
      <path
        fill={tone === "dark" ? LETTER_COLOR.onDark : LETTER_COLOR.onLight}
        fillRule="evenodd"
        d={WORDMARK.lettersD}
      />
    </svg>
  );
}
