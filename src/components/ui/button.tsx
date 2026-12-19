import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "secondary-dark" | "light";
type Size = "sm" | "md" | "lg";

const VARIANT: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-accent-hover border border-accent hover:border-accent-hover",
  secondary: "bg-surface text-fg border border-line hover:border-fg/40",
  "secondary-dark": "bg-transparent text-white border border-white/15 hover:border-white/40",
  ghost: "text-fg hover:bg-fg/[0.04] border border-transparent",
  light: "bg-white text-fg border border-white hover:bg-white/90",
};

const SIZE: Record<Size, string> = {
  sm: "h-9 px-3.5 text-[13.5px] gap-2",
  md: "h-11 px-5 text-[14.5px] gap-2.5",
  lg: "h-12 px-6 text-[15px] gap-2.5",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "inline-flex select-none items-center justify-center whitespace-nowrap rounded-[5px] font-semibold",
    "transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-precise)] active:translate-y-px",
    "disabled:pointer-events-none disabled:opacity-50",
    VARIANT[variant],
    SIZE[size],
    className,
  );
}

type Common = { variant?: Variant; size?: Size };

export function ButtonLink({
  variant,
  size,
  className,
  ...rest
}: Common & ComponentPropsWithoutRef<"a">) {
  const cls = buttonClass(variant, size, className);
  // Site içi bağlantılar istemci tarafı gezinme için next/link ile
  if (rest.href?.startsWith("/")) {
    const { href, ...linkRest } = rest;
    return <Link href={href} className={cls} {...linkRest} />;
  }
  return <a className={cls} {...rest} />;
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...rest
}: Common & ComponentPropsWithoutRef<"button">) {
  return <button type={type} className={buttonClass(variant, size, className)} {...rest} />;
}
