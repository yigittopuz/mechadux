import { HardDriveDownload, ServerCog, UserCheck } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/cta-band";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import { COMPANY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kurumsal",
  description: "Mechadux hakkında: çalışma ilkelerimiz, veri güvenliği yaklaşımımız ve şirket bilgilerimiz.",
  alternates: { canonical: "/kurumsal" },
};

const PRINCIPLES = [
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
] as const;

const SECURITY = [
  {
    Icon: UserCheck,
    title: "Müşteri onay kilidi",
    text: "Teknik sorumlunuz onaylamadan hiçbir çeviri, revizyon veya servis asistanı içeriği yayına alınmaz. Her değişiklik, onaylayan kişi ve tarihle kayıt altında tutulur.",
    spec: [
      ["Çeviriler", "Onaylı sürüm yayında"],
      ["Servis asistanı", "Yalnızca onaylı kılavuzdan"],
      ["Değişiklikler", "Revizyon kaydı ve onaylayan"],
    ],
  },
  {
    Icon: HardDriveDownload,
    title: "Veri taşınabilirliği",
    text: "Kılavuzlar kendi alt alan adınızda (qr.firmaniz.com) yayınlanır. Dilediğiniz an tüm çok dilli içeriği statik HTML ve PDF paketi olarak kendi sunucunuza alabilirsiniz.",
    spec: [
      ["Alan adı", "qr.firmaniz.com"],
      ["Dışa aktarım", "Statik HTML ve PDF"],
      ["Bağımlılık", "Yok; QR kodlar sizde kalır"],
    ],
  },
  {
    Icon: ServerCog,
    title: "AB'de barındırma ve anonim kullanım",
    text: "Son kullanıcıdan ad, telefon veya kayıt istenmez. Platform, KVKK ve GDPR'a uygun Avrupa Birliği veri merkezlerinde barındırılır.",
    spec: [
      ["Barındırma", "AB veri merkezi"],
      ["Son kullanıcı", "Kayıt veya form yok"],
      ["Mevzuat", "KVKK ve GDPR"],
    ],
  },
] as const;

export default function CorporatePage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Kurumsal" }]}
        eyebrow="Kurumsal"
        title="Sanayi üreticileri için dijital ürün dokümantasyonu"
        lead="Mechadux; makine, ekipman ve dayanıklı tüketim ürünü üreten firmaların kullanım kılavuzlarını mevzuata uygun, çok dilli ve uzun ömürlü bir dijital yapıya taşır."
      />

      <Section aria-labelledby="hakkimizda">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="hakkimizda" eyebrow="Hakkımızda" title="Neden Mechadux" />
          </div>
          <div className="space-y-5 text-[17px] leading-relaxed text-fg-muted lg:col-span-8">
            {/* TODO: Kuruluş hikâyesi, ekip ve referanslar firma tarafından sağlanacak. */}
            <p className="rounded-md border border-dashed border-line bg-canvas p-5 text-[15px]">
              [Kuruluş hikâyesi: şirketin kuruluş yılı, kurucuların sanayi ve yazılım deneyimi, Mechadux&apos;un hangi
              ihtiyaçtan doğduğu. Bu alan firma tarafından doldurulacaktır.]
            </p>
            <p>
              2023/1230/AB Makine Yönetmeliği, kullanım talimatlarının dijital olarak sağlanmasına izin verirken bu
              talimatların en az 10 yıl erişilebilir kalmasını şart koşuyor. Mechadux, üreticilerin bu yükümlülüğü kendi
              kontrollerinden çıkmadan karşılaması için geliştirildi.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="ilkeler">
        <SectionHeader id="ilkeler" eyebrow="Çalışma ilkeleri" title="Nasıl çalışıyoruz" />
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <li key={p.title} className="border-t-2 border-fg pt-5">
              <h3 className="text-[20px]">{p.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-fg-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="veri-guvenligi" aria-labelledby="guvenlik">
        <SectionHeader
          id="guvenlik"
          eyebrow="Veri güvenliği"
          title="Kontrol sizde kalır: içerik, veri ve alan adı"
          lead="Kurumsal bilgi güvenliği ve satın alma süreçlerinde en sık sorulan üç konu."
        />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {SECURITY.map((s) => (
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

      <Section tone="muted" aria-labelledby="sirket-bilgileri">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="sirket-bilgileri" eyebrow="Şirket bilgileri" title="Resmî bilgiler" />
          </div>
          <dl className="divide-y divide-line rounded-lg border border-line bg-surface lg:col-span-8">
            {[
              ["Ticari ünvan", COMPANY.legalName],
              ["Adres", COMPANY.address],
              ["MERSİS", COMPANY.mersis],
              ["Vergi dairesi / no", COMPANY.taxOffice],
              ["Telefon", COMPANY.phone],
              ["E-posta", COMPANY.email],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-1 px-6 py-4 sm:grid-cols-3">
                <dt className="text-[14.5px] text-fg-muted">{k}</dt>
                <dd className="text-[15.5px] text-fg sm:col-span-2">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
