import { Check } from "lucide-react";
import { GridSection } from "@/components/grid";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { whatsappLink } from "@/lib/site";

/*
 * Paketler: tek seferlik kurulum + 12 aylık abonelik.
 * TODO: Fiyatlar netleşince `price` alanı eklenecek; şimdilik teklif üzerine.
 */

const LAYER_NAMES = ["Kılavuz", "AI", "3D/AR", "Sinyal"] as const;

const PACKAGES = [
  {
    no: "P-01",
    name: "3D & Satış Hızlandırıcı",
    who: "Pergola, mobilya, HORECA ve medikal cihaz satıcıları",
    layers: [false, false, true, true],
    features: [
      "1:1 WebAR + WhatsApp paylaşım linki",
      "Ürün fotoğrafı veya CAD'den 3D model hazırlığı",
      "Bayiler için Sonsuz Raf görünümü",
      "Sıcak müşteri bildirimi",
    ],
    featured: false,
  },
  {
    no: "P-02",
    name: "Uyum & AI Starter",
    tag: "2023/1230 ODAKLI",
    who: "AB'ye ihracat yapan makine üreticileri için başlangıç",
    layers: [true, true, false, false],
    features: [
      "Kalıcı QR + 2023/1230 uyumlu dijital kılavuz",
      "4 dil, telefon diline göre otomatik açılış",
      "Revizyon geçmişi + çevrimdışı PDF",
      "Baskıya hazır güvenlik föyü",
      "Kılavuz kaynaklı AI soru-cevap",
    ],
    featured: false,
  },
  {
    no: "P-03",
    name: "AI Servis Pro",
    tag: "ÖNERİLEN",
    who: "Yurt dışı servis yükünü azaltmak isteyen üreticiler",
    layers: [true, true, false, true],
    features: [
      "Starter'daki her şey",
      "Görsel arıza tanıma (fotoğraftan parça)",
      "Türkçe özetli WhatsApp servis eskalasyonu",
      "Aylık Ar-Ge arıza dağılım raporu",
      "Yönetici ROI karnesi",
    ],
    featured: true,
  },
  {
    no: "P-04",
    name: "Tam Ürün Merkezi",
    tag: "ENTERPRISE",
    who: "Çok ürün ailesi ve bayi ağı olan firmalar",
    layers: [true, true, true, true],
    features: [
      "Pro'daki her şey",
      "3D arıza & yedek parça seçici + WebAR",
      "Çoklu ürün ailesi ve bayi ağı yönetimi",
      "Sıcak müşteri sinyali tüm bayilerde",
      "Öncelikli kurulum ve ekip eğitimi",
    ],
    featured: false,
  },
] as const;

function LayerPills({ layers, featured }: { layers: readonly boolean[]; featured: boolean }) {
  return (
    <div className="grid grid-cols-4 gap-1" aria-label="Kapsanan katmanlar">
      {layers.map((on, i) => (
        <span
          key={i}
          className={cn(
            "label-mono flex h-7 items-center justify-center rounded-[3px] border text-[9px]",
            on
              ? featured
                ? "border-accent bg-accent text-white"
                : "border-fg bg-fg text-white"
              : "border-line text-fg-muted/60",
          )}
          title={`${String(i + 1).padStart(2, "0")} ${LAYER_NAMES[i]}`}
        >
          {String(i + 1).padStart(2, "0")}
          <span className="sr-only">
            {" "}
            {LAYER_NAMES[i]} {on ? "dahil" : "dahil değil"}
          </span>
        </span>
      ))}
    </div>
  );
}

