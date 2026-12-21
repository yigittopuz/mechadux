"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { BookOpen, Box, Lock, MessageSquareText } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "@/lib/motion";
import type { Locale } from "@/i18n/config";
import { DEFAULT_LANG, PHONE, PRODUCT, RTL_LANGS, SIM, type GuideLang } from "./data";
import { LangPicker } from "./lang-picker";
import { QrGlyph } from "./qr-glyph";
import { TabGuide } from "./tab-guide";
import { TabAi } from "./tab-ai";
import { Tab3d } from "./tab-3d";

type TabId = "guide" | "ai" | "3d";

const TABS: { id: TabId; Icon: typeof BookOpen }[] = [
  { id: "guide", Icon: BookOpen },
  { id: "ai", Icon: MessageSquareText },
  { id: "3d", Icon: Box },
];

/** Hero sağ kolonu: blueprint zemin + fiziksel QR etiketi + mobil ürün pasaportu. */
export function Simulator({ locale }: { locale: Locale }) {
  const t = SIM[locale];
  const [tab, setTab] = useState<TabId>("guide");
  // Telefon, ziyaretçinin seçtiği site dilinde açılır (TR→TR, DE→DE ...).
  // Ziyaretçi telefondan başka bir dil seçerse o geçerli olur.
  const [chosen, setChosen] = useState<GuideLang | null>(null);
  const lang = chosen ?? DEFAULT_LANG[locale];
  const p = PHONE[lang];
  const code = lang.toLowerCase();
  const dir = RTL_LANGS.includes(lang) ? "rtl" : "ltr";
  // Sayfa açılınca etiket bir kez taranır; "hareketi azalt" açıksa doğrudan sonuç gösterilir.
  const still = useReducedMotion();

  return (
    <div className="relative flex h-full flex-col items-center gap-5 overflow-hidden px-4 py-8 sm:px-8 md:py-10">
      {/* Fiziksel etiket -> URL akışı */}
      <div className="relative flex w-full max-w-[372px] items-center gap-3 rounded-md border border-line bg-surface p-2.5">
        <div className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-[4px] border border-line bg-canvas">
          <QrGlyph className="size-8 text-fg" />
          {!still && (
            <motion.span
              aria-hidden
              className="absolute inset-x-0 top-0 h-[2px] bg-accent"
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: [2, 40, 2, 40], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.6, delay: 0.35, ease: "easeInOut", times: [0, 0.4, 0.75, 1] }}
            />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="label-mono text-[10px] text-fg-muted">
            {t.label} · {PRODUCT.serial} · CE
          </p>
          <p className="label-mono mt-0.5 truncate text-[10.5px] normal-case tracking-[0.02em] text-fg">
            {PRODUCT.url}
          </p>
        </div>
        <motion.span
          className="label-mono shrink-0 rounded-[4px] bg-fg px-1.5 py-1 text-[9.5px] text-white"
          initial={still ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: DUR.base, delay: still ? 0 : 1.9, ease: EASE }}
        >
          {t.scanned}
        </motion.span>
      </div>

      {/* Telefon: ince ve eşit kenarlı, ada çentikli büyük ekran (Pro Max oranları, ~19.5:9) */}
      <div className="relative w-full max-w-[372px]">
        {/* yan tuşlar: solda eylem + ses, sağda güç + kamera kontrolü */}
        <span aria-hidden className="absolute -left-[2.5px] top-[112px] h-[30px] w-[3px] rounded-l-[2px] bg-[#4a4e55]" />
        <span aria-hidden className="absolute -left-[2.5px] top-[164px] h-[54px] w-[3px] rounded-l-[2px] bg-[#4a4e55]" />
        <span aria-hidden className="absolute -left-[2.5px] top-[230px] h-[54px] w-[3px] rounded-l-[2px] bg-[#4a4e55]" />
        <span aria-hidden className="absolute -right-[2.5px] top-[188px] h-[86px] w-[3px] rounded-r-[2px] bg-[#4a4e55]" />
        <span aria-hidden className="absolute -right-[2px] top-[372px] h-[44px] w-[2.5px] rounded-r-[2px] bg-[#3a3d43]" />

        {/* titanyum çerçeve > siyah ince kenar > ekran */}
        <div className="rounded-[58px] border border-[#5d626a] bg-[#30343a] p-[3px]">
          <div className="rounded-[55px] bg-black p-[7px]">
            <div className="relative flex aspect-[350/730] min-h-[560px] flex-col overflow-hidden rounded-[48px] bg-surface">
              {/* ada */}
              <div
                aria-hidden
                className="absolute top-[11px] left-1/2 z-10 flex h-[28px] w-[94px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-[9px]"
              >
                <span className="size-[9px] rounded-full bg-[#141a26] ring-1 ring-[#232a38]" />
              </div>

              {/* durum çubuğu: saat ve simgeler adanın iki yanında */}
              <div aria-hidden className="flex h-[50px] shrink-0 items-center justify-between px-[22px] pt-[3px] text-fg">
                <span className="w-[78px] text-center text-[15px] font-semibold tracking-[-0.01em]">9:41</span>
                <span className="flex w-[78px] items-center justify-center gap-[5px]">
                  <svg viewBox="0 0 18 12" className="h-[11px] w-[17px]" fill="currentColor">
                    <rect x="0" y="7.5" width="3" height="4.5" rx="1" />
                    <rect x="5" y="5" width="3" height="7" rx="1" />
                    <rect x="10" y="2.5" width="3" height="9.5" rx="1" />
                    <rect x="15" y="0" width="3" height="12" rx="1" />
                  </svg>
                  <svg viewBox="0 0 16 12" className="h-[11px] w-[15px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                    <path d="M1.4 4.4a9.4 9.4 0 0 1 13.2 0" />
                    <path d="M4.1 7.1a5.5 5.5 0 0 1 7.8 0" />
                    <circle cx="8" cy="10" r="1.3" fill="currentColor" stroke="none" />
                  </svg>
                  <svg viewBox="0 0 27 13" className="h-[12px] w-[25px]">
                    <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity="0.35" />
                    <rect x="2" y="2" width="17" height="9" rx="2.3" fill="currentColor" />
                    <path d="M25 4.3v4.4c.9-.3 1.5-1.2 1.5-2.2S25.9 4.6 25 4.3Z" fill="currentColor" fillOpacity="0.4" />
                  </svg>
                </span>
              </div>

              {/* adres çubuğu */}
              <div className="mx-3.5 flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-canvas px-4 text-fg-muted">
                <Lock className="size-3 shrink-0" strokeWidth={1.5} />
                <span className="truncate font-mono text-[10.5px]">{PRODUCT.url}</span>
              </div>

              {/* telefon dilindeki ürün sayfası */}
              <div lang={code} dir={dir} className="flex min-h-0 flex-1 flex-col">
                {/* ürün başlığı */}
                <div className="flex shrink-0 items-start justify-between gap-3 px-4 pt-3.5 pb-2.5">
                  <div className="min-w-0">
                    <p className="label-mono text-[9.5px] text-fg-muted">{p.passport}</p>
                    <p className="mt-1 font-display text-[16px] font-semibold leading-tight tracking-[-0.02em] text-fg">
                      {p.product}
                    </p>
                  </div>
                  <span
                    dir="ltr"
                    className="label-mono mt-0.5 shrink-0 rounded-[4px] border border-accent/40 px-1.5 py-0.5 text-[9.5px] text-accent"
                  >
                    {PRODUCT.rev}
                  </span>
                </div>

                {/* telefon dili: tüm sekmelerde ortak */}
                <div lang={locale} dir="ltr" className="shrink-0 px-4 pb-3">
                  <LangPicker id="phone-lang" lang={lang} label={t.phoneLang} onChange={setChosen} />
                </div>

                {/* sekmeler */}
                <LayoutGroup id="sim-tabs">
                  <div role="tablist" aria-label={p.tablist} className="flex shrink-0 border-y border-line">
                    {TABS.map(({ id, Icon }) => {
                      const active = tab === id;
                      return (
                        <button
                          key={id}
                          id={`sim-tab-${id}`}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          aria-controls={`sim-panel-${id}`}
                          onClick={() => setTab(id)}
                          className={cn(
                            "relative flex h-11 flex-1 items-center justify-center gap-1.5 text-[12.5px] font-semibold transition-colors duration-200",
                            active ? "text-fg" : "text-fg-muted hover:text-fg",
                          )}
                        >
                          <Icon className="size-3.5" strokeWidth={1.5} />
                          {p.tabs[id]}
                          {active && (
                            <motion.span
                              layoutId="sim-tab-bar"
                              className="absolute inset-x-3 -bottom-px h-[2px] bg-fg"
                              transition={{ duration: DUR.base, ease: EASE }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </LayoutGroup>

                {/* panel */}
                <div className="relative min-h-0 flex-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={tab}
                      id={`sim-panel-${tab}`}
                      role="tabpanel"
                      aria-labelledby={`sim-tab-${tab}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: DUR.fast, ease: EASE }}
                      className="absolute inset-0"
                    >
                      {tab === "guide" && <TabGuide lang={lang} auto={chosen === null} />}
                      {tab === "ai" && <TabAi key={lang} locale={locale} lang={lang} />}
                      {tab === "3d" && <Tab3d lang={lang} />}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* ana ekran çizgisi */}
              <div aria-hidden className="grid h-[22px] shrink-0 place-items-center">
                <span className="h-[5px] w-[124px] rounded-full bg-fg" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="relative text-center text-[13px] text-fg-muted">
        {t.caption}
      </p>
    </div>
  );
}
