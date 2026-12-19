import { Check } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import { CtaBand } from "@/components/layout/cta-band";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { ButtonLink } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Çözüm Ortaklığı Programı",
  description:
    "CE belgelendirme ve makine emniyeti danışmanları için Mechadux Çözüm Ortaklığı Programı: müşterilerinize 2023/1230/AB uyumlu dijital kılavuz sunun.",
  alternates: { canonical: "/cozum-ortakligi" },
};

const PARTNER_MSG = "Merhaba, CE / makine emniyeti danışmanıyım. Mechadux Çözüm Ortaklığı Programı hakkında bilgi almak istiyorum.";

const WHO = [
  "CE belgelendirme danışmanları",
  "Makine emniyeti ve risk değerlendirme uzmanları",
  "Teknik dokümantasyon ve çeviri firmaları",
  "Sanayi odaklı yazılım ve otomasyon entegratörleri",
] as const;

const STEPS = [
  { title: "Tanışma görüşmesi", text: "Müşteri profilinizi ve çalışma modelinizi konuşuruz." },
  { title: "Ortaklık anlaşması", text: "Yönlendirme veya birlikte satış modelinde anlaşırız; koşullar yazılı olarak belirlenir." },
  { title: "Ortak müşteri projesi", text: "Teknik dosya hazırlığında dijital kılavuz kurulumunu biz üstleniriz; siz uyum sürecine odaklanırsınız." },
] as const;

const BENEFITS = [
  "Müşterilerinize 2027 öncesi somut bir dijital talimat çözümü",
  "Kurulum ve teknik destek Mechadux ekibinde",
  "Ortak müşteri projeleri için öncelikli takvim",
  "Teknik dosyaya eklenebilir revizyon ve dil kayıtları",
] as const;

export default function PartnerPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Kurumsal", href: "/kurumsal" }, { label: "Çözüm Ortaklığı" }]}
        eyebrow="Çözüm Ortaklığı Programı"
        title="CE danışmanları ve makine emniyeti uzmanları için iş ortaklığı"
        lead="Müşterileriniz 2023/1230/AB'ye geçişte dijital talimat şartlarını karşılamak zorunda. Uyum sürecini siz yönetin, dijital kılavuz altyapısını biz kuralım."
        actions={
          <ButtonLink href={whatsappLink(PARTNER_MSG)} target="_blank" rel="noopener noreferrer" size="lg">
            <WhatsAppIcon />
            Programı görüşelim
          </ButtonLink>
        }
      />

      <Section aria-labelledby="kimler">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader id="kimler" eyebrow="Kimler için" title="Program kimlere yönelik" />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {WHO.map((w) => (
                <li key={w} className="py-4 text-[16.5px] text-fg">
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader eyebrow="Kazanımlar" title="Ortaklarımıza sunduklarımız" />
            <ul className="mt-8 space-y-3">
              {BENEFITS.map((b) => (
                <li key={b} className="flex gap-3 text-[16px] leading-relaxed text-fg">
                  <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={1.5} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="surec">
        <SectionHeader id="surec" eyebrow="Süreç" title="Nasıl başlıyoruz" />
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t-2 border-fg pt-5">
              <p className="text-[14px] font-semibold text-fg-muted">Adım {i + 1}</p>
              <h3 className="mt-2 text-[19px]">{s.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-fg-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand
        title="Ortaklık koşullarını konuşalım"
        text="Müşteri profilinizi ve çalışma şeklinizi paylaşın; size uygun ortaklık modelini birlikte belirleyelim."
        whatsappMessage={PARTNER_MSG}
      />
    </>
  );
}
