import { Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { LEGAL_DOCS, LEGAL_DRAFT, LEGAL_UPDATED } from "@/content/legal";
import { LEGAL_LINKS } from "@/content/nav";

type Slug = keyof typeof LEGAL_DOCS;

// Tüm sayfalar generateStaticParams ile önceden üretilir; ortak kabuk yerine sayfa bazlı statik HTML yeterli.
export const instant = false;

export function generateStaticParams() {
  return (Object.keys(LEGAL_DOCS) as Slug[]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/yasal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const doc = LEGAL_DOCS[slug as Slug];
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `/yasal/${slug}` },
    // Taslak metinler arama motorlarında listelenmez
    robots: LEGAL_DRAFT ? { index: false } : undefined,
  };
}

export default async function LegalPage({ params }: PageProps<"/yasal/[slug]">) {
  const { slug } = await params;
  const doc = LEGAL_DOCS[slug as Slug];
  if (!doc) notFound();

  return (
    <>
      <PageHeader crumbs={[{ label: doc.title }]} title={doc.title} lead={`Son güncelleme: ${LEGAL_UPDATED}`} />
      <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-12">
        <article className="prose-corp max-w-[46rem] lg:col-span-8">
          {LEGAL_DRAFT && (
            <p className="flex gap-3 rounded-md border border-line bg-canvas p-4 text-[14.5px]">
              <Info className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
              Bu metin taslaktır ve hukuki inceleme sürecindedir.
            </p>
          )}
          {doc.blocks.map((b) => (
            <section key={b.h}>
              <h2>{b.h}</h2>
              {b.p?.map((t) => (
                <p key={t}>{t}</p>
              ))}
              {b.list && (
                <ul>
                  {b.list.map((t) => (
                    <li key={t} className="mt-1.5">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
        <nav aria-label="Yasal metinler" className="lg:col-span-4">
          <p className="text-[14px] font-semibold text-fg">Yasal metinler</p>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={l.href === `/yasal/${slug}` ? "page" : undefined}
                  className="block py-3 text-[15px] text-fg-muted transition-colors duration-200 hover:text-fg aria-[current=page]:font-semibold aria-[current=page]:text-fg"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </>
  );
}
