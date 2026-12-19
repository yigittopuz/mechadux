import { CircleAlert, FileText, Send } from "lucide-react";
import { AI_CHAT, DEFAULT_LANG, PARTS } from "@/components/hero/simulator/data";
import type { SolutionKey } from "@/content/solutions";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

const T = {
  tr: {
    sample: "Örnek veri",
    guideTitle: "K-420 Kullanım Kılavuzu — revizyonlar",
    version: "Sürüm",
    change: "Değişiklik",
    approvedBy: "Onaylayan",
    inForce: "Yürürlükte",
    pdfNote: "Çevrimdışı PDF ve güvenlik föyü her revizyonda yeniden oluşturulur.",
    assistantTitle: "Servis asistanı — örnek yanıt",
    source: "Kaynak",
    manual: "K-420 Kılavuzu",
    handoff: "Sorun sürerse talep, Türkçe özetle servis ekibinize iletilir.",
    partsTitle: "K-420 — parça seçici",
    part: "Parça",
    partNo: "Parça no",
    stock: "Stok",
    partsNote: "Teknisyen 3D modelde parçaya dokunduğunda bu bilgilerle talep oluşturulur.",
    analyticsTitle: "Aylık rapor — soru dağılımı",
    analyticsNote: "Örnek rapor · Kasım 2026",
    pct: (v: number) => `%${v}`,
    kpis: [
      ["1.284", "Görüntülenme"],
      ["11", "Ülke"],
      ["72", "Sahada çözülen soru"],
    ],
    revisions: [
      { rev: "2.4", date: "12.11.2026", note: "E-14 tahliye adımı eklendi", by: "Teknik Müdür", current: true },
      { rev: "2.3", date: "03.06.2026", note: "Almanca ve Fransızca çeviri onayı", by: "Teknik Müdür", current: false },
      { rev: "2.2", date: "18.01.2026", note: "Servo bakım periyodu güncellendi", by: "Kalite Sorumlusu", current: false },
    ],
    distribution: [
      { label: "4.2 Pnömatik sistem (E-14)", value: 34 },
      { label: "3.1 Kontrol paneli", value: 22 },
      { label: "5.4 Servo ayarı", value: 18 },
      { label: "2.3 Kurulum", value: 14 },
      { label: "Diğer", value: 12 },
    ],
  },
  en: {
    sample: "Sample data",
    guideTitle: "K-420 Operating Manual — revisions",
    version: "Version",
    change: "Change",
    approvedBy: "Approved by",
    inForce: "In force",
    pdfNote: "The offline PDF and safety sheet are regenerated with every revision.",
    assistantTitle: "Service assistant — sample answer",
    source: "Source",
    manual: "K-420 Manual",
    handoff: "If the problem persists, the request is forwarded to your service team with a summary.",
    partsTitle: "K-420 — part selector",
    part: "Part",
    partNo: "Part no.",
    stock: "Stock",
    partsNote: "When a technician taps a part on the 3D model, a request is created with this information.",
    analyticsTitle: "Monthly report — question distribution",
    analyticsNote: "Sample report · November 2026",
    pct: (v: number) => `${v}%`,
    kpis: [
      ["1,284", "Views"],
      ["11", "Countries"],
      ["72", "Questions resolved on site"],
    ],
    revisions: [
      { rev: "2.4", date: "12.11.2026", note: "E-14 pressure release step added", by: "Technical Manager", current: true },
      { rev: "2.3", date: "03.06.2026", note: "German and French translations approved", by: "Technical Manager", current: false },
      { rev: "2.2", date: "18.01.2026", note: "Servo maintenance interval updated", by: "Quality Officer", current: false },
    ],
    distribution: [
      { label: "4.2 Pneumatic system (E-14)", value: 34 },
      { label: "3.1 Control panel", value: 22 },
      { label: "5.4 Servo adjustment", value: 18 },
      { label: "2.3 Installation", value: 14 },
      { label: "Other", value: 12 },
    ],
  },
};

/* Çözüm sayfası görselleri: statik, örnek veriyle; yalnızca HTML/CSS. */

function Frame({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center justify-between gap-4 border-b border-line bg-canvas px-5 py-3">
        <p className="text-[14px] font-semibold text-fg">{title}</p>
        {note && <p className="text-[12.5px] text-fg-muted">{note}</p>}
      </div>
      {children}
    </figure>
  );
}


