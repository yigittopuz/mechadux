import type { Transition } from "framer-motion";

/** CLAUDE.md: tok ve hızlı mühendislik eğrisi — yay/zıplama yok. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DUR = {
  fast: 0.18,
  base: 0.32,
  slow: 0.56,
} as const;

export const transition: Transition = { duration: DUR.base, ease: EASE };

/** Yalnızca transform + opacity (GPU dostu). */
export const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition },
} as const;
