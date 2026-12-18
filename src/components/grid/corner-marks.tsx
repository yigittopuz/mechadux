import { cn } from "@/lib/cn";

type Corner = "tl" | "tr" | "bl" | "br";

const POS: Record<Corner, string> = {
  tl: "top-0 left-0 -translate-x-1/2 -translate-y-1/2",
  tr: "top-0 right-0 translate-x-1/2 -translate-y-1/2",
  bl: "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
  br: "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
};

/** Kesişim noktasına oturan 1px "+" işareti (Vercel tarzı teknik grid). */
export function PlusMark({
  className,
  size = 11,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 11 11"
      className={cn("pointer-events-none absolute z-10", className)}
      shapeRendering="crispEdges"
    >
      <path d="M5.5 0V11M0 5.5H11" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/** Bir kutunun seçilen köşelerine "+" işaretleri yerleştirir. Ebeveyn `relative` olmalı. */
export function CornerMarks({
  corners = ["tl", "tr", "bl", "br"],
  tone = "light",
}: {
  corners?: Corner[];
  tone?: "light" | "dark";
}) {
  const color = tone === "dark" ? "text-white/35" : "text-fg/40";
  return (
    <>
      {corners.map((c) => (
        <PlusMark key={c} className={cn(POS[c], color)} />
      ))}
    </>
  );
}
