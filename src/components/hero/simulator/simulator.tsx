"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { BookOpen, Box, Lock, MessageSquareText, Signal, BatteryMedium } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "@/lib/motion";
import type { Locale } from "@/i18n/config";
import { DEFAULT_LANG, PHONE, PRODUCT, RTL_LANGS, SIM, detectLang, type GuideLang } from "./data";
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

// Tarayıcının dil listesi oturum boyunca değişmez; abonelik gerekmez.
const noSubscribe = () => () => {};
const browserLang = () => detectLang(navigator.languages ?? [navigator.language]);
const serverLang = () => null;

/** Hero sağ kolonu: blueprint zemin + fiziksel QR etiketi + mobil ürün pasaportu. */
export function Simulator({ locale }: { locale: Locale }) {
  const t = SIM[locale];
  const [tab, setTab] = useState<TabId>("guide");
  // Telefon dili, ürünün gerçek davranışı gibi ziyaretçinin tarayıcı dilinden gelir;
  // desteklenmiyorsa sitenin dili. Ziyaretçi elle değiştirirse o geçerli olur.
  const detected = useSyncExternalStore(noSubscribe, browserLang, serverLang);
  const [chosen, setChosen] = useState<GuideLang | null>(null);
  const lang = chosen ?? detected ?? DEFAULT_LANG[locale];
  const p = PHONE[lang];
  const code = lang.toLowerCase();
  const dir = RTL_LANGS.includes(lang) ? "rtl" : "ltr";

  return (
    <div className="relative flex h-full flex-col items-center gap-5 overflow-hidden px-4 py-8 sm:px-8 md:py-10">
      {/* Fiziksel etiket -> URL akışı */}
      <div className="relative flex w-full max-w-[360px] items-center gap-3 rounded-md border border-line bg-surface p-2.5">
        <div className="grid size-11 shrink-0 place-items-center rounded-[4px] border border-line bg-canvas">
          <QrGlyph className="size-8 text-fg" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="label-mono text-[10px] text-fg-muted">
            {t.label} · {PRODUCT.serial} · CE
          </p>
          <p className="label-mono mt-0.5 truncate text-[10.5px] normal-case tracking-[0.02em] text-fg">
            {PRODUCT.url}
          </p>
        </div>
        <span className="label-mono shrink-0 rounded-[4px] bg-fg px-1.5 py-1 text-[9.5px] text-white">
          {t.scanned}
        </span>
      </div>

      {/* Telefon */}
      <div className="relative w-full max-w-[360px] rounded-[26px] border border-fg/15 bg-ink p-[5px]">
        <div className="flex h-[600px] flex-col overflow-hidden rounded-[21px] bg-surface sm:h-[620px]">
          {/* durum çubuğu */}
          <div className="flex h-7 shrink-0 items-center justify-between px-5 font-mono text-[10.5px] font-semibold text-fg">
            <span>09:41</span>
            <span className="flex items-center gap-1">
              <Signal className="size-3" strokeWidth={1.5} />
              <BatteryMedium className="size-3.5" strokeWidth={1.5} />
            </span>
          </div>

          {/* adres çubuğu */}
          <div className="mx-3 flex h-8 shrink-0 items-center gap-1.5 rounded-md bg-canvas px-2.5 text-fg-muted">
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
        </div>
      </div>

      <p className="relative text-center text-[13px] text-fg-muted">
        {t.caption}
      </p>
    </div>
  );
}
