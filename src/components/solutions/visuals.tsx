import { CircleAlert, FileText, Send } from "lucide-react";
import { AI_CHAT, PARTS } from "@/components/hero/simulator/data";
import { cn } from "@/lib/cn";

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

const REVISIONS = [
  { rev: "2.4", date: "12.11.2026", note: "E-14 tahliye adımı eklendi", by: "Teknik Müdür", current: true },
  { rev: "2.3", date: "03.06.2026", note: "Almanca ve Fransızca çeviri onayı", by: "Teknik Müdür", current: false },
  { rev: "2.2", date: "18.01.2026", note: "Servo bakım periyodu güncellendi", by: "Kalite Sorumlusu", current: false },
];

export function GuideVisual() {
  return (
    <Frame title="K-420 Kullanım Kılavuzu — revizyonlar" note="Örnek veri">
      <div className="flex flex-wrap gap-2 border-b border-line px-5 py-4">
        {["Türkçe", "Deutsch", "English", "Français"].map((l, i) => (
          <span
            key={l}
            className={cn(
              "rounded-[4px] border px-2.5 py-1 text-[13px]",
              i === 0 ? "border-fg bg-fg text-white" : "border-line text-fg-muted",
            )}
          >
            {l}
          </span>
        ))}
      </div>
      <table className="w-full text-left text-[14px]">
        <thead className="text-[12.5px] text-fg-muted">
          <tr className="border-b border-line">
            <th className="px-5 py-2.5 font-medium">Sürüm</th>
            <th className="px-2 py-2.5 font-medium">Değişiklik</th>
            <th className="hidden px-5 py-2.5 font-medium sm:table-cell">Onaylayan</th>
          </tr>
        </thead>
        <tbody>
          {REVISIONS.map((r) => (
            <tr key={r.rev} className="border-b border-line last:border-b-0">
              <td className="px-5 py-3 align-top">
                <span className="font-semibold text-fg">Rev. {r.rev}</span>
                <span className="block text-[12.5px] text-fg-muted">{r.date}</span>
              </td>
              <td className="px-2 py-3 align-top text-fg">
                {r.note}
                {r.current && (
                  <span className="mt-1 block w-fit rounded-[4px] bg-ok/10 px-1.5 py-0.5 text-[12px] font-medium text-[#047857]">
                    Yürürlükte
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
        Çevrimdışı PDF ve güvenlik föyü her revizyonda yeniden oluşturulur.
      </div>
    </Frame>
  );
}

export function AssistantVisual() {
  return (
    <Frame title="Servis asistanı — örnek yanıt" note="Örnek veri">
      <div className="space-y-4 p-5">
        <p className="ml-auto w-fit max-w-[85%] rounded-md bg-canvas px-3.5 py-2.5 text-[14.5px] text-fg">{AI_CHAT.question}</p>
        <div className="max-w-[92%] rounded-md border border-line px-4 py-3.5">
          <p className="text-[14.5px] text-fg">{AI_CHAT.intro}</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[14px] leading-relaxed text-fg-muted">
            {AI_CHAT.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p className="mt-3 flex items-start gap-2 rounded-[4px] bg-danger/[0.06] px-3 py-2 text-[13.5px] text-[#b91c1c]">
            <CircleAlert className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
            {AI_CHAT.shield}
          </p>
          <p className="mt-3 text-[13px] text-fg-muted">
            Kaynak: <span className="font-medium text-fg">K-420 Kılavuzu, {AI_CHAT.source}</span>
          </p>
        </div>
        <p className="flex items-center gap-2 text-[13.5px] text-fg-muted">
          <Send className="size-4" strokeWidth={1.5} />
          Sorun sürerse talep, Türkçe özetle servis ekibinize iletilir.
        </p>
      </div>
    </Frame>
  );
}

export function PartsVisual() {
  return (
    <Frame title="K-420 — parça seçici" note="Örnek veri">
      <table className="w-full text-left text-[14px]">
        <thead className="text-[12.5px] text-fg-muted">
          <tr className="border-b border-line">
            <th className="px-5 py-2.5 font-medium">Parça</th>
            <th className="px-2 py-2.5 font-medium">Parça no</th>
            <th className="px-5 py-2.5 font-medium">Stok</th>
          </tr>
        </thead>
        <tbody>
          {Object.values(PARTS).map((p) => (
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
        Teknisyen 3D modelde parçaya dokunduğunda bu bilgilerle talep oluşturulur.
      </p>
    </Frame>
  );
}

const DISTRIBUTION = [
  { label: "4.2 Pnömatik sistem (E-14)", value: 34 },
  { label: "3.1 Kontrol paneli", value: 22 },
  { label: "5.4 Servo ayarı", value: 18 },
  { label: "2.3 Kurulum", value: 14 },
  { label: "Diğer", value: 12 },
];

export function AnalyticsVisual() {
  return (
    <Frame title="Aylık rapor — soru dağılımı" note="Örnek rapor · Kasım 2026">
      <ul className="space-y-4 p-5">
        {DISTRIBUTION.map((d) => (
          <li key={d.label}>
            <div className="flex justify-between text-[14px]">
              <span className="text-fg">{d.label}</span>
              <span className="font-medium text-fg">%{d.value}</span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-canvas">
              <div className="h-full rounded-full bg-accent" style={{ width: `${d.value}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <dl className="grid grid-cols-3 border-t border-line text-center">
        {[
          ["1.284", "Görüntülenme"],
          ["11", "Ülke"],
          ["72", "Sahada çözülen soru"],
        ].map(([v, k]) => (
          <div key={k} className="border-r border-line px-2 py-4 last:border-r-0">
            <dt className="text-[12.5px] text-fg-muted">{k}</dt>
            <dd className="mt-1 text-[18px] font-semibold text-fg">{v}</dd>
          </div>
        ))}
      </dl>
    </Frame>
  );
}

export const SOLUTION_VISUALS: Record<string, () => React.ReactNode> = {
  "dijital-kilavuz": GuideVisual,
  "servis-asistani": AssistantVisual,
  "3d-webar": PartsVisual,
  "saha-analitigi": AnalyticsVisual,
};