export function GuideVisual({ locale }: { locale: Locale }) {
  const t = T[locale];
  return (
    <Frame title={t.guideTitle} note={t.sample}>
      <div className="flex flex-wrap gap-2 border-b border-line px-5 py-4">
        {["Türkçe", "Deutsch", "English", "Français", "العربية"].map((l, i) => (
          <span
            key={l}
            lang={l === "العربية" ? "ar" : undefined}
            className={cn(
              "rounded-[4px] border px-2.5 py-1 text-[13px]",
              i === (locale === "en" ? 2 : 0) ? "border-fg bg-fg text-white" : "border-line text-fg-muted",
            )}
          >
            {l}
          </span>
        ))}
      </div>
      <table className="w-full text-left text-[14px]">
        <thead className="text-[12.5px] text-fg-muted">
          <tr className="border-b border-line">
            <th className="px-5 py-2.5 font-medium">{t.version}</th>
            <th className="px-2 py-2.5 font-medium">{t.change}</th>
            <th className="hidden px-5 py-2.5 font-medium sm:table-cell">{t.approvedBy}</th>
          </tr>
        </thead>
        <tbody>
          {t.revisions.map((r) => (
            <tr key={r.rev} className="border-b border-line last:border-b-0">
              <td className="px-5 py-3 align-top">
                <span className="font-semibold text-fg">Rev. {r.rev}</span>
                <span className="block text-[12.5px] text-fg-muted">{r.date}</span>
              </td>
              <td className="px-2 py-3 align-top text-fg">
                {r.note}
                {r.current && (
                  <span className="mt-1 block w-fit rounded-[4px] bg-ok/10 px-1.5 py-0.5 text-[12px] font-medium text-[#047857]">
                    {t.inForce}
                  </span>
                )}
              </td>
              <td className="hidden px-5 py-3 align-top text-fg-muted sm:table-cell">{r.by}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center gap-2 border-t border-line px-5 py-3 text-[13px] text-fg-muted">
        <FileText className="size-4" strokeWidth={1.5} />
        {t.pdfNote}
      </div>
    </Frame>
  );
}

export function AssistantVisual({ locale }: { locale: Locale }) {
  const t = T[locale];
  const chat = AI_CHAT[DEFAULT_LANG[locale]];
  return (
    <Frame title={t.assistantTitle} note={t.sample}>
      <div className="space-y-4 p-5">
        <p className="ml-auto w-fit max-w-[85%] rounded-md bg-canvas px-3.5 py-2.5 text-[14.5px] text-fg">{chat.question}</p>
        <div className="max-w-[92%] rounded-md border border-line px-4 py-3.5">
          <p className="text-[14.5px] text-fg">{chat.intro}</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] leading-relaxed text-fg-muted">
            {chat.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p className="mt-3 flex items-start gap-2 rounded-[4px] bg-danger/[0.06] px-3 py-2 text-[13.5px] text-[#b91c1c]">
            <CircleAlert className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
            {chat.shield}
          </p>
          <p className="mt-3 text-[13px] text-fg-muted">
            {t.source}: <span className="font-medium text-fg">{t.manual}, {chat.source}</span>
          </p>
        </div>
        <p className="flex items-center gap-2 text-[13.5px] text-fg-muted">
          <Send className="size-4" strokeWidth={1.5} />
          {t.handoff}
        </p>
      </div>
    </Frame>
  );
}

export function PartsVisual({ locale }: { locale: Locale }) {
  const t = T[locale];
  return (
    <Frame title={t.partsTitle} note={t.sample}>
      <table className="w-full text-left text-[14px]">
        <thead className="text-[12.5px] text-fg-muted">
          <tr className="border-b border-line">
            <th className="px-5 py-2.5 font-medium">{t.part}</th>
            <th className="px-2 py-2.5 font-medium">{t.partNo}</th>
            <th className="px-5 py-2.5 font-medium">{t.stock}</th>
          </tr>
        </thead>
        <tbody>
          {Object.values(PARTS[DEFAULT_LANG[locale]]).map((p) => (
            <tr key={p.pn} className="border-b border-line last:border-b-0">
              <td className="px-5 py-3 align-top">
                <span className="font-medium text-fg">{p.name}</span>
                <span className="block text-[12.5px] text-fg-muted">{p.spec}</span>
              </td>
              <td className="px-2 py-3 align-top font-mono text-[13px] text-fg">{p.pn}</td>
              <td className={cn("px-5 py-3 align-top text-[13.5px]", p.stockOk ? "text-[#047857]" : "text-fg-muted")}>
                {p.stock}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-line px-5 py-3 text-[13px] text-fg-muted">
        {t.partsNote}
      </p>
    </Frame>
  );
}


export function AnalyticsVisual({ locale }: { locale: Locale }) {
  const t = T[locale];
  return (
    <Frame title={t.analyticsTitle} note={t.analyticsNote}>
      <ul className="space-y-4 p-5">
        {t.distribution.map((d) => (
          <li key={d.label}>
            <div className="flex justify-between text-[14px]">
              <span className="text-fg">{d.label}</span>
              <span className="font-medium text-fg">{t.pct(d.value)}</span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-canvas">
              <div className="h-full rounded-full bg-accent" style={{ width: `${d.value}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <dl className="grid grid-cols-3 border-t border-line text-center">
        {t.kpis.map(([v, k]) => (
          <div key={k} className="border-r border-line px-2 py-4 last:border-r-0">
            <dt className="text-[12.5px] text-fg-muted">{k}</dt>
            <dd className="mt-1 text-[18px] font-semibold text-fg">{v}</dd>
          </div>
        ))}
      </dl>
    </Frame>
  );
}

export const SOLUTION_VISUALS: Record<SolutionKey, (p: { locale: Locale }) => React.ReactNode> = {
  guide: GuideVisual,
  assistant: AssistantVisual,
  "3d": PartsVisual,
  analytics: AnalyticsVisual,
};
