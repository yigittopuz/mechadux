"use client";

import { useSyncExternalStore } from "react";
import { REGULATION } from "@/lib/site";

function daysUntil(iso: string): number {
  const ms = new Date(iso).getTime() - Date.now();
  return Math.max(0, Math.ceil(ms / 86_400_000));
}

const noopSubscribe = () => () => {};

/** Üst aciliyet şeridi. Gün sayacı yalnızca istemcide hesaplanır (statik HTML donmasın). */
export function UrgencyBar() {
  const days = useSyncExternalStore<number | null>(
    noopSubscribe,
    () => daysUntil(REGULATION.effective),
    () => null,
  );

  return (
    <div className="bg-ink text-white/80">
      <div className="label-mono mx-auto flex h-9 max-w-[1240px] items-center justify-between gap-4 px-5 text-[10.5px] md:px-8 md:text-[11px]">
        <p className="min-w-0 truncate">
          <span className="hidden sm:inline">
            <span className="text-white">{REGULATION.effectiveLabel}</span>
            <span className="mx-2 text-white/35">—</span>
            YENİ MAKİNE EMNİYETİ YÖNETMELİĞİ ({REGULATION.code}) YÜRÜRLÜĞE GİRİYOR.
          </span>
          <span className="sm:hidden">
            <span className="text-white">{REGULATION.code}</span>
            <span className="mx-1.5 text-white/35">·</span>
            {REGULATION.effectiveLabel}
          </span>
        </p>
        <p className="flex shrink-0 items-center gap-2" aria-live="polite">
          <span className="relative flex size-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-accent-bright opacity-60" />
            <span className="relative size-1.5 rounded-full bg-accent-bright" />
          </span>
          <span className="tabular-nums">
            KALAN <span className="text-white">{days === null ? "--" : days}</span> GÜN
          </span>
        </p>
      </div>
    </div>
  );
}
