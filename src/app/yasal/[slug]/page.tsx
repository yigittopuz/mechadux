import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { COMPANY } from "@/lib/site";

/*
 * Yasal metinler.
 * TODO: Metinler hukuk danışmanınız tarafından hazırlanıp buraya eklenecek. Aşağıdakiler başlık iskeletidir.
 */
const DOCS = {
  kvkk: {
    title: "KVKK Aydınlatma Metni",
    sections: [
      "Veri sorumlusu",
      "İşlenen kişisel veriler",
      "İşleme amaçları",
      "Hukuki sebepler",
      "Aktarım",
      "Saklama süresi",
      "İlgili kişinin hakları (KVKK m.11)",
      "Başvuru yolu",
    ],
  },
  gizlilik: {
    title: "Gizlilik Politikası",
    sections: ["Kapsam", "Toplanan bilgiler", "Kullanım amaçları", "Barındırma ve güvenlik", "Üçüncü taraf hizmetler", "İletişim"],
  },
  cerez: {
    title: "Çerez Politikası",
    sections: ["Çerez nedir", "Kullanılan çerez türleri", "Çerez tercihlerinin yönetimi", "İletişim"],
  },
} as const;

type Slug = keyof typeof DOCS;

// Tüm sayfalar generateStaticParams ile önceden üretilir; ortak kabuk yerine sayfa bazlı statik HTML yeterli.
export const instant = false;

export function generateStaticParams() {
  return (Object.keys(DOCS) as Slug[]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/yasal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const doc = DOCS[slug as Slug];
  return doc ? { title: doc.title, robots: { index: false } } : {};
}

export default async function LegalPage({ params }: PageProps<"/yasal/[slug]">) {
  const { slug } = await params;
  const doc = DOCS[slug as Slug];
  if (!doc) notFound();

  return (
    <>
      <PageHeader crumbs={[{ label: doc.title }]} title={doc.title} lead={`Veri sorumlusu: ${COMPANY.legalName}`} />
      <Container className="py-14 md:py-20">
        <div className="prose-corp max-w-[46rem]">
          <p className="rounded-md border border-dashed border-line bg-canvas p-5 text-[15px]">
            [Bu metin hukuk danışmanınız tarafından hazırlanacaktır. Aşağıdaki başlıklar içerik iskeletidir.]
          </p>
          {doc.sections.map((s) => (
            <section key={s}>
              <h2>{s}</h2>
              <p>[İçerik eklenecek]</p>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