export function Packages() {
  return (
    <GridSection id="paketler" index="05" label="PAKETLER — MODÜLER KAPSAM" className="scroll-mt-16">
      <div className="grid gap-8 px-5 pt-16 pb-10 md:px-8 md:pt-24 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="label-mono inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent/[0.06] px-2.5 py-1.5 text-accent">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden />
            SINIRLI KONTENJAN: İLK 5 FİRMA İÇİN KURUCU PİLOT AVANTAJI
          </p>
          <h2 className="mt-6 max-w-[20ch] text-[32px] sm:text-[40px] lg:text-[46px]">
            İhtiyacınız kadar katman. <span className="text-fg-muted">QR her pakette aynı.</span>
          </h2>
        </Reveal>

        {/* fiyatlama modeli */}
        <Reveal delay={0.08} className="self-end lg:col-span-5">
          <ol className="divide-y divide-line rounded-md border border-line bg-surface">
            <li className="flex gap-4 p-4">
              <span className="label-mono pt-0.5 text-accent">1</span>
              <div>
                <p className="font-display text-[16px] font-semibold tracking-[-0.015em]">Tek seferlik kurulum</p>
                <p className="mt-1 text-[14px] leading-relaxed text-fg-muted">
                  Kılavuz aktarımı, çeviri onayı, 3D hazırlık ve QR etiket dosyası.
                </p>
              </div>
            </li>
            <li className="flex gap-4 p-4">
              <span className="label-mono pt-0.5 text-accent">2</span>
              <div>
                <p className="font-display text-[16px] font-semibold tracking-[-0.015em]">12 aylık abonelik</p>
                <p className="mt-1 text-[14px] leading-relaxed text-fg-muted">
                  AB barındırma, AI kullanımı, revizyon güncellemeleri ve raporlar.
                </p>
              </div>
            </li>
          </ol>
        </Reveal>
      </div>

      <ul className="grid border-t border-line md:grid-cols-2 xl:grid-cols-4">
        {PACKAGES.map((p, i) => (
          <Reveal
            as="li"
            key={p.no}
            delay={i * 0.05}
            className={cn(
              "relative flex flex-col border-line px-5 pt-7 pb-6 md:px-6",
              "max-md:border-b md:max-xl:[&:nth-child(odd)]:border-r md:max-xl:[&:nth-child(-n+2)]:border-b xl:[&:not(:last-child)]:border-r",
              p.featured ? "bg-surface" : "bg-canvas",
            )}
          >
            {p.featured && (
              <span aria-hidden className="pointer-events-none absolute inset-0 border border-accent" />
            )}
            <div className="flex items-center justify-between gap-2">
              <span className="label-mono text-fg-muted">{p.no}</span>
              {"tag" in p && p.tag && (
                <span
                  className={cn(
                    "label-mono rounded-[3px] px-1.5 py-0.5 text-[9.5px]",
                    p.featured ? "bg-accent text-white" : "border border-line text-fg-muted",
                  )}
                >
                  {p.tag}
                </span>
              )}
            </div>
            <h3 className="mt-4 text-[22px]">{p.name}</h3>
            <p className="mt-1.5 min-h-[44px] text-[14px] leading-snug text-fg-muted">{p.who}</p>

            <div className="mt-5">
              <LayerPills layers={p.layers} featured={p.featured} />
            </div>

            <ul className="mt-6 flex-1 space-y-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-[14px] leading-snug text-fg">
                  <Check
                    className={cn("mt-0.5 size-4 shrink-0", p.featured ? "text-accent" : "text-fg-muted")}
                    strokeWidth={1.5}
                  />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-7 border-t border-line pt-4">
              <p className="label-mono text-[10px] text-fg-muted">KURULUM + 12 AY · FİYAT TEKLİFLE</p>
              <ButtonLink
                href={whatsappLink(`Merhaba, Mechadux "${p.name}" paketi için teklif almak istiyoruz.`)}
                target="_blank"
                rel="noopener noreferrer"
                variant={p.featured ? "primary" : "secondary"}
                className="mt-3 w-full"
              >
                <WhatsAppIcon />
                Teklif Al
              </ButtonLink>
            </div>
          </Reveal>
        ))}
      </ul>
    </GridSection>
  );
}
