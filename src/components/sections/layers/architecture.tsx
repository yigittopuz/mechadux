"use client";

import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { useState } from "react";
import { QrGlyph } from "@/components/hero/simulator/qr-glyph";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "@/lib/motion";
import { LAYERS } from "./data";

/**
 * Tek QR → 4 katman mimari şeması. Katmanlara dokunarak açıp kapatılabilir;
 * etiket ve URL hiçbir durumda değişmez (mesajın kendisi).
 */
export function Architecture() {
  const [on, setOn] = useState<boolean[]>([true, false, false, false]);
  const count = on.filter(Boolean).length;

  const toggle = (i: number) =>
    setOn((prev) => {
      if (i === 0) return prev; // kılavuz katmanı her pakette temel
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });

  return (
    <div className="mx-auto w-full max-w-[880px]">
      {/* merkez düğüm */}
      <div className="flex flex-col items-center">
        <p className="label-mono mb-3 flex items-center gap-2 text-[10px] text-white/45">
          <Lock className="size-3" strokeWidth={1.5} />
          FİZİKSEL ETİKET · DEĞİŞMEZ
        </p>
        <div className="flex items-center gap-3 rounded-md border border-white/20 bg-ink-card py-2.5 pr-4 pl-2.5">
          <span className="grid size-11 place-items-center rounded-[4px] bg-white">
            <QrGlyph className="size-8 text-ink" />
          </span>
          <div>
            <p className="font-mono text-[13px] text-white md:text-[14px]">qr.mechadux.com/p/model-x</p>
            <p className="label-mono mt-0.5 text-[9.5px] text-white/45">
              AKTİF KATMAN <span className="text-accent-bright tabular-nums">{count}/4</span> · QR AYNI
            </p>
          </div>
        </div>
        <span className="h-8 w-px bg-white/25" aria-hidden />
      </div>

      {/* veri yolu + düğümler */}
      <div className="relative">
        <span className="absolute top-0 right-[12.5%] left-[12.5%] hidden h-px bg-white/25 md:block" aria-hidden />
        <ul className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
          {LAYERS.map((l, i) => {
            const active = on[i];
            return (
              <li key={l.no} className="flex flex-col items-center">
                <span
                  aria-hidden
                  className={cn(
                    "hidden h-6 w-px transition-colors duration-300 md:block",
                    active ? "bg-accent-bright" : "bg-white/20",
                  )}
                />
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-pressed={active}
                  disabled={i === 0}
                  className={cn(
                    "relative w-full overflow-hidden rounded-md border px-3 py-3 text-left transition-colors duration-300",
                    active ? "border-accent-bright/60 bg-accent/10" : "border-white/12 bg-transparent hover:border-white/30",
                    i === 0 && "cursor-default",
                  )}
                >
                  <span className="flex items-center justify-between">
                    <span className={cn("label-mono text-[10px]", active ? "text-accent-bright" : "text-white/40")}>
                      {l.no}
                    </span>
                    <span
                      className={cn(
                        "label-mono text-[9px]",
                        active ? "text-ok" : "text-white/40",
                      )}
                    >
                      {i === 0 ? "TEMEL" : active ? "AÇIK" : "TEK TIKLA AÇ"}
                    </span>
                  </span>
                  <span className="mt-1.5 block font-display text-[14px] font-semibold leading-tight tracking-[-0.01em] text-white">
                    {l.short}
                  </span>
                  {active && (
                    <motion.span
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent-bright"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: DUR.slow, ease: EASE }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
