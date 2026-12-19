import {
  ArrowRight,
  Camera,
  CornerDownRight,
  FileDown,
  FileText,
  Languages,
  MessageSquareText,
  Ruler,
  ScanLine,
  Search,
  Store,
} from "lucide-react";
import type { ReactNode } from "react";
import { GridSection } from "@/components/grid";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { cn } from "@/lib/cn";
import { Architecture } from "./architecture";
import { REVISIONS } from "./data";
import { SignalFeed } from "./signal-feed";

function BentoCard({
  no,
  title,
  desc,
  children,
  className,
  delay = 0,
}: {
  no: string;
  title: string;
  desc: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className={cn("flex min-w-0 flex-col rounded-md border border-ink-line bg-ink-card", className)}
    >
      <header className="px-5 pt-5 md:px-6 md:pt-6">
        <p className="label-mono text-accent-bright">KATMAN {no}</p>
        <h3 className="mt-2 text-[21px] text-white md:text-[23px]">{title}</h3>
        <p className="mt-2 max-w-[46ch] text-[14.5px] leading-relaxed text-white/60">{desc}</p>
      </header>
      <div className="mt-auto p-3 pt-6 md:p-4 md:pt-8">{children}</div>
    </Reveal>
  );
}

function Chip({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="label-mono inline-flex items-center gap-1.5 rounded-[4px] border border-ink-line px-2 py-1 text-[9.5px] text-white/70">
      {icon}
      {children}
    </span>
  );
}

const ic = "size-3 shrink-0";

