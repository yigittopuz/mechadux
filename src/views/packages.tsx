import { Check, Minus } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/cta-band";
import { Faq } from "@/components/layout/faq";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { getComparison, getPackages } from "@/content/packages";
import { PACKAGE_PARAM, path, type Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";
import { cn } from "@/lib/cn";

const TR = {
  description:
    "Tek seferlik kurulum ve 12 aylık abonelikten oluşan dört Mechadux paketi: 3D ve Satış Hızlandırıcı, Uyum ve AI Starter, AI Servis Pro, Tam Ürün Merkezi.",
  h1: "İhtiyacınıza göre başlayın, aynı QR üzerinde genişletin",
  lead: "Her paket tek seferlik kurulum ve 12 aylık abonelikten oluşur. Fiyatlar ürün ve dil sayısına göre belirlenir; ürününüzü inceledikten sonra yazılı teklif sunarız.",
  pilotTitle: "Kurucu pilot programı",
  pilotText: "İlk 5 firma için kurulum ve abonelikte pilot koşulları uygulanır.",
  quote: "Teklif isteyin",
  terms: "Kurulum + 12 ay abonelik",
  included: "Dahil",
  notIncluded: "Dahil değil",
  cmpEyebrow: "Karşılaştırma",
  cmpTitle: "Paket kapsamları",
  cmpCaption: "Paket kapsam karşılaştırması",
  feature: "Özellik",
  faqEyebrow: "Sık sorulan sorular",
  faqTitle: "Fiyatlandırma ve sözleşme",
  ctaTitle: "Ürününüze özel teklif alın",
  faq: [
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
  ],
};

const EN: typeof TR = {
  description:
    "Four Mechadux packages, each made up of a one-off set-up fee and a 12-month subscription: 3D Sales Accelerator, Compliance & AI Starter, AI Service Pro and Complete Product Hub.",
  h1: "Start with what you need, expand on the same QR code",
  lead: "Each package consists of a one-off set-up and a 12-month subscription. Prices depend on the number of products and languages; we send a written quote after reviewing your product.",
  pilotTitle: "Founding pilot program",
  pilotText: "Pilot terms apply to set-up and subscription for the first 5 companies.",
  quote: "Request a quote",
  terms: "Set-up + 12-month subscription",
  included: "Included",
  notIncluded: "Not included",
  cmpEyebrow: "Comparison",
  cmpTitle: "What each package includes",
  cmpCaption: "Package scope comparison",
  feature: "Feature",
  faqEyebrow: "Frequently asked questions",
  faqTitle: "Pricing and contract",
  ctaTitle: "Get a quote for your product",
  faq: [
    {
      q: "How is pricing determined?",
      a: "Each package consists of a one-off set-up fee and a 12-month subscription. The set-up fee depends on the number of products, the number of languages and the state of your existing documentation; we send a written quote after reviewing your product.",
    },
    {
      q: "Can we switch between packages?",
      a: "Yes. Because all modules run on the same QR code and the same address, your labels and content stay the same when you upgrade.",
    },
    {
      q: "What happens when the subscription ends?",
      a: "All content is delivered to you as a static HTML and PDF package. Because your own subdomain is used, your QR codes keep working on your own server.",
    },
    {
      q: "What does the founding pilot program cover?",
      a: "Pilot terms apply to set-up and subscription for the first 5 companies. Details are shared at the quotation stage.",
    },
  ],
};

const T = { tr: TR, en: EN };

export const packagesMetadata = (l: Locale): Metadata =>
  pageMetadata(l, "packages", { title: UI[l].packages, description: T[l].description });

function Cell({ v, t }: { v: boolean | string; t: (typeof T)["tr"] }) {
  if (typeof v === "string") return <span className="text-[14.5px] text-fg">{v}</span>;
  return v ? (
    <Check className="mx-auto size-5 text-accent" strokeWidth={1.5} aria-label={t.included} />
  ) : (
    <Minus className="mx-auto size-4 text-fg-muted/50" strokeWidth={1.5} aria-label={t.notIncluded} />
  );
}

export function PackagesView({ locale: l }: { locale: Locale }) {
  const t = T[l];
  const PACKAGES = getPackages(l);
  const COMPARISON = getComparison(l);
  return (
    <>
      <PageHeader
        locale={l}
        crumbs={[{ label: UI[l].packages }]}
        eyebrow={UI[l].packages}
        title={t.h1}
        lead={t.lead}
        aside={
          <div className="rounded-lg border border-line bg-surface p-6">
            <p className="text-[15px] font-semibold text-fg">{t.pilotTitle}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">
              {t.pilotText}
            </p>
            <ButtonLink href={path("contact", l)} className="mt-5">
              {t.quote}
            </ButtonLink>
          </div>
        }
      />

      <Section aria-label={UI[l].packages}>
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
              <p className="mt-7 text-[14px] text-fg-muted">{t.terms}</p>
              <ButtonLink
                href={`${path("contact", l)}?${PACKAGE_PARAM[l]}=${p.id}`}
                variant={p.featured ? "primary" : "secondary"}
                className="mt-3 w-full"
              >
                {t.quote}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted" aria-labelledby="comparison">
        <SectionHeader id="comparison" eyebrow={t.cmpEyebrow} title={t.cmpTitle} />
        <div className="mt-10 overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full min-w-[760px] text-left">
            <caption className="sr-only">{t.cmpCaption}</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="w-[32%] px-5 py-4 text-[14px] font-semibold text-fg-muted">{t.feature}</th>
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
                        <Cell v={v} t={t} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </Section>

      <Section aria-labelledby="pricing-faq">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="pricing-faq" eyebrow={t.faqEyebrow} title={t.faqTitle} />
          </div>
          <div className="lg:col-span-8">
            <Faq items={t.faq} />
          </div>
        </div>
      </Section>

      <CtaBand locale={l} title={t.ctaTitle} />
    </>
  );
}
