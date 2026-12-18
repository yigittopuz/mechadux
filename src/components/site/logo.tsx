import { cn } from "@/lib/cn";

/**
 * Amblem: QR "finder pattern" + modül ızgarası — 7x7 birimlik keskin kare.
 * Tek renk, crispEdges; 16–24px arası net okunur.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 14 14"
      aria-hidden
      shapeRendering="crispEdges"
      className={cn("size-5 shrink-0", className)}
    >
      {/* finder pattern (sol üst) */}
      <path d="M0 0h6v6H0z M1 1v4h4V1z" fill="currentColor" fillRule="evenodd" />
      <rect x="2" y="2" width="2" height="2" fill="currentColor" />
      {/* veri modülleri */}
      <rect x="8" y="0" width="2" height="2" fill="currentColor" />
      <rect x="12" y="2" width="2" height="2" fill="currentColor" />
      <rect x="8" y="4" width="4" height="2" fill="currentColor" />
      <rect x="0" y="8" width="2" height="2" fill="currentColor" />
      <rect x="4" y="8" width="2" height="4" fill="currentColor" />
      <rect x="0" y="12" width="4" height="2" fill="currentColor" />
      {/* vurgu modülü */}
      <rect x="8" y="8" width="6" height="6" className="fill-accent" />
    </svg>
  );
}

export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5",
        tone === "dark" ? "text-white" : "text-fg",
        className,
      )}
    >
      <LogoMark />
      <span className="font-display text-[17px] font-bold leading-none tracking-[0.14em]">
        MECHADUX
      </span>
    </span>
  );
}
