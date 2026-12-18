"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useState, type ReactNode } from "react";

/**
 * Sayfa geneli smooth scroll.
 * prefers-reduced-motion açıksa Lenis hiç başlatılmaz; tarayıcının yerel kaydırması kalır.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (reduced) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.12, // tok his: kısa kuyruk, uzun "yüzme" yok
        wheelMultiplier: 1,
        smoothWheel: true,
        anchors: { offset: -72 }, // sticky navbar yüksekliği kadar pay
        autoRaf: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
