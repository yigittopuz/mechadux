"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Armchair, Check, Factory } from "lucide-react";
import { useState } from "react";
import { GridSection } from "@/components/grid";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "@/lib/motion";
import { whatsappLink } from "@/lib/site";

type LaneId = "makine" | "mekan";

const LANES = {
  makine: {
    Icon: Factory,
    tab: "İhracatçı Makine & Ekipman Üreticileri",
    tabShort: "Makine & Ekipman",
    title: "AB'ye makine satıyorsanız, 20 Ocak 2027 sizin teslim tarihiniz.",
    points: [
      ["2023/1230 UYUMU", "Dijital talimat, 10 yıl erişim ve basılı kopya şartları tek QR üzerinden karşılanır."],
      ["SERVİS YÜKÜ", "Yurt dışından gelen tekrar eden sorular kılavuz kaynaklı AI ile sahada çözülür."],
      ["CE DOSYASI", "Talimatın revizyon geçmişi ve dil sürümleri teknik dosyaya eklenebilir halde tutulur."],
      ["YEDEK PARÇA", "3D seçiciden parçaya dokunan teknisyen doğru P/N ile talep açar."],
    ],
    scenarioHead: "SAHA SENARYOSU · LYON, FR",
    scenario: [
      ["02:14", "Gece vardiyası: K-420 hattı E-14 ile durdu."],
      ["02:15", "Operatör makinedeki QR'ı okuttu; kılavuz Fransızca açıldı."],
      ["02:17", "AI, Sayfa 14 §4.2'ye dayanarak 4 adımlık kontrolü verdi."],
      ["02:26", "Konnektör yeniden oturtuldu; hat çalışıyor. Servis çağrısı açılmadı."],
    ],
    cta: "Makinem için demo istiyorum",
    msg: "Merhaba, ihracatçı makine üreticisiyiz. 2023/1230 uyumu için Mechadux demosu istiyoruz.",
  },
  mekan: {
    Icon: Armchair,
    tab: "Pergola, Mobilya, HORECA & Medikal Cihazlar",
    tabShort: "Pergola · Mobilya · HORECA",
    title: "“Mekâna sığar mı?” sorusunu satış görüşmesinden önce kapatın.",
    points: [
      ["1:1 WEBAR", "Müşteri WhatsApp'tan gelen tek linkle ürünü bahçesine, salonuna, mutfağına yerleştirir."],
      ["İTİRAZ", "Ölçü, renk ve modül seçenekleri gerçek boyutta görülür; tereddüt sahada çözülür."],
      ["SONSUZ RAF", "Bayi, showroomda olmayan modeli de tablette veya müşterinin telefonunda gösterir."],
      ["SICAK MÜŞTERİ", "Linki açan ve AR'da inceleyen müşteri anında satış ekibine bildirilir."],
    ],
    scenarioHead: "SATIŞ SENARYOSU · İZMİR, TR",
    scenario: [
      ["14:02", "Bayi, 4 × 3 m bioklimatik pergola linkini WhatsApp'tan gönderdi."],
      ["14:09", "Müşteri terasında AR'ı açtı, ürünü 1:1 yerleştirdi."],
      ["14:11", "3. kez inceleme → bayiye “sıcak müşteri” bildirimi düştü."],
      ["14:20", "Bayi aradı; keşif randevusu aynı gün için alındı."],
    ],
    cta: "Ürünüm için AR demosu istiyorum",
    msg: "Merhaba, ürünlerimiz için 1:1 WebAR ve Mechadux demosu istiyoruz.",
  },
} as const;

