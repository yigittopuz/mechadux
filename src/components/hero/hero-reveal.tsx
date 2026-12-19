import { Children, type ReactNode } from "react";

/**
 * Hero metnini sırayla açar. Saf CSS animasyonu (server component):
 * hydration beklenmez, başlık ilk boyamada görünür — LCP gecikmez.
 * prefers-reduced-motion globals.css içinde süreyi sıfırlar.
 */
export function HeroReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      {Children.map(children, (child, i) => (
        <div className="animate-rise" style={{ animationDelay: `${50 + i * 60}ms` }}>
          {child}
        </div>
      ))}
    </div>
  );
}
