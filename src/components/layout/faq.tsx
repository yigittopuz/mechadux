import { Plus } from "lucide-react";

/** JS gerektirmeyen SSS listesi (details/summary). */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[17px] font-semibold text-fg [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus
              className="mt-1 size-5 shrink-0 text-fg-muted transition-transform duration-200 group-open:rotate-45"
              strokeWidth={1.5}
              aria-hidden
            />
          </summary>
          <p className="-mt-1 max-w-[48rem] pb-6 text-[16px] leading-relaxed text-fg-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
