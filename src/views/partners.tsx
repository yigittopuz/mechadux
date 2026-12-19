import { Check } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/cta-band";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { ButtonLink } from "@/components/ui/button";
import { path, type Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";
import { whatsappLink } from "@/lib/site";

const TR = {
  title: "Çözüm Ortaklığı Programı",
  description:
    "CE belgelendirme ve makine emniyeti danışmanları için Mechadux Çözüm Ortaklığı Programı: müşterilerinize 2023/1230/AB uyumlu dijital kılavuz sunun.",
  crumb: "Çözüm Ortaklığı",
  h1: "CE danışmanları ve makine emniyeti uzmanları için iş ortaklığı",
  lead: "Müşterileriniz 2023/1230/AB'ye geçişte dijital talimat şartlarını karşılamak zorunda. Uyum sürecini siz yönetin, dijital kılavuz altyapısını biz kuralım.",
  msg: "Merhaba, CE / makine emniyeti danışmanıyım. Mechadux Çözüm Ortaklığı Programı hakkında bilgi almak istiyorum.",
  talk: "Programı görüşelim",
  whoEyebrow: "Kimler için",
  whoTitle: "Program kimlere yönelik",
  who: [
    "CE belgelendirme danışmanları",
    "Makine emniyeti ve risk değerlendirme uzmanları",
    "Teknik dokümantasyon ve çeviri firmaları",
    "Sanayi odaklı yazılım ve otomasyon entegratörleri",
  ],
  benEyebrow: "Kazanımlar",
  benTitle: "Ortaklarımıza sunduklarımız",
  benefits: [
    "Müşterilerinize 2027 öncesi somut bir dijital talimat çözümü",
    "Kurulum ve teknik destek Mechadux ekibinde",
    "Ortak müşteri projeleri için öncelikli takvim",
    "Teknik dosyaya eklenebilir revizyon ve dil kayıtları",
  ],
  procEyebrow: "Süreç",
  procTitle: "Nasıl başlıyoruz",
  step: "Adım",
  steps: [
    { title: "Tanışma görüşmesi", text: "Müşteri profilinizi ve çalışma modelinizi konuşuruz." },
    { title: "Ortaklık anlaşması", text: "Yönlendirme veya birlikte satış modelinde anlaşırız; koşullar yazılı olarak belirlenir." },
    {
      title: "Ortak müşteri projesi",
      text: "Teknik dosya hazırlığında dijital kılavuz kurulumunu biz üstleniriz; siz uyum sürecine odaklanırsınız.",
    },
  ],
  ctaTitle: "Ortaklık koşullarını konuşalım",
  ctaText: "Müşteri profilinizi ve çalışma şeklinizi paylaşın; size uygun ortaklık modelini birlikte belirleyelim.",
};

const EN: typeof TR = {
  title: "Partner Program",
  description:
    "The Mechadux Partner Program for CE certification and machinery safety consultants: offer your clients digital instructions aligned with 2023/1230/EU.",
  crumb: "Partner Program",
  h1: "A partnership for CE consultants and machinery safety experts",
  lead: "Your clients must meet the digital instruction requirements when moving to 2023/1230/EU. You manage the compliance process; we build the digital instructions infrastructure.",
  msg: "Hello, I am a CE / machinery safety consultant. I would like information about the Mechadux Partner Program.",
  talk: "Let's discuss the program",
  whoEyebrow: "Who it is for",
  whoTitle: "Who the program is for",
  who: [
    "CE certification consultants",
    "Machinery safety and risk assessment specialists",
    "Technical documentation and translation companies",
    "Industrial software and automation integrators",
  ],
  benEyebrow: "Benefits",
  benTitle: "What we offer our partners",
  benefits: [
    "A concrete digital instructions solution for your clients before 2027",
    "Set-up and technical support handled by the Mechadux team",
    "Priority scheduling for joint client projects",
    "Revision and language records ready to add to the technical file",
  ],
  procEyebrow: "Process",
  procTitle: "How we get started",
  step: "Step",
  steps: [
    { title: "Introductory call", text: "We discuss your client profile and the way you work." },
    { title: "Partnership agreement", text: "We agree on a referral or joint-sales model; terms are set out in writing." },
    {
      title: "Joint client project",
      text: "While the technical file is prepared, we handle the digital instructions set-up so you can focus on compliance.",
    },
  ],
  ctaTitle: "Let's talk about partnership terms",
  ctaText: "Share your client profile and how you work; we will agree on the right partnership model together.",
};

const T = { tr: TR, en: EN };

export const partnersMetadata = (l: Locale): Metadata =>
  pageMetadata(l, "partners", { title: T[l].title, description: T[l].description });

export function PartnersView({ locale: l }: { locale: Locale }) {
  const t = T[l];
  return (
    <>
      <PageHeader
        locale={l}
        crumbs={[{ label: UI[l].colCompany, href: path("company", l) }, { label: t.crumb }]}
        eyebrow={t.title}
        title={t.h1}
        lead={t.lead}
        actions={
          <ButtonLink href={whatsappLink(t.msg)} target="_blank" rel="noopener noreferrer" size="lg">
            <WhatsAppIcon />
            {t.talk}
          </ButtonLink>
        }
      />

      <Section aria-labelledby="who">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader id="who" eyebrow={t.whoEyebrow} title={t.whoTitle} />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {t.who.map((w) => (
                <li key={w} className="py-4 text-[16.5px] text-fg">
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader eyebrow={t.benEyebrow} title={t.benTitle} />
            <ul className="mt-8 space-y-3">
              {t.benefits.map((b) => (
                <li key={b} className="flex gap-3 text-[16px] leading-relaxed text-fg">
                  <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={1.5} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="process">
        <SectionHeader id="process" eyebrow={t.procEyebrow} title={t.procTitle} />
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {t.steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-fg pt-5">
              <p className="text-[14px] font-semibold text-fg-muted">{t.step} {i + 1}</p>
              <h3 className="mt-2 text-[19px]">{s.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-fg-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand locale={l} title={t.ctaTitle} text={t.ctaText} whatsappMessage={t.msg} />
    </>
  );
}
