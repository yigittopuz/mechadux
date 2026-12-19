import { HardDriveDownload, ServerCog, UserCheck } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/cta-band";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";
import { COMPANY } from "@/lib/site";

const SECURITY_ICONS = [UserCheck, HardDriveDownload, ServerCog];

const TR = {
  title: "Kurumsal",
  description: "Mechadux hakkında: çalışma ilkelerimiz, veri güvenliği yaklaşımımız ve şirket bilgilerimiz.",
  h1: "Sanayi üreticileri için dijital ürün dokümantasyonu",
  lead: "Mechadux; makine, ekipman ve dayanıklı tüketim ürünü üreten firmaların kullanım kılavuzlarını mevzuata uygun, çok dilli ve uzun ömürlü bir dijital yapıya taşır.",
  aboutEyebrow: "Hakkımızda",
  aboutTitle: "Neden Mechadux",
  // TODO: Kuruluş hikâyesi, ekip ve referanslar firma tarafından sağlanacak.
  storyPlaceholder:
    "[Kuruluş hikâyesi: şirketin kuruluş yılı, kurucuların sanayi ve yazılım deneyimi, Mechadux'un hangi ihtiyaçtan doğduğu. Bu alan firma tarafından doldurulacaktır.]",
  why: "2023/1230/AB Makine Yönetmeliği, kullanım talimatlarının dijital olarak sağlanmasına izin verirken bu talimatların en az 10 yıl erişilebilir kalmasını şart koşuyor. Mechadux, üreticilerin bu yükümlülüğü kendi kontrollerinden çıkmadan karşılaması için geliştirildi.",
  prEyebrow: "Çalışma ilkeleri",
  prTitle: "Nasıl çalışıyoruz",
  principles: [
    {
      title: "Somut sonuç",
      text: "Her kurulumu ölçülebilir bir hedefe bağlarız: mevzuat şartının karşılanması, servis çağrısı sayısı, satış süresi.",
    },
    {
      title: "Mühendislik dokümanına saygı",
      text: "Kılavuzunuz teknik bir belgedir. İçeriği yorumlamayız; yapılandırır, çevirir ve onayınızla yayınlarız.",
    },
    {
      title: "Uzun vadeli erişim",
      text: "Yönetmelik en az 10 yıllık erişim istiyor. Altyapımızı ve sözleşmelerimizi bu süreye göre kurgularız.",
    },
  ],
  securityAnchor: "veri-guvenligi",
  secEyebrow: "Veri güvenliği",
  secTitle: "Kontrol sizde kalır: içerik, veri ve alan adı",
  secLead: "Kurumsal bilgi güvenliği ve satın alma süreçlerinde en sık sorulan üç konu.",
  security: [
    {
      title: "Müşteri onay kilidi",
      text: "Teknik sorumlunuz onaylamadan hiçbir çeviri, revizyon veya servis asistanı içeriği yayına alınmaz. Her değişiklik, onaylayan kişi ve tarihle kayıt altında tutulur.",
      spec: [
        ["Çeviriler", "Onaylı sürüm yayında"],
        ["Servis asistanı", "Yalnızca onaylı kılavuzdan"],
        ["Değişiklikler", "Revizyon kaydı ve onaylayan"],
      ],
    },
    {
      title: "Veri taşınabilirliği",
      text: "Kılavuzlar kendi alt alan adınızda (qr.firmaniz.com) yayınlanır. Dilediğiniz an tüm çok dilli içeriği statik HTML ve PDF paketi olarak kendi sunucunuza alabilirsiniz.",
      spec: [
        ["Alan adı", "qr.firmaniz.com"],
        ["Dışa aktarım", "Statik HTML ve PDF"],
        ["Bağımlılık", "Yok; QR kodlar sizde kalır"],
      ],
    },
    {
      title: "AB'de barındırma ve anonim kullanım",
      text: "Son kullanıcıdan ad, telefon veya kayıt istenmez. Platform, KVKK ve GDPR'a uygun Avrupa Birliği veri merkezlerinde barındırılır.",
      spec: [
        ["Barındırma", "AB veri merkezi"],
        ["Son kullanıcı", "Kayıt veya form yok"],
        ["Mevzuat", "KVKK ve GDPR"],
      ],
    },
  ],
  infoEyebrow: "Şirket bilgileri",
  infoTitle: "Resmî bilgiler",
  legalName: "Ticari ünvan",
  tax: "Vergi dairesi / no",
};

