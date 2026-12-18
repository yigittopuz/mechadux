"use client";

import { motion } from "framer-motion";
import { Children, type ReactNode } from "react";
import { EASE } from "@/lib/motion";

/** Çocukları sırayla (opacity + 10px y) açar. Yalnızca transform/opacity. */
export function HeroReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      {Children.map(children, (child, i) => (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.05 + i * 0.06 }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