export function Layers() {
  return (
    <GridSection
      id="platform"
      tone="dark"
      index="02"
      label="PLATFORM — TEK QR, BÜYÜYEN ALTYAPI"
      className="scroll-mt-16"
    >
      {/* başlık */}
      <div className="px-5 pt-16 pb-12 text-center md:px-8 md:pt-24 md:pb-14">
        <Reveal>
          <h2 className="mx-auto max-w-[20ch] text-[32px] text-white sm:text-[40px] lg:text-[46px]">
            4 modüler katman. <span className="text-white/50">Etiketteki QR hiç değişmez.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-5 max-w-[60ch] text-[16px] leading-relaxed text-white/60">
            Bugün yalnızca kılavuzla başlasanız bile sahadaki fiziksel QR kod aynı kalır. AI, 3D/AR ve
            analitik katmanları aynı adrese tek tıkla eklenir; yeniden etiketleme, yeniden baskı yok.
          </p>
        </Reveal>
      </div>

      <div className="px-5 pb-14 md:px-8 md:pb-20">
        <Reveal delay={0.12}>
          <Architecture />
        </Reveal>
      </div>

      {/* bento */}
      <div className="grid gap-3 border-t border-ink-line p-3 pb-16 md:p-4 md:pb-24 lg:grid-cols-12">
        {/* 01 */}
        <BentoCard
          no="01"
          title="Yasal Dijital Kılavuz"
          desc="Telefon dilinde otomatik açılan, revizyon geçmişi kayıtlı, tek tıkla çevrimdışı PDF veren 2023/1230 uyumlu kılavuz."
          className="lg:col-span-5"
        >
          <div className="rounded-md border border-ink-line bg-ink">
            <p className="label-mono border-b border-ink-line px-3.5 py-2.5 text-[9.5px] text-white/50">
              REVİZYON TARİHÇESİ
            </p>
            <ol>
              {REVISIONS.map((r) => (
                <li
                  key={r.rev}
                  className="flex items-center gap-3 border-b border-ink-line px-3.5 py-2.5 last:border-b-0"
                >
                  <span
                    className={cn(
                      "label-mono w-[58px] shrink-0 text-[10px]",
                      r.current ? "text-accent-bright" : "text-white/55",
                    )}
                  >
                    {r.rev}
                  </span>
                  <span className={cn("min-w-0 flex-1 truncate text-[12.5px]", r.current ? "text-white" : "text-white/55")}>
                    {r.note}
                  </span>
                  <span className="label-mono shrink-0 text-[9.5px] text-white/50">{r.date}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Chip icon={<Languages className={ic} strokeWidth={1.5} />}>TELEFON DİLİ: DE → DEUTSCH</Chip>
            <Chip icon={<FileDown className={ic} strokeWidth={1.5} />}>ÇEVRİMDIŞI PDF</Chip>
          </div>
        </BentoCard>

        {/* 02 */}
        <BentoCard
          no="02"
          title="Kaynaklı AI Teknik Asistan"
          desc="Katı RAG: yalnızca sizin kılavuzunuzdan, sayfa atıflı cevap. Kılavuzda olmayan soru uydurulmaz; Türkçe özetle WhatsApp'tan servisinize düşer."
          className="lg:col-span-7"
          delay={0.06}
        >
          <div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-stretch">
            {[
              { icon: <MessageSquareText className="size-4" strokeWidth={1.5} />, k: "SORU", v: "“V-3 tahliye vanası nerede?”" },
              { icon: <Search className="size-4" strokeWidth={1.5} />, k: "KILAVUZDA ARA", v: "68 sayfa · 4 dil" },
              { icon: <FileText className="size-4" strokeWidth={1.5} />, k: "CEVAP + KAYNAK", v: "[Sayfa 13 — §4.1]" },
            ].map((s, i) => (
              <div key={s.k} className="contents">
                {i > 0 && (
                  <span className="hidden place-items-center text-white/30 sm:grid" aria-hidden>
                    <ArrowRight className="size-4" strokeWidth={1.5} />
                  </span>
                )}
                <div className="rounded-md border border-ink-line bg-ink p-3">
                  <span className="text-white/60">{s.icon}</span>
                  <p className="label-mono mt-2 text-[9.5px] text-white/55">{s.k}</p>
                  <p className="mt-1 text-[13px] text-white">{s.v}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <div className="flex items-start gap-2.5 rounded-md border border-ink-line bg-ink p-3">
              <CornerDownRight className="mt-0.5 size-4 shrink-0 text-white/50" strokeWidth={1.5} />
              <div>
                <p className="label-mono text-[9.5px] text-white/55">KILAVUZDA YOK</p>
                <p className="mt-1 flex items-center gap-1.5 text-[13px] text-white">
                  <WhatsAppIcon className="size-3.5 text-ok" /> Türkçe özetle servise eskalasyon
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-md border border-ink-line bg-ink p-3">
              <Camera className="mt-0.5 size-4 shrink-0 text-white/50" strokeWidth={1.5} />
              <div>
                <p className="label-mono text-[9.5px] text-white/55">GÖRSEL ARIZA TANIMA</p>
                <p className="mt-1 text-[13px] text-white">Fotoğraf → parça + ilgili sayfa</p>
              </div>
            </div>
          </div>
        </BentoCard>

        {/* 03 */}
        <BentoCard
          no="03"
          title="3D Arıza Seçici & WebAR"
          desc="Müşteri WhatsApp'tan gelen tek linkle makineyi mekânına 1:1 yerleştirir. Bayiler stokta olmayan modeli bile gösterir: Sonsuz Raf."
          className="lg:col-span-5"
        >
          <div className="rounded-md border border-ink-line bg-ink p-3">
            <svg viewBox="0 0 300 120" className="w-full" aria-label="1:1 yerleşim ölçü şeması" role="img">
              {/* zemin ızgarası */}
              <g stroke="rgba(255,255,255,0.06)">
                {Array.from({ length: 16 }, (_, i) => (
                  <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="120" />
                ))}
                {Array.from({ length: 7 }, (_, i) => (
                  <line key={`h${i}`} x1="0" y1={i * 20} x2="300" y2={i * 20} />
                ))}
              </g>
              {/* makine izdüşümü */}
              <rect x="70" y="30" width="160" height="62" fill="rgba(107,149,224,0.12)" stroke="#6B95E0" strokeDasharray="4 3" />
              <rect x="70" y="30" width="72" height="62" fill="rgba(107,149,224,0.12)" stroke="#6B95E0" />
              {/* ölçüler */}
              <g stroke="rgba(255,255,255,0.45)" strokeWidth="0.8">
                <line x1="70" y1="104" x2="230" y2="104" />
                <line x1="70" y1="100" x2="70" y2="108" />
                <line x1="230" y1="100" x2="230" y2="108" />
                <line x1="244" y1="30" x2="244" y2="92" />
                <line x1="240" y1="30" x2="248" y2="30" />
                <line x1="240" y1="92" x2="248" y2="92" />
              </g>
              <g fill="rgba(255,255,255,0.6)" fontFamily="var(--font-mono)" fontSize="8" letterSpacing="0.5">
                <text x="150" y="116" textAnchor="middle">2400 MM</text>
                <text x="252" y="64">1250</text>
                <text x="74" y="24">K-420 · 1:1 AR YERLEŞİM</text>
              </g>
            </svg>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Chip icon={<ScanLine className={ic} strokeWidth={1.5} />}>UYGULAMA YOK · TARAYICI</Chip>
            <Chip icon={<Ruler className={ic} strokeWidth={1.5} />}>“SIĞAR MI?” CEVABI</Chip>
            <Chip icon={<Store className={ic} strokeWidth={1.5} />}>SONSUZ RAF</Chip>
          </div>
        </BentoCard>

        {/* 04 */}
        <BentoCard
          no="04"
          title="Sıcak Müşteri Sinyali & Yönetici ROI Karnesi"
          desc="Hangi bayinin, hangi ülkede, hangi modeli kaç kez incelediğini görün. Arızaların dağılımı Ar-Ge’ye, çözülen soru sayısı yönetime raporlanır."
          className="lg:col-span-7"
          delay={0.06}
        >
          <SignalFeed />
        </BentoCard>
      </div>
    </GridSection>
  );
}
