import { GridDivider, GridSection } from "@/components/grid";

/*
 * Geçici altyapı kontrol sayfası — Prompt 2'de (Aciliyet Barı, Navbar, Hero) tamamen değiştirilecek.
 * Amacı yalnızca token, font ve grid bileşenlerinin doğru render edildiğini göstermek.
 */

const SWATCHES = [
  ["canvas", "#F7F8FA", "bg-canvas"],
  ["surface", "#FFFFFF", "bg-surface"],
  ["line", "#E2E6EC", "bg-line"],
  ["ink", "#0B111B", "bg-ink"],
  ["ink-card", "#121A26", "bg-ink-card"],
  ["fg", "#0F172A", "bg-fg"],
  ["fg-muted", "#475569", "bg-fg-muted"],
  ["accent", "#EA580C", "bg-accent"],
  ["ok", "#10B981", "bg-ok"],
  ["danger", "#DC2626", "bg-danger"],
] as const;

export default function Page() {
  return (
    <main>
      <GridSection index="00" label="Altyapı / Tasarım Sistemi">
        <div className="px-5 py-16 md:px-8 md:py-24">
          <p className="label-mono text-fg-muted">EU 2023/1230 · qr.mechadux.com/p/k-420</p>
          <h1 className="mt-4 max-w-3xl text-4xl md:text-6xl">
            Space Grotesk başlık. Tracking −0.03em, leading 1.08.
          </h1>
          <p className="mt-5 max-w-xl text-fg-muted">
            Plus Jakarta Sans gövde metni — 15/16px, rahat satır aralığı. Türkçe karakter kontrolü:
            ş ğ ı İ ç ö ü · Ä Ö Ü ß · é è à.
          </p>
        </div>
        <GridDivider />
        <ul className="grid grid-cols-2 sm:grid-cols-5">
          {SWATCHES.map(([name, hex, cls]) => (
            <li key={name} className="border-b border-r border-line p-4 [&:nth-child(5n)]:sm:border-r-0">
              <div className={`${cls} h-10 rounded-md border border-line`} />
              <p className="label-mono mt-3 text-fg">{name}</p>
              <p className="label-mono text-fg-muted">{hex}</p>
            </li>
          ))}
        </ul>
      </GridSection>

      <GridSection tone="dark" index="01" label="Dark kontrast bölümü">
        <div className="px-5 py-16 md:px-8 md:py-24">
          <div className="max-w-md rounded-md border border-ink-line bg-ink-card p-6">
            <p className="label-mono text-white/55">REV 2.4 · E-14</p>
            <p className="h-display mt-3 text-2xl">1px sınır, gölgesiz kart.</p>
          </div>
        </div>
      </GridSection>
    </main>
  );
}
