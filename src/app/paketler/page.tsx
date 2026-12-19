import { Check, Minus } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/cta-band";
import { Faq } from "@/components/layout/faq";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { COMPARISON, PACKAGES } from "@/content/packages";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Paketler",
  description:
    "Tek seferlik kurulum ve 12 aylık abonelikten oluşan dört Mechadux paketi: 3D ve Satış Hızlandırıcı, Uyum ve AI Starter, AI Servis Pro, Tam Ürün Merkezi.",
  alternates: { canonical: "/paketler" },
};

const PRICING_FAQ = [
  {
    q: "Fiyatlandırma nasıl belirleniyor?",
    a: "Her paket tek seferlik kurulum bedeli ve 12 aylık abonelikten oluşur. Kurulum bedeli ürün sayısı, dil sayısı ve mevcut dokümanların durumuna göre belirlenir; ürününüzü inceledikten sonra yazılı teklif sunarız.",
  },
  {
    q: "Paketler arasında geçiş yapabilir miyiz?",
    a: "Evet. Modüller aynı QR kod ve aynı adres üzerinde çalıştığı için üst pakete geçişte etiketleriniz ve içerikleriniz değişmez.",
  },
  {
    q: "Abonelik sona ererse ne olur?",
    a: "Tüm içerik statik HTML ve PDF paketi olarak size teslim edilir. Kendi alt alan adınız kullanıldığı için QR kodlarınız kendi sunucunuzda çalışmaya devam eder.",
  },
  {
    q: "Kurucu pilot programı neleri kapsıyor?",
    a: "İlk 5 firma için kurulum ve abonelikte pilot koşulları uygulanır. Ayrıntılar teklif aşamasında paylaşılır.",
  },
] as const;

function Cell({ v }: { v: boolean | string }) {
  if (typeof v === "string") return <span className="text-[14.5px] text-fg">{v}</span>;
  return v ? (
    <Check className="mx-auto size-5 text-accent" strokeWidth={1.5} aria-label="Dahil" />
  ) : (
    <Minus className="mx-auto size-4 text-fg-muted/50" strokeWidth={1.5} aria-label="Dahil değil" />
  );
}

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Paketler" }]}
        eyebrow="Paketler"
        title="İhtiyacınıza göre başlayın, aynı QR üzerinde genişletin"
        lead="Her paket tek seferlik kurulum ve 12 aylık abonelikten oluşur. Fiyatlar ürün ve dil sayısına göre belirlenir; ürününüzü inceledikten sonra yazılı teklif sunarız."
        aside={
          <div className="rounded-lg border border-line bg-surface p-6">
            <p className="text-[15px] font-semibold text-fg">Kurucu pilot programı</p>
            <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">
              İlk 5 firma için kurulum ve abonelikte pilot koşulları uygulanır.
            </p>
            <ButtonLink href="/iletisim" className="mt-5">
              Teklif isteyin
            </ButtonLink>
          </div>
        }
      />

      <Section aria-label="Paketler">
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((p) => (
            <li
              key={p.id}
              className={cn(
                "relative flex flex-col rounded-lg border bg-surface p-7",
                p.featured ? "border-accent ring-1 ring-accent" : "border-line",
              )}
            >
              <div className="flex min-h-6 items-start justify-between gap-3">
                {p.tag && (
                  <span
                    className={cn(
                      "rounded-[4px] px-2 py-0.5 text-[12.5px] font-semibold",
                      p.featured ? "bg-accent text-white" : "bg-canvas text-fg-muted",
                    )}
                  >
                    {p.tag}
                  </span>
                )}
              </div>
              <h2 className="mt-4 text-[22px]">{p.name}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{p.who}</p>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-[15px] leading-snug text-fg">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={1.5} />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-[14px] text-fg-muted">Kurulum + 12 ay abonelik</p>
              <ButtonLink
                href={`/iletisim?paket=${p.id}`}
                variant={p.featured ? "primary" : "secondary"}
                className="mt-3 w-full"
              >
                Teklif isteyin
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted" aria-labelledby="karsilastirma">
        <SectionHeader id="karsilastirma" eyebrow="Karşılaştırma" title="Paket kapsamları" />
        <div className="mt-10 overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full min-w-[760px] text-left">
            <caption className="sr-only">Paket kapsam karşılaştırması</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="w-[32%] px-5 py-4 text-[14px] font-semibold text-fg-muted">Özellik</th>
                {PACKAGES.map((p) => (
                  <th
                    key={p.id}
                    scope="col"
                    className={cn("px-3 py-4 text-center text-[14.5px] font-semibold text-fg", p.featured && "bg-accent/[0.05]")}
                  >
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            {COMPARISON.map((g) => (
              <tbody key={g.group}>
                <tr className="border-b border-line bg-canvas">
                  <th colSpan={PACKAGES.length + 1} scope="colgroup" className="px-5 py-2.5 text-[13.5px] font-semibold text-fg">
                    {g.group}
                  </th>
                </tr>
                {g.rows.map((r) => (
                  <tr key={r.label} className="border-b border-line last:border-b-0">
                    <th scope="row" className="px-5 py-3.5 text-[15px] font-normal text-fg">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={PACKAGES[i].id} className={cn("px-3 py-3.5 text-center", PACKAGES[i].featured && "bg-accent/[0.05]")}>
                        <Cell v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </Section>

      <Section aria-labelledby="fiyat-sss">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="fiyat-sss" eyebrow="Sık sorulan sorular" title="Fiyatlandırma ve sözleşme" />
          </div>
          <div className="lg:col-span-8">
            <Faq items={PRICING_FAQ} />
          </div>
        </div>
      </Section>

      <CtaBand title="Ürününüze özel teklif alın" />
    </>
  );
}
