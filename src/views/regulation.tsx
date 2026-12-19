import { Check, Info, X } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/cta-band";
import { Faq } from "@/components/layout/faq";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { getRegulation } from "@/content/regulation";
import { getSolution, solutionHref } from "@/content/solutions";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";

const T = {
  tr: {
    title: "2023/1230/AB Makine Yönetmeliği Rehberi",
    description:
      "20 Ocak 2027'de uygulanmaya başlayan 2023/1230/AB Makine Yönetmeliği'nin dijital kullanım talimatı şartları: 10 yıl erişim, indirilebilirlik, basılı kopya talebi.",
    crumb: "2027 Mevzuatı",
    h1: "2023/1230/AB Makine Yönetmeliği ve dijital kullanım talimatı",
    lead: "Yeni yönetmelik 20 Ocak 2027'de 2006/42/AT Makine Direktifi'nin yerini alıyor. Kullanım talimatının dijital olarak sağlanmasına izin veriyor; ancak erişim, süre ve format konusunda açık şartlar getiriyor.",
    reqEyebrow: "Temel şartlar",
    reqTitle: "Dijital kullanım talimatı için öne çıkan yükümlülükler",
    reqAnswer:
      "Mechadux bu şartların her biri için hazır bir karşılık sunar: kalıcı adres, PDF çıktısı, basılı kopya akışı ve revizyon kaydı.",
    reqLink: "Dijital kılavuz modülü",
    cmpEyebrow: "Karşılaştırma",
    cmpTitle: "Kâğıt veya statik PDF kılavuz ile Mechadux",
    cmpCaption: "Kâğıt kılavuz ve Mechadux karşılaştırması",
    topic: "Konu",
    paper: "Kâğıt / statik PDF",
    missing: "Eksik",
    met: "Karşılanır",
    faqEyebrow: "Sık sorulan sorular",
    faqTitle: "Uyum sürecinde en çok sorulanlar",
    ctaTitle: "Kılavuzunuzun uyum durumunu birlikte değerlendirelim",
    ctaText:
      "Mevcut kılavuzunuzu paylaşın; dijital talimat şartları açısından eksikleri ve geçiş takvimini içeren bir değerlendirme hazırlayalım.",
    ctaWa: "Merhaba, kılavuzumuzun 2023/1230/AB dijital talimat şartlarına uygunluğunu değerlendirmek istiyoruz.",
  },
  en: {
    title: "EU Machinery Regulation 2023/1230 Guide",
    description:
      "Digital instructions requirements of the EU Machinery Regulation 2023/1230, applicable from 20 January 2027: 10-year access, downloadability and paper copies on request.",
    crumb: "2027 Regulation",
    h1: "EU Machinery Regulation 2023/1230 and digital instructions for use",
    lead: "On 20 January 2027 the new Regulation replaces Machinery Directive 2006/42/EC. It allows instructions for use to be provided digitally, but sets clear requirements on access, duration and format.",
    reqEyebrow: "Key requirements",
    reqTitle: "The main obligations for digital instructions for use",
    reqAnswer:
      "Mechadux provides a ready answer to each of these requirements: a permanent address, PDF output, a paper-copy request flow and a revision record.",
    reqLink: "Digital instructions module",
    cmpEyebrow: "Comparison",
    cmpTitle: "Paper or static PDF manuals vs. Mechadux",
    cmpCaption: "Comparison of paper manuals and Mechadux",
    topic: "Topic",
    paper: "Paper / static PDF",
    missing: "Not covered",
    met: "Covered",
    faqEyebrow: "Frequently asked questions",
    faqTitle: "The most common compliance questions",
    ctaTitle: "Let's assess your manual's compliance together",
    ctaText:
      "Share your current manual; we will prepare an assessment of the gaps against the digital instruction requirements and a transition schedule.",
    ctaWa: "Hello, we would like to assess whether our manual meets the digital instruction requirements of 2023/1230/EU.",
  },
};

export const regulationMetadata = (l: Locale): Metadata =>
  pageMetadata(l, "regulation", { title: T[l].title, description: T[l].description });