export function Sectors() {
  const [lane, setLane] = useState<LaneId>("makine");
  const L = LANES[lane];

  return (
    <GridSection id="sektorler" index="03" label="SEKTÖRLER — ÇİFT KULVAR" className="scroll-mt-16">
      <div className="px-5 pt-16 pb-10 md:px-8 md:pt-24">
        <Reveal>
          <h2 className="max-w-[22ch] text-[32px] sm:text-[40px] lg:text-[46px]">
            Aynı altyapı, iki farklı problem. <span className="text-fg-muted">Hangisi sizin?</span>
          </h2>
        </Reveal>
      </div>

      {/* sekmeler */}
      <LayoutGroup id="sector-tabs">
        <div role="tablist" aria-label="Sektör" className="grid grid-cols-2 border-y border-line">
          {(Object.keys(LANES) as LaneId[]).map((id, i) => {
            const t = LANES[id];
            const active = lane === id;
            return (
              <button
                key={id}
                id={`sector-tab-${id}`}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls={`sector-panel-${id}`}
                onClick={() => setLane(id)}
                className={cn(
                  "relative flex items-center gap-3 px-5 py-5 text-left transition-colors duration-200 md:px-8",
                  i === 0 && "border-r border-line",
                  active ? "bg-surface text-fg" : "text-fg-muted hover:text-fg",
                )}
              >
                <t.Icon className="size-5 shrink-0" strokeWidth={1.5} />
                <span>
                  <span className="label-mono block text-[10px] text-fg-muted">KULVAR {i === 0 ? "A" : "B"}</span>
                  <span className="mt-0.5 block font-display text-[15px] font-semibold leading-tight tracking-[-0.015em] md:text-[17px]">
                    <span className="md:hidden">{t.tabShort}</span>
                    <span className="hidden md:inline">{t.tab}</span>
                  </span>
                </span>
                {active && (
                  <motion.span
                    layoutId="sector-tab-bar"
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-accent"
                    transition={{ duration: DUR.base, ease: EASE }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      {/* panel */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={lane}
          id={`sector-panel-${lane}`}
          role="tabpanel"
          aria-labelledby={`sector-tab-${lane}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: DUR.base, ease: EASE }}
          className="grid lg:grid-cols-12"
        >
          <div className="px-5 py-12 md:px-8 md:py-16 lg:col-span-7 lg:border-r lg:border-line">
            <h3 className="max-w-[26ch] text-[24px] md:text-[30px]">{L.title}</h3>
            <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {L.points.map(([k, v]) => (
                <li key={k} className="border-t border-line pt-4">
                  <p className="label-mono flex items-center gap-2 text-accent">
                    <Check className="size-3.5" strokeWidth={1.5} />
                    {k}
                  </p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-fg-muted">{v}</p>
                </li>
              ))}
            </ul>
            <ButtonLink
              href={whatsappLink(L.msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10"
            >
              <WhatsAppIcon />
              {L.cta}
            </ButtonLink>
          </div>

          <div className="border-t border-line px-5 py-12 md:px-8 md:py-16 lg:col-span-5 lg:border-t-0">
            <div className="rounded-md border border-line bg-surface">
              <p className="label-mono border-b border-line px-4 py-3 text-fg-muted">{L.scenarioHead}</p>
              <ol className="relative px-4 py-2">
                <span className="absolute top-6 bottom-6 left-[77.5px] w-px bg-line" aria-hidden />
                {L.scenario.map(([t, s], i) => {
                  const last = i === L.scenario.length - 1;
                  return (
                    <li key={t} className="relative flex gap-5 py-3">
                      <span className="label-mono w-[38px] shrink-0 pt-0.5 text-fg-muted tabular-nums">{t}</span>
                      <span
                        aria-hidden
                        className={cn(
                          "relative z-10 mt-1.5 size-2 shrink-0 rounded-full border",
                          last ? "border-ok bg-ok" : "border-fg/30 bg-surface",
                        )}
                      />
                      <span className={cn("text-[14px] leading-snug", last ? "font-medium text-fg" : "text-fg-muted")}>
                        {s}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
            <p className="label-mono mt-3 text-[10px] text-fg-muted">TEMSİLİ SENARYO · DEMO VERİSİ</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </GridSection>
  );
}
