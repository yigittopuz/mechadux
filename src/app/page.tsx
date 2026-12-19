import { ArrowRight, Check, CircleCheck, HardDriveDownload, ServerCog, UserCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Simulator } from "@/components/hero/simulator/simulator";
import { HeroReveal } from "@/components/hero/hero-reveal";
import { Container } from "@/components/layout/container";
import { CtaBand } from "@/components/layout/cta-band";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { REQUIREMENTS } from "@/content/regulation";
import { SECTORS, sectorHref } from "@/content/sectors";
import { SOLUTIONS, solutionHref } from "@/content/solutions";
import { COMPANY, SITE_URL, isPlaceholder } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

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

const FACTS = [
  { k: "10 yıl", v: "aynı adreste erişim güvencesi" },
  { k: "4+ dil", v: "telefon diline göre otomatik" },
  { k: "AB", v: "veri merkezlerinde barındırma" },
  { k: "Tarayıcıda", v: "uygulama indirmeden açılır" },
] as const;

const PROCESS = [
  { title: "Doküman analizi", text: "Mevcut kılavuz, CAD ve ürün fotoğraflarınızı inceleyip kapsamı ve takvimi birlikte belirleriz." },
  { title: "Kurulum ve çeviri", text: "Kılavuz bölümlendirilir, çevrilir ve kendi alt alan adınızda yapılandırılır." },
  { title: "Onay ve yayın", text: "Teknik sorumlunuz içeriği onaylar; QR etiketleri üretime ve ambalaja eklenir." },
  { title: "Yönetim ve raporlama", text: "Revizyonları panelden yönetir, aylık kullanım ve arıza raporlarını alırsınız." },
] as const;

