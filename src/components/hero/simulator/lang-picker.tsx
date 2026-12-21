"use client";

import { LayoutGroup, motion } from "framer-motion";
import { Globe } from "lucide-react";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "@/lib/motion";
import { radioKeyDown } from "@/components/ui/radio-keys";
import { LANGS, type GuideLang } from "./data";

/** Telefon dili seçici: telefon ekranındaki tüm sekmeler bu dili kullanır. */
export function LangPicker({
  id,
  lang,
  label,
  onChange,
}: {
  id: string;
  lang: GuideLang;
  label: string;
  onChange: (l: GuideLang) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <LayoutGroup id={id}>
        <div role="radiogroup" aria-label={label} className="flex min-w-0 flex-1 rounded-md border border-line p-0.5">
          {LANGS.map((l) => {
            const active = l === lang;
            return (
              <button
                key={l}
                type="button"
                role="radio"
                aria-checked={active}
                tabIndex={active ? 0 : -1}
                onClick={() => onChange(l)}
                onKeyDown={(e) => radioKeyDown(e, LANGS, lang, onChange)}
                className={cn(
                  "label-mono relative h-9 min-w-0 flex-1 rounded-[4px] text-[10.5px] transition-colors duration-200",
                  active ? "text-white" : "text-fg-muted hover:text-fg",
                )}
              >
                {active && (
                  <motion.span
                    layoutId={`${id}-pill`}
                    className="absolute inset-0 rounded-[4px] bg-fg"
                    transition={{ duration: DUR.base, ease: EASE }}
                  />
                )}
                <span className="relative">{l}</span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>
      <Globe className="size-4 shrink-0 text-fg-muted" strokeWidth={1.5} aria-hidden />
    </div>
  );
}