export function RegulationView({ locale: l }: { locale: Locale }) {
  const t = T[l];
  const { TIMELINE, REQUIREMENTS, COMPARISON_ROWS, FAQ, SOURCE_NOTE } = getRegulation(l);
  return (
    <>
      <PageHeader
        locale={l}
        crumbs={[{ label: t.crumb }]}
        eyebrow={UI[l].regulationGuide}
        title={t.h1}
        lead={t.lead}
        aside={
          <ol className="rounded-lg border border-line bg-surface">
            {TIMELINE.map((x, i) => (
              <li key={x.date} className="flex gap-4 border-b border-line px-5 py-4 last:border-b-0">
                <span
                  className={
                    i === TIMELINE.length - 1
                      ? "mt-1.5 size-2.5 shrink-0 rounded-full bg-accent"
                      : "mt-1.5 size-2.5 shrink-0 rounded-full border border-fg-muted/50"
                  }
                  aria-hidden
                />
                <div>
                  <p className="text-[15px] font-semibold text-fg">{x.date}</p>
                  <p className="mt-0.5 text-[14.5px] leading-snug text-fg-muted">{x.text}</p>
                </div>
              </li>
            ))}
          </ol>
        }
      />

      <Section aria-labelledby="requirements">
        <SectionHeader
          id="requirements"
          eyebrow={t.reqEyebrow}
          title={t.reqTitle}
        />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {REQUIREMENTS.map((r, i) => (
            <li key={r.title} className="bg-surface p-7">
              <p className="text-[14px] font-semibold text-fg-muted">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-[19px]">{r.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-fg-muted">{r.text}</p>
            </li>
          ))}
          <li className="flex flex-col justify-between bg-canvas p-7">
            <p className="text-[15.5px] leading-relaxed text-fg">
              {t.reqAnswer}
            </p>
            <ButtonLink href={solutionHref(l, getSolution(l, "guide"))} variant="secondary" className="mt-6 self-start">
              {t.reqLink}
            </ButtonLink>
          </li>
        </ol>
      </Section>

      <Section tone="muted" aria-labelledby="comparison">
        <SectionHeader
          id="comparison"
          eyebrow={t.cmpEyebrow}
          title={t.cmpTitle}
        />
        <div className="mt-12 overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full min-w-[640px] text-left">
            <caption className="sr-only">{t.cmpCaption}</caption>
            <thead>
              <tr className="border-b border-line text-[14px]">
                <th scope="col" className="w-[22%] px-5 py-4 font-semibold text-fg-muted">{t.topic}</th>
                <th scope="col" className="w-[39%] px-5 py-4 font-semibold text-fg">{t.paper}</th>
                <th scope="col" className="w-[39%] bg-accent/[0.04] px-5 py-4 font-semibold text-fg">Mechadux</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((r) => (
                <tr key={r.k} className="border-b border-line align-top last:border-b-0">
                  <th scope="row" className="px-5 py-4 text-[15px] font-semibold text-fg">{r.k}</th>
                  <td className="px-5 py-4">
                    <span className="flex gap-2.5 text-[15px] leading-relaxed text-fg-muted">
                      <X className="mt-1 size-4 shrink-0 text-danger" strokeWidth={1.5} aria-label={t.missing} />
                      {r.paper}
                    </span>
                  </td>
                  <td className="bg-accent/[0.04] px-5 py-4">
                    <span className="flex gap-2.5 text-[15px] leading-relaxed text-fg">
                      <Check className="mt-1 size-4 shrink-0 text-ok" strokeWidth={1.5} aria-label={t.met} />
                      {r.mx}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section aria-labelledby="faq">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="faq" eyebrow={t.faqEyebrow} title={t.faqTitle} />
          </div>
          <div className="lg:col-span-8">
            <Faq items={FAQ} />
            <p className="mt-8 flex gap-3 rounded-md border border-line bg-canvas p-4 text-[14px] leading-relaxed text-fg-muted">
              <Info className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
              {SOURCE_NOTE}
            </p>
          </div>
        </div>
      </Section>

      <CtaBand locale={l} title={t.ctaTitle} text={t.ctaText} whatsappMessage={t.ctaWa} />
    </>
  );
}
