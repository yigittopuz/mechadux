"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Check, Download, Globe, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "@/lib/motion";
import type { Locale } from "@/i18n/config";
import { GUIDE, RTL_LANGS, SIM, type GuideLang } from "./data";

const LANGS: GuideLang[] = ["TR", "DE", "EN", "FR", "AR"];
type PdfState = "idle" | "loading" | "done";

export function TabGuide({ locale }: { locale: Locale }) {
  const [lang, setLang] = useState<GuideLang>(locale === "en" ? "EN" : "TR");
  const [pdf, setPdf] = useState<PdfState>("idle");
  const timer = useRef<number | undefined>(undefined);
  const g = GUIDE[lang];
  const dir = RTL_LANGS.includes(lang) ? "rtl" : "ltr";

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const startPdf = () => {
    if (pdf === "loading") return;
    setPdf("loading");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPdf("done"), 1100);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-3.5 pb-4">
        {/* dil seçici */}
        <div className="flex items-center justify-between gap-2">
          <LayoutGroup id="guide-lang">
            <div role="radiogroup" aria-label={SIM[locale].guideLang} className="flex rounded-md border border-line p-0.5">
              {LANGS.map((l) => {
                const active = l === lang;
                return (
                  <button
                    key={l}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setLang(l);
                      setPdf("idle");
                    }}
                    className={cn(
                      "label-mono relative h-9 w-10 rounded-[4px] text-[10.5px] transition-colors duration-200",
                      active ? "text-white" : "text-fg-muted hover:text-fg",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="guide-lang-pill"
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
          <Globe className="size-4 text-fg-muted" strokeWidth={1.5} aria-hidden />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={lang}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.fast, ease: EASE }}
            lang={lang.toLowerCase()}
            dir={dir}
          >
            <p className="label-mono mt-3 flex items-center gap-1.5 text-[9.5px] text-ok">
              <span className="size-1 rounded-full bg-ok" aria-hidden />
              {g.detected}
            </p>

            <h3 className="mt-2.5 text-[15px] leading-snug tracking-[-0.015em] text-fg">{g.title}</h3>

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
          lang={lang.toLowerCase()}
          dir={dir}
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
