"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { EASE, DUR } from "@/lib/motion";

/** Tüm Framer Motion animasyonları: varsayılan eğri + prefers-reduced-motion desteği. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: DUR.base, ease: EASE }}>
      {children}
    </MotionConfig>
  );
}
