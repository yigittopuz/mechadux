"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, FileText, Languages, RotateCcw, ShieldAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { DUR, EASE } from "@/lib/motion";
import type { Locale } from "@/i18n/config";
import { AI_CHAT as CHATS, DEFAULT_LANG, HANDOFF_SUMMARY, RTL_LANGS, SIM, type GuideLang } from "./data";
import { LangPicker } from "./lang-picker";

/**
 * Aşamalar:
 * 0 soru · 1 yazıyor · 2 giriş · 3..6 adımlar · 7 kaynak · 8 kalkan · 9 aktarım butonu
 */
const LAST = 9;
const TIMELINE = [0, 450, 1300, 1750, 2300, 2850, 3400, 3900, 4350, 4800];

const item = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE } },
};

export function TabAi({
  locale,
  lang,
  onLang,
}: {
  locale: Locale;
  lang: GuideLang;
  onLang: (l: GuideLang) => void;
}) {
  const AI_CHAT = CHATS[lang];
  const t = SIM[locale];
  const dir = RTL_LANGS.includes(lang) ? "rtl" : "ltr";
  const code = lang.toLowerCase();
  // Sohbet başka bir dildeyse servis ekibine giden özet sitenin dilinde gösterilir
  const summary = lang !== DEFAULT_LANG[locale] ? HANDOFF_SUMMARY[locale] : null;
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);
  const [run, setRun] = useState(0);
  const [sent, setSent] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) {
      const t = window.setTimeout(() => setStage(LAST), 0);
      return () => window.clearTimeout(t);
    }
    const ids = TIMELINE.map((ms, i) => window.setTimeout(() => setStage(i), ms));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [run, reduce, lang]);

  // Yeni içerik geldikçe sohbet alanını aşağı kaydır.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [stage, sent, reduce]);

  const changeLang = (l: GuideLang) => {
    if (l === lang) return;
    setSent(false);
    setStage(0);
    onLang(l);
  };

  const replay = () => {
    setSent(false);
    setStage(0);
    setRun((r) => r + 1);
  };

  const stepsShown = Math.max(0, Math.min(AI_CHAT.steps.length, stage - 2));

  return (
    <div className="flex h-full flex-col">
      <div className="shrink-0 px-4 pt-3.5">
        <LangPicker id="ai-lang" lang={lang} label={t.phoneLang} onChange={changeLang} />
      </div>
      <div
        ref={scroller}
        lang={code}
        dir={dir}
        className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 pt-3 pb-4"
        aria-live="polite"
      >
        {/* kullanıcı sorusu */}
        <div className="flex justify-end">
          <p className="max-w-[85%] rounded-md rounded-ee-[2px] bg-fg px-3 py-2 text-[12.5px] leading-snug text-white">
            {AI_CHAT.question}
          </p>
        </div>

        {/* yazıyor */}
        <AnimatePresence>
          {stage === 1 && (
            <motion.div
              key="typing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="label-mono flex items-center gap-2 text-[9.5px] text-fg-muted"
            >
              <span className="flex gap-0.5" aria-hidden>
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="size-1 rounded-full bg-fg-muted"
                    animate={{ opacity: [0.25, 1, 0.25] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: "linear" }}
                  />
                ))}
              </span>
              {AI_CHAT.searching}
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI cevabı */}
        {stage >= 2 && (
          <motion.div {...item} className="rounded-md border border-line bg-canvas p-3">
            <p className="label-mono text-[9.5px] text-fg-muted">{AI_CHAT.head}</p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-fg">{AI_CHAT.intro}</p>

            <ol className="mt-2 space-y-1.5">
              {AI_CHAT.steps.slice(0, stepsShown).map((s, i) => (
                <motion.li key={s} {...item} className="flex gap-2 text-[12px] leading-relaxed text-fg">
                  <span className="label-mono mt-[3px] shrink-0 text-[9.5px] text-accent">
                    0{i + 1}
                  </span>
                  <span>{s}</span>
                </motion.li>
              ))}
            </ol>

            {stage >= 7 && (
              <motion.p
                {...item}
                className="label-mono mt-2.5 inline-flex items-center gap-1.5 rounded-[4px] border border-line bg-surface px-1.5 py-1 text-[9.5px] text-fg"
              >
                <FileText className="size-3" strokeWidth={1.5} />[{AI_CHAT.source}]
              </motion.p>
            )}
          </motion.div>
        )}

        {/* güvenlik kalkanı */}
        {stage >= 8 && (
          <motion.div
            {...item}
            role="alert"
            className="flex gap-2.5 rounded-md border border-danger/30 bg-danger/[0.05] p-3"
          >
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-danger" strokeWidth={1.5} />
            <div>
              <p className="label-mono text-[9.5px] text-danger">{AI_CHAT.shieldLabel}</p>
              <p className="mt-1 text-[12px] font-medium leading-snug text-fg">{AI_CHAT.shield}</p>
            </div>
          </motion.div>
        )}

        {sent && (
          <motion.p
            {...item}
            className="flex gap-2 rounded-md border border-ok/30 bg-ok/[0.06] p-2.5 text-[11.5px] leading-snug text-fg"
          >
            <Check className="mt-px size-3.5 shrink-0 text-ok" strokeWidth={1.5} />
            {AI_CHAT.handoffDone}
          </motion.p>
        )}

        {sent && summary && (
          <motion.div
            {...item}
            lang={locale}
            dir="ltr"
            className="rounded-md border border-line bg-surface p-3"
          >
            <p className="label-mono flex items-center gap-1.5 text-[9.5px] text-fg-muted">
              <Languages className="size-3" strokeWidth={1.5} />
              {summary.title}
            </p>
            <p className="mt-1.5 text-[11.5px] leading-snug text-fg">{summary.text(lang)}</p>
          </motion.div>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2 border-t border-line p-3">
        <button
          type="button"
          lang={code}
          dir={dir}
          disabled={stage < LAST || sent}
          onClick={() => setSent(true)}
          className="flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-md bg-fg px-3 text-[12px] font-semibold text-white transition-[background-color,opacity] duration-200 hover:bg-fg/90 disabled:opacity-40"
        >
          <WhatsAppIcon className="size-3.5" />
          <span className="truncate">{AI_CHAT.handoff}</span>
          <span className="sr-only"> (WhatsApp)</span>
        </button>
        <button
          type="button"
          onClick={replay}
          aria-label={t.replay}
          className="grid size-11 shrink-0 place-items-center rounded-md border border-line text-fg-muted transition-colors duration-200 hover:text-fg"
        >
          <RotateCcw className="size-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
