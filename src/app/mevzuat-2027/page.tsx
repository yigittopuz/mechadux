import { Check, Info, X } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/cta-band";
import { Faq } from "@/components/layout/faq";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { COMPARISON_ROWS, FAQ, REQUIREMENTS, SOURCE_NOTE, TIMELINE } from "@/content/regulation";

export const metadata: Metadata = {
  title: "2023/1230/AB Makine Yönetmeliği Rehberi",
  description:
    "20 Ocak 2027'de uygulanmaya başlayan 2023/1230/AB Makine Yönetmeliği'nin dijital kullanım talimatı şartları: 10 yıl erişim, indirilebilirlik, basılı kopya talebi.",
  alternates: { canonical: "/mevzuat-2027" },
};

export default function RegulationPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "2027 Mevzuatı" }]}
        eyebrow="Mevzuat rehberi"
        title="2023/1230/AB Makine Yönetmeliği ve dijital kullanım talimatı"
        lead="Yeni yönetmelik 20 Ocak 2027'de 2006/42/AT Makine Direktifi'nin yerini alıyor. Kullanım talimatının dijital olarak sağlanmasına izin veriyor; ancak erişim, süre ve format konusunda açık şartlar getiriyor."
        aside={
          <ol className="rounded-lg border border-line bg-surface">
            {TIMELINE.map((t, i) => (
              <li key={t.date} className="flex gap-4 border-b border-line px-5 py-4 last:border-b-0">
                <span
                  className={
                    i === TIMELINE.length - 1
                      ? "mt-1.5 size-2.5 shrink-0 rounded-full bg-accent"
                      : "mt-1.5 size-2.5 shrink-0 rounded-full border border-fg-muted/50"
                  }
                  aria-hidden
                />
                <div>
                  <p className="text-[15px] font-semibold text-fg">{t.date}</p>
                  <p className="mt-0.5 text-[14.5px] leading-snug text-fg-muted">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        }
      />

      <Section aria-labelledby="sartlar">
        <SectionHeader
          id="sartlar"
          eyebrow="Temel şartlar"
          title="Dijital kullanım talimatı için öne çıkan yükümlülükler"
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
              Mechadux bu şartların her biri için hazır bir karşılık sunar: kalıcı adres, PDF çıktısı, basılı kopya akışı ve
              revizyon kaydı.
            </p>
            <ButtonLink href="/cozumler#dijital-kilavuz" variant="secondary" className="mt-6 self-start">
              Dijital kılavuz modülü
            </ButtonLink>
          </li>
        </ol>
      </Section>

      <Section tone="muted" aria-labelledby="karsilastirma">
        <SectionHeader
          id="karsilastirma"
          eyebrow="Karşılaştırma"
          title="Kâğıt veya statik PDF kılavuz ile Mechadux"
        />
        <div className="mt-12 overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full min-w-[640px] text-left">
            <caption className="sr-only">Kâğıt kılavuz ve Mechadux karşılaştırması</caption>
            <thead>
              <tr className="border-b border-line text-[14px]">
                <th scope="col" className="w-[22%] px-5 py-4 font-semibold text-fg-muted">Konu</th>
                <th scope="col" className="w-[39%] px-5 py-4 font-semibold text-fg">Kâğıt / statik PDF</th>
                <th scope="col" className="w-[39%] bg-accent/[0.04] px-5 py-4 font-semibold text-fg">Mechadux</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((r) => (
                <tr key={r.k} className="border-b border-line align-top last:border-b-0">
                  <th scope="row" className="px-5 py-4 text-[15px] font-semibold text-fg">{r.k}</th>
                  <td className="px-5 py-4">
                    <span className="flex gap-2.5 text-[15px] leading-relaxed text-fg-muted">
                      <X className="mt-1 size-4 shrink-0 text-danger" strokeWidth={1.5} aria-label="Eksik" />
                      {r.paper}
                    </span>
                  </td>
                  <td className="bg-accent/[0.04] px-5 py-4">
                    <span className="flex gap-2.5 text-[15px] leading-relaxed text-fg">
                      <Check className="mt-1 size-4 shrink-0 text-ok" strokeWidth={1.5} aria-label="Karşılanır" />
                      {r.mx}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section aria-labelledby="sss">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="sss" eyebrow="Sık sorulan sorular" title="Uyum sürecinde en çok sorulanlar" />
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

      <CtaBand
        title="Kılavuzunuzun uyum durumunu birlikte değerlendirelim"
        text="Mevcut kılavuzunuzu paylaşın; dijital talimat şartları açısından eksikleri ve geçiş takvimini içeren bir değerlendirme hazırlayalım."
        whatsappMessage="Merhaba, kılavuzumuzun 2023/1230/AB dijital talimat şartlarına uygunluğunu değerlendirmek istiyoruz."
      />
    </>
  );
}