const PRINCIPLES = [
  {
    Icon: UserCheck,
    title: "Onayınız olmadan hiçbir şey yayına alınmaz",
    text: "Çeviriler, revizyonlar ve servis asistanının dayandığı içerik teknik sorumlunuzun onayından geçer.",
  },
  {
    Icon: HardDriveDownload,
    title: "Veriniz ve QR kodlarınız sizde kalır",
    text: "Kendi alt alan adınız kullanılır; tüm içerik dilediğiniz an statik HTML ve PDF olarak dışa aktarılabilir.",
  },
  {
    Icon: ServerCog,
    title: "AB'de barındırma, anonim kullanım",
    text: "Son kullanıcıdan kişisel veri istenmez. KVKK ve GDPR'a uygun Avrupa sunucularında barındırılır.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }} />
      {/* Giriş */}
      <section className="bg-canvas">
        <Container className="grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:items-center lg:gap-16 lg:py-20">
          <HeroReveal className="min-w-0">
            <p className="eyebrow">2023/1230/AB Makine Yönetmeliği&apos;ne hazır</p>
            <h1 className="mt-4 text-[34px] sm:text-[42px] xl:text-[46px]">
              Kullanım kılavuzu, teknik servis ve 3D ürün sunumu tek bir kalıcı QR kodda.
            </h1>
            <p className="mt-6 max-w-[36rem] text-[17px] leading-relaxed text-fg-muted md:text-[18px]">
              Mechadux, makine ve ekipman üreticilerinin kılavuzlarını 10 yıl erişilebilir, çok dilli ve kaynaklı servis
              desteğiyle sahaya taşır. Son kullanıcı uygulama indirmez; kurulumu ekibimiz yapar.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/iletisim" size="lg">
                Demo Talep Edin
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </ButtonLink>
              <ButtonLink href="/cozumler" variant="secondary" size="lg">
                Çözümleri İnceleyin
              </ButtonLink>
            </div>
            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
              {FACTS.map((f) => (
                <div key={f.k}>
                  <dt className="text-[20px] font-semibold text-fg">{f.k}</dt>
                  <dd className="mt-1 text-[14px] leading-snug text-fg-muted">{f.v}</dd>
                </div>
              ))}
            </dl>
          </HeroReveal>
          <div className="min-w-0 rounded-lg border border-line bg-surface">
            <Simulator />
          </div>
        </Container>
      </section>

      {/* Mevzuat */}
      <section className="bg-ink text-white" aria-labelledby="mevzuat-baslik">
        <Container className="grid gap-12 py-16 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-accent-bright">20 Ocak 2027</p>
            <h2 id="mevzuat-baslik" className="mt-3 text-[28px] sm:text-[34px]">
              Yeni Makine Yönetmeliği dijital kılavuzu kabul ediyor, ancak şartlarıyla.
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-white/70">
              2023/1230/AB, 2006/42/AT Makine Direktifi&apos;nin yerini alıyor. AB pazarına makine sunan her üretici,
              kullanım talimatını yeni erişim ve süre şartlarına göre sağlamakla yükümlü.
            </p>
            <Link
              href="/mevzuat-2027"
              className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-white hover:text-accent-bright"
            >
              Mevzuat rehberini okuyun
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
          <ul className="divide-y divide-ink-line border-y border-ink-line lg:col-span-7">
            {REQUIREMENTS.slice(0, 4).map((r) => (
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
      <Section aria-labelledby="cozumler-baslik">
        <SectionHeader
          id="cozumler-baslik"
          eyebrow="Çözümler"
          title="Ürün yaşam döngüsü boyunca tek bir dijital ürün sayfası"
          lead="Dört modül, aynı QR kod ve aynı adres üzerinde çalışır. İhtiyacınız olan modüllerle başlar, zamanla genişletirsiniz."
          action={
            <ButtonLink href="/cozumler" variant="secondary">
              Tüm çözümler
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
          {SOLUTIONS.map((s) => (
            <li key={s.id} className="bg-surface">
              <Link href={solutionHref(s.id)} className="group flex h-full flex-col p-7 transition-colors duration-200 hover:bg-canvas md:p-8">
                <s.Icon className="size-6 text-accent" strokeWidth={1.5} />
                <h3 className="mt-5 text-[21px]">{s.name}</h3>
                <p className="mt-2 flex-1 text-[15.5px] leading-relaxed text-fg-muted">{s.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[14.5px] font-semibold text-accent">
                  Ayrıntılar
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Sektörler */}
      <Section tone="muted" aria-labelledby="sektorler-baslik">
        <SectionHeader
          id="sektorler-baslik"
          eyebrow="Sektörler"
          title="Sektörünüzün ihtiyacına göre yapılandırılır"
          action={
            <ButtonLink href="/sektorler" variant="secondary">
              Tüm sektörler
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SECTORS.map((s) => (
            <li key={s.slug}>
              <Link
                href={sectorHref(s.slug)}
                className="group flex h-full flex-col rounded-lg border border-line bg-surface p-6 transition-colors duration-200 hover:border-fg/30"
              >
                <s.Icon className="size-6 text-fg" strokeWidth={1.5} />
                <h3 className="mt-5 text-[18px]">{s.name}</h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-fg-muted">{s.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-accent">
                  Sektör sayfası
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Süreç */}
      <Section aria-labelledby="surec-baslik">
        <SectionHeader
          id="surec-baslik"
          eyebrow="Çalışma süreci"
          title="Kurulumu biz yaparız, kontrol sizde kalır"
          lead="Ekibinizden beklenen; mevcut dokümanları paylaşmak ve içeriği onaylamaktır."
        />
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PROCESS.map((p, i) => (
            <li key={p.title} className="border-t-2 border-fg pt-5">
              <p className="text-[14px] font-semibold text-fg-muted">Adım {i + 1}</p>
              <h3 className="mt-2 text-[19px]">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* İlkeler */}
      <Section tone="muted" aria-labelledby="ilkeler-baslik">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Güvence</p>
            <h2 id="ilkeler-baslik" className="mt-3 text-[28px] sm:text-[34px]">
              Kurumsal süreçlerinize uygun çalışma ilkeleri
            </h2>
            <Link
              href="/kurumsal#veri-guvenligi"
              className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-accent hover:text-accent-hover"
            >
              Veri güvenliği
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
          <ul className="divide-y divide-line border-y border-line lg:col-span-8">
            {PRINCIPLES.map((p) => (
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
              <strong className="font-semibold">Kurucu pilot programı:</strong>{" "}
              <span className="text-fg-muted">İlk 5 firma için kurulum ve abonelikte pilot koşulları uygulanır.</span>
            </span>
          </p>
          <Link href="/paketler" className="inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-accent hover:text-accent-hover">
            Paketleri inceleyin
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </Link>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
