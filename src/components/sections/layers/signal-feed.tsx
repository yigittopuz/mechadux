"use client";

import { motion } from "framer-motion";
import { BarChart3, FileBarChart, Radar } from "lucide-react";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/motion";
import { SIGNALS } from "./data";

const ICON = { lead: Radar, report: FileBarChart, summary: BarChart3 } as const;

const list = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.45, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 14 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/** Kart 04: görünür alana girince bildirimler sırayla düşer. */
export function SignalFeed() {
  return (
    <div className="rounded-md border border-ink-line bg-ink">
      <div className="flex items-center justify-between border-b border-ink-line px-3.5 py-2.5">
        <p className="label-mono text-[9.5px] text-white/50">YÖNETİCİ PANELİ · K-420 · ÖRNEK VERİ</p>
        <p className="label-mono flex items-center gap-1.5 text-[9.5px] text-ok">
          <span className="relative flex size-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-ok opacity-60" />
            <span className="relative size-1.5 rounded-full bg-ok" />
          </span>
          CANLI
        </p>
      </div>
      <motion.ul
        variants={list}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        className="space-y-2 p-2.5"
      >
        {SIGNALS.map((s) => {
          const Icon = ICON[s.kind];
          const lead = s.kind === "lead";
          return (
            <motion.li
              key={s.title}
              variants={item}
              className={cn(
                "flex gap-3 rounded-md border p-3",
                lead ? "border-accent-bright/40 bg-accent/10" : "border-ink-line bg-ink-card",
              )}
            >
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-[4px] border",
                  lead ? "border-accent-bright/40 text-accent-bright" : "border-ink-line text-white/60",
                )}
              >
                <Icon className="size-4" strokeWidth={1.5} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="label-mono truncate text-[9.5px] text-white/55">{s.tag}</p>
                  <p className="label-mono shrink-0 text-[9.5px] text-white/50">{s.time}</p>
                </div>
                <p className="mt-1 text-[13.5px] leading-snug text-white">
                  <span className="font-semibold">{s.title}</span>
                  <span className="text-white/35"> · </span>
                  <span className="text-white/75">{s.text}</span>
                </p>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}