const EN: typeof TR = {
  title: "Company",
  description: "About Mechadux: our working principles, our approach to data security and our company details.",
  h1: "Digital product documentation for industrial manufacturers",
  lead: "Mechadux moves the instructions for use of machinery, equipment and durable goods manufacturers into a compliant, multilingual and long-lived digital structure.",
  aboutEyebrow: "About us",
  aboutTitle: "Why Mechadux",
  storyPlaceholder:
    "[Company story: year founded, the founders' industrial and software experience, and the need Mechadux grew out of. To be completed by the company.]",
  why: "The EU Machinery Regulation 2023/1230 allows instructions for use to be provided digitally, but requires them to remain accessible for at least 10 years. Mechadux was built so that manufacturers can meet this obligation without giving up control.",
  prEyebrow: "Working principles",
  prTitle: "How we work",
  principles: [
    {
      title: "Concrete results",
      text: "We tie every set-up to a measurable goal: meeting a regulatory requirement, the number of service calls, the length of the sales cycle.",
    },
    {
      title: "Respect for engineering documents",
      text: "Your manual is a technical document. We do not reinterpret its content; we structure it, translate it and publish it with your approval.",
    },
    {
      title: "Long-term access",
      text: "The Regulation requires at least 10 years of access. We design our infrastructure and contracts around that period.",
    },
  ],
  securityAnchor: "data-security",
  secEyebrow: "Data security",
  secTitle: "You stay in control: content, data and domain",
  secLead: "The three topics raised most often in corporate information security and procurement reviews.",
  security: [
    {
      title: "Customer approval lock",
      text: "No translation, revision or service assistant content is published until your responsible engineer approves it. Every change is recorded with the approver's name and date.",
      spec: [
        ["Translations", "Approved version live"],
        ["Service assistant", "Approved manual only"],
        ["Changes", "Revision log and approver"],
      ],
    },
    {
      title: "Data portability",
      text: "Manuals are published on your own subdomain (qr.yourcompany.com). You can take all multilingual content to your own server as a static HTML and PDF package at any time.",
      spec: [
        ["Domain", "qr.yourcompany.com"],
        ["Export", "Static HTML and PDF"],
        ["Lock-in", "None; QR codes stay yours"],
      ],
    },
    {
      title: "EU hosting and anonymous usage",
      text: "End users are never asked for a name, phone number or registration. The platform is hosted in European Union data centres in line with GDPR and KVKK.",
      spec: [
        ["Hosting", "EU data centre"],
        ["End users", "No registration or forms"],
        ["Regulations", "GDPR and KVKK"],
      ],
    },
  ],
  infoEyebrow: "Company details",
  infoTitle: "Official information",
  legalName: "Registered name",
  tax: "Tax office / number",
};

const T = { tr: TR, en: EN };

export const companyMetadata = (l: Locale): Metadata =>
  pageMetadata(l, "company", { title: T[l].title, description: T[l].description });

export function CompanyView({ locale: l }: { locale: Locale }) {
  const t = T[l];
  return (
    <>
      <PageHeader
        locale={l}
        crumbs={[{ label: t.title }]}
        eyebrow={t.title}
        title={t.h1}
        lead={t.lead}
      />

      <Section aria-labelledby="about">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="about" eyebrow={t.aboutEyebrow} title={t.aboutTitle} />
          </div>
          <div className="space-y-5 text-[17px] leading-relaxed text-fg-muted lg:col-span-8">
            <p className="rounded-md border border-dashed border-line bg-canvas p-5 text-[15px]">
              {t.storyPlaceholder}
            </p>
            <p>
              {t.why}
            </p>
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="principles">
        <SectionHeader id="principles" eyebrow={t.prEyebrow} title={t.prTitle} />
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {t.principles.map((p) => (
            <li key={p.title} className="border-t-2 border-fg pt-5">
              <h3 className="text-[20px]">{p.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-fg-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id={t.securityAnchor} aria-labelledby="security">
        <SectionHeader
          id="security"
          eyebrow={t.secEyebrow}
          title={t.secTitle}
          lead={t.secLead}
        />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {t.security.map((s, i) => ({ ...s, Icon: SECURITY_ICONS[i] })).map((s) => (
            <li key={s.title} className="flex flex-col rounded-lg border border-line bg-surface">
              <div className="flex-1 p-7">
                <s.Icon className="size-6 text-accent" strokeWidth={1.5} />
                <h3 className="mt-5 text-[20px]">{s.title}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-fg-muted">{s.text}</p>
              </div>
              <dl className="border-t border-line">
                {s.spec.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-line px-7 py-3 text-[14px] last:border-b-0">
                    <dt className="text-fg-muted">{k}</dt>
                    <dd className="text-right font-medium text-fg">{v}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted" aria-labelledby="company-info">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="company-info" eyebrow={t.infoEyebrow} title={t.infoTitle} />
          </div>
          <dl className="divide-y divide-line rounded-lg border border-line bg-surface lg:col-span-8">
            {[
              [t.legalName, COMPANY.legalName],
              [UI[l].address, COMPANY.address],
              ["MERSİS", COMPANY.mersis],
              [t.tax, COMPANY.taxOffice],
              [UI[l].phone, COMPANY.phone],
              [UI[l].email, COMPANY.email],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-1 px-6 py-4 sm:grid-cols-3">
                <dt className="text-[14.5px] text-fg-muted">{k}</dt>
                <dd className="text-[15.5px] text-fg sm:col-span-2">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <CtaBand locale={l} />
    </>
  );
}
