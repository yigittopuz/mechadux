import { ArrowRight, Check, CircleCheck, HardDriveDownload, ServerCog, UserCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Simulator } from "@/components/hero/simulator/simulator";
import { HeroReveal } from "@/components/hero/hero-reveal";
import { Container } from "@/components/layout/container";
import { CtaBand } from "@/components/layout/cta-band";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { getRegulation } from "@/content/regulation";
import { getSectors, sectorHref } from "@/content/sectors";
import { getSolutions, solutionHref } from "@/content/solutions";
import { path, type Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";
import { COMPANY, REGULATION, SITE_URL, isPlaceholder } from "@/lib/site";

export const homeMetadata = (l: Locale): Metadata => pageMetadata(l, "home");

/** Arama motorları için kuruluş bilgisi; yer tutucu alanlar dahil edilmez. */
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.brand,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/icon-512.png`,
  ...(isPlaceholder(COMPANY.legalName) ? {} : { legalName: COMPANY.legalName }),
  ...(isPlaceholder(COMPANY.email) ? {} : { email: COMPANY.email }),
  ...(isPlaceholder(COMPANY.phone) ? {} : { telephone: COMPANY.phone }),
};

const PRINCIPLE_ICONS = [UserCheck, HardDriveDownload, ServerCog];

const TR = {
  heroEyebrow: "2023/1230/AB Makine Yönetmeliği'ne hazır",
  heroTitle: "Kullanım kılavuzu, teknik servis ve 3D ürün sunumu tek bir kalıcı QR kodda.",
  heroLead:
    "Mechadux, makine ve ekipman üreticilerinin kılavuzlarını 10 yıl erişilebilir, çok dilli ve kaynaklı servis desteğiyle sahaya taşır. Son kullanıcı uygulama indirmez; kurulumu ekibimiz yapar.",
  heroSecondary: "Çözümleri İnceleyin",
  facts: [
    { k: "10 yıl", v: "aynı adreste erişim güvencesi" },
    { k: "5+ dil", v: "telefon diline göre otomatik" },
    { k: "AB", v: "veri merkezlerinde barındırma" },
    { k: "Tarayıcıda", v: "uygulama indirmeden açılır" },
  ],
  regTitle: "Yeni Makine Yönetmeliği dijital kılavuzu kabul ediyor, ancak şartlarıyla.",
  regText:
    "2023/1230/AB, 2006/42/AT Makine Direktifi'nin yerini alıyor. AB pazarına makine sunan her üretici, kullanım talimatını yeni erişim ve süre şartlarına göre sağlamakla yükümlü.",
  regLink: "Mevzuat rehberini okuyun",
  solTitle: "Ürün yaşam döngüsü boyunca tek bir dijital ürün sayfası",
  solLead:
    "Dört modül, aynı QR kod ve aynı adres üzerinde çalışır. İhtiyacınız olan modüllerle başlar, zamanla genişletirsiniz.",
  solAll: "Tüm çözümler",
  details: "Ayrıntılar",
  secTitle: "Sektörünüzün ihtiyacına göre yapılandırılır",
  secAll: "Tüm sektörler",
  secPage: "Sektör sayfası",
  procEyebrow: "Çalışma süreci",
  procTitle: "Kurulumu biz yaparız, kontrol sizde kalır",
  procLead: "Ekibinizden beklenen; mevcut dokümanları paylaşmak ve içeriği onaylamaktır.",
  step: "Adım",
  process: [
    { title: "Doküman analizi", text: "Mevcut kılavuz, CAD ve ürün fotoğraflarınızı inceleyip kapsamı ve takvimi birlikte belirleriz." },
    { title: "Kurulum ve çeviri", text: "Kılavuz bölümlendirilir, çevrilir ve kendi alt alan adınızda yapılandırılır." },
    { title: "Onay ve yayın", text: "Teknik sorumlunuz içeriği onaylar; QR etiketleri üretime ve ambalaja eklenir." },
    { title: "Yönetim ve raporlama", text: "Revizyonları panelden yönetir, aylık kullanım ve arıza raporlarını alırsınız." },
  ],
  prEyebrow: "Güvence",
  prTitle: "Kurumsal süreçlerinize uygun çalışma ilkeleri",
  prLink: "Veri güvenliği",
  principles: [
    {
      title: "Onayınız olmadan hiçbir şey yayına alınmaz",
      text: "Çeviriler, revizyonlar ve servis asistanının dayandığı içerik teknik sorumlunuzun onayından geçer.",
    },
    {
      title: "Veriniz ve QR kodlarınız sizde kalır",
      text: "Kendi alt alan adınız kullanılır; tüm içerik dilediğiniz an statik HTML ve PDF olarak dışa aktarılabilir.",
    },
    {
      title: "AB'de barındırma, anonim kullanım",
      text: "Son kullanıcıdan kişisel veri istenmez. KVKK ve GDPR'a uygun Avrupa sunucularında barındırılır.",
    },
  ],
  pilotTitle: "Kurucu pilot programı:",
  pilotText: "İlk 5 firma için kurulum ve abonelikte pilot koşulları uygulanır.",
  pilotLink: "Paketleri inceleyin",
};

const EN: typeof TR = {
  heroEyebrow: "Ready for the EU Machinery Regulation 2023/1230",
  heroTitle: "Instructions for use, technical service and 3D product presentation in one permanent QR code.",
  heroLead:
    "Mechadux takes machinery and equipment manufacturers' manuals to the field: accessible for 10 years, multilingual and backed by source-cited service support. End users install nothing; our team handles the set-up.",
  heroSecondary: "Explore Solutions",
  facts: [
    { k: "10 years", v: "of access at the same address" },
    { k: "5+ languages", v: "matched to the phone's language" },
    { k: "EU", v: "hosting in EU data centres" },
    { k: "In-browser", v: "opens with no app to install" },
  ],
  regTitle: "The new Machinery Regulation accepts digital instructions, with conditions.",
  regText:
    "Regulation 2023/1230/EU replaces Machinery Directive 2006/42/EC. Every manufacturer placing machinery on the EU market must provide instructions for use in line with the new access and retention requirements.",
  regLink: "Read the regulation guide",
  solTitle: "One digital product page across the product lifecycle",
  solLead: "Four modules run on the same QR code and the same address. Start with the modules you need and expand over time.",
  solAll: "All solutions",
  details: "Details",
  secTitle: "Configured for the needs of your industry",
  secAll: "All industries",
  secPage: "Industry page",
  procEyebrow: "How we work",
  procTitle: "We handle the set-up; you stay in control",
  procLead: "All we need from your team is to share existing documents and approve the content.",
  step: "Step",
  process: [
    { title: "Document review", text: "We review your existing manuals, CAD files and product photos and agree the scope and schedule together." },
    { title: "Set-up and translation", text: "The manual is structured, translated and configured on your own subdomain." },
    { title: "Approval and launch", text: "Your responsible engineer approves the content; QR labels are added to production and packaging." },
    { title: "Management and reporting", text: "You manage revisions from the panel and receive monthly usage and fault reports." },
  ],
  prEyebrow: "Assurance",
  prTitle: "Working principles that fit your corporate processes",
  prLink: "Data security",
  principles: [
    {
      title: "Nothing is published without your approval",
      text: "Translations, revisions and the content the service assistant relies on are all approved by your responsible engineer.",
    },
    {
      title: "Your data and QR codes stay yours",
      text: "Your own subdomain is used; all content can be exported as static HTML and PDF at any time.",
    },
    {
      title: "EU hosting, anonymous usage",
      text: "No personal data is requested from end users. Content is hosted on European servers in line with GDPR and KVKK.",
    },
  ],
  pilotTitle: "Founding pilot program:",
  pilotText: "Pilot terms apply to set-up and subscription for the first 5 companies.",
  pilotLink: "View packages",
};

const T = { tr: TR, en: EN };

export function HomeView({ locale: l }: { locale: Locale }) {
  const t = T[l];
  const reg = getRegulation(l);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }} />
      {/* Giriş */}
      <section className="bg-canvas">
        <Container className="grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:items-center lg:gap-16 lg:py-20">
          <HeroReveal className="min-w-0">
            <p className="eyebrow">{t.heroEyebrow}</p>
            <h1 className="mt-4 text-[34px] sm:text-[42px] xl:text-[46px]">
              {t.heroTitle}
            </h1>
            <p className="mt-6 max-w-[36rem] text-[17px] leading-relaxed text-fg-muted md:text-[18px]">
              {t.heroLead}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={path("contact", l)} size="lg">
                {UI[l].demo}
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </ButtonLink>
              <ButtonLink href={path("solutions", l)} variant="secondary" size="lg">
                {t.heroSecondary}
              </ButtonLink>
            </div>
            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
              {t.facts.map((f) => (
                <div key={f.k}>
                  <dt className="text-[20px] font-semibold text-fg">{f.k}</dt>
                  <dd className="mt-1 text-[14px] leading-snug text-fg-muted">{f.v}</dd>
                </div>
              ))}
            </dl>
          </HeroReveal>
          <div className="min-w-0 rounded-lg border border-line bg-surface">
            <Simulator locale={l} />
          </div>
        </Container>
      </section>

      {/* Mevzuat */}
      <section className="bg-ink text-white" aria-labelledby="regulation-heading">
        <Container className="grid gap-12 py-16 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-accent-bright">{REGULATION.effectiveLabel[l]}</p>
            <h2 id="regulation-heading" className="mt-3 text-[28px] sm:text-[34px]">
              {t.regTitle}
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-white/70">
              {t.regText}
            </p>
            <Link
              href={path("regulation", l)}
              className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-white hover:text-accent-bright"
            >
              {t.regLink}
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
          <ul className="divide-y divide-ink-line border-y border-ink-line lg:col-span-7">
            {reg.REQUIREMENTS.slice(0, 4).map((r) => (
              <li key={r.title} className="flex gap-4 py-5">
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-accent-bright" strokeWidth={1.5} />
                <div>
                  <p className="text-[16px] font-semibold">{r.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/65">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Çözümler */}
      <Section aria-labelledby="solutions-heading">
        <SectionHeader
          id="solutions-heading"
          eyebrow={UI[l].colSolutions}
          title={t.solTitle}
          lead={t.solLead}
          action={
            <ButtonLink href={path("solutions", l)} variant="secondary">
              {t.solAll}
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
          {getSolutions(l).map((s) => (
            <li key={s.id} className="bg-surface">
              <Link href={solutionHref(l, s)} className="group flex h-full flex-col p-7 transition-colors duration-200 hover:bg-canvas md:p-8">
                <s.Icon className="size-6 text-accent" strokeWidth={1.5} />
                <h3 className="mt-5 text-[21px]">{s.name}</h3>
                <p className="mt-2 flex-1 text-[15.5px] leading-relaxed text-fg-muted">{s.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[14.5px] font-semibold text-accent">
                  {t.details}
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Sektörler */}
      <Section tone="muted" aria-labelledby="industries-heading">
        <SectionHeader
          id="industries-heading"
          eyebrow={UI[l].colIndustries}
          title={t.secTitle}
          action={
            <ButtonLink href={path("industries", l)} variant="secondary">
              {t.secAll}
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {getSectors(l).map((s) => (
            <li key={s.slug}>
              <Link
                href={sectorHref(l, s)}
                className="group flex h-full flex-col rounded-lg border border-line bg-surface p-6 transition-colors duration-200 hover:border-fg/30"
              >
                <s.Icon className="size-6 text-fg" strokeWidth={1.5} />
                <h3 className="mt-5 text-[18px]">{s.name}</h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-fg-muted">{s.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-accent">
                  {t.secPage}
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Süreç */}
      <Section aria-labelledby="process-heading">
        <SectionHeader
          id="process-heading"
          eyebrow={t.procEyebrow}
          title={t.procTitle}
          lead={t.procLead}
        />
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {t.process.map((p, i) => (
            <li key={p.title} className="border-t-2 border-fg pt-5">
              <p className="text-[14px] font-semibold text-fg-muted">{t.step} {i + 1}</p>
              <h3 className="mt-2 text-[19px]">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* İlkeler */}
      <Section tone="muted" aria-labelledby="principles-heading">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">{t.prEyebrow}</p>
            <h2 id="principles-heading" className="mt-3 text-[28px] sm:text-[34px]">
              {t.prTitle}
            </h2>
            <Link
              href={path("company", l, undefined, l === "en" ? "data-security" : "veri-guvenligi")}
              className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-accent hover:text-accent-hover"
            >
              {t.prLink}
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
          <ul className="divide-y divide-line border-y border-line lg:col-span-8">
            {t.principles.map((p, i) => ({ ...p, Icon: PRINCIPLE_ICONS[i] })).map((p) => (
              <li key={p.title} className="flex gap-5 py-7">
                <span className="grid size-11 shrink-0 place-items-center rounded-md border border-line bg-surface text-fg">
                  <p.Icon className="size-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="text-[19px]">{p.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-fg-muted">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Kurucu pilot notu */}
      <section className="border-t border-line bg-surface">
        <Container className="flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
          <p className="flex items-start gap-3 text-[15.5px] text-fg">
            <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={1.5} />
            <span>
              <strong className="font-semibold">{t.pilotTitle}</strong>{" "}
              <span className="text-fg-muted">{t.pilotText}</span>
            </span>
          </p>
          <Link href={path("packages", l)} className="inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-accent hover:text-accent-hover">
            {t.pilotLink}
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </Link>
        </Container>
      </section>

      <CtaBand locale={l} />
    </>
  );
}
