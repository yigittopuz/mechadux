import type { KeyboardEvent } from "react";

/**
 * Radyo grubu klavye davranışı (WAI-ARIA): ok tuşları seçimi kaydırır, Home/End uçlara gider.
 * Grup içindeki düğmeler sırayla aynı ebeveynin çocukları olmalıdır; yalnızca seçili düğme
 * sekme sırasındadır (tabIndex 0), diğerleri -1.
 */
export function radioKeyDown<T>(e: KeyboardEvent<HTMLElement>, items: readonly T[], current: T, select: (v: T) => void) {
  const n = items.length;
  const i = items.indexOf(current);
  let next: number;
  switch (e.key) {
    case "ArrowRight":
    case "ArrowDown":
      next = (i + 1) % n;
      break;
    case "ArrowLeft":
    case "ArrowUp":
      next = (i - 1 + n) % n;
      break;
    case "Home":
      next = 0;
      break;
    case "End":
      next = n - 1;
      break;
    default:
      return;
  }
  e.preventDefault();
  select(items[next]);
  (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
}
