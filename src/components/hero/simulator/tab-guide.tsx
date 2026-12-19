"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Download, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "@/lib/motion";
import { GUIDE, PHONE, type GuideLang } from "./data";
type PdfState = "idle" | "loading" | "done";

/** `auto`: dil tarayıcıdan algılandı (elle seçilmedi). */
export function TabGuide({ lang, auto }: { lang: GuideLang; auto: boolean }) {
  // PDF durumu dile bağlıdır: dil değişince indirme düğmesi baştan başlar.
  const [pdfState, setPdfState] = useState<{ lang: GuideLang; s: PdfState }>({ lang, s: "idle" });
  const pdf = pdfState.lang === lang ? pdfState.s : "idle";
  const setPdf = (s: PdfState) => setPdfState({ lang, s });
  const timer = useRef<number | undefined>(undefined);
  const g = GUIDE[lang];

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const startPdf = () => {
    if (pdf === "loading") return;
    setPdf("loading");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPdf("done"), 1100);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={lang}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.fast, ease: EASE }}
          >
            {auto ? (
              <p className="label-mono flex items-center gap-1.5 text-[9.5px] text-ok">
                <span className="size-1 rounded-full bg-ok" aria-hidden />
                {g.detected}
              </p>
            ) : (
              <p className="label-mono flex items-center gap-1.5 text-[9.5px] text-fg-muted">
                <span className="size-1 rounded-full bg-fg-muted" aria-hidden />
                {PHONE[lang].manual}
              </p>
            )}

            {/* Telefon içi demo içerik: sayfanın başlık hiyerarşisine girmez */}
            <p className="mt-2.5 font-display text-[15px] font-semibold leading-snug tracking-[-0.015em] text-fg">
              {g.title}
            </p>

            {/* güvenlik talimatı */}
            <div className="mt-3.5 rounded-md border border-danger/25 bg-danger/[0.04] p-3">
              <p className="flex items-center gap-1.5 text-[12px] font-semibold text-danger">
                <TriangleAlert className="size-3.5 shrink-0" strokeWidth={1.5} />
                {g.safetyHead}
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-fg">{g.safety}</p>
            </div>

            {/* içindekiler */}
            <ol className="mt-3.5 divide-y divide-line border-y border-line">
              {g.toc.map(([t, p], i) => (
                <li
                  key={t}
                  className={cn(
                    "flex items-center justify-between py-2 text-[12px]",
                    i === 3 ? "font-semibold text-fg" : "text-fg-muted",
                  )}
                >
                  <span className="whitespace-pre">{t}</span>
                  <span className="font-mono text-[10.5px]">{p}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* PDF */}
      <div className="shrink-0 border-t border-line p-3">
        <button
          type="button"
          onClick={startPdf}
          className="relative flex h-11 w-full items-center justify-between overflow-hidden rounded-md border border-line px-3.5 text-start transition-colors duration-200 hover:border-fg/40"
        >
          {pdf === "loading" && (
            <motion.span
              aria-hidden
              className="absolute inset-0 origin-left bg-fg/[0.06] rtl:origin-right"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, ease: EASE }}
            />
          )}
          <span className="relative flex items-center gap-2 text-[12.5px] font-semibold text-fg">
            {pdf === "done" ? (
              <Check className="size-4 text-ok" strokeWidth={1.5} />
            ) : (
              <Download className="size-4" strokeWidth={1.5} />
            )}
            {pdf === "done" ? g.pdfDone : g.pdf}
          </span>
          <span className="label-mono relative text-[9px] text-fg-muted">{g.pdfMeta}</span>
        </button>
      </div>
    </div>
  );
}
