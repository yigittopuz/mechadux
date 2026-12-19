import { Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { LEGAL_DRAFT, LEGAL_UPDATED, translateLegalSlug, type LegalPage } from "@/content/legal";
import { getLegalLinks } from "@/content/nav";
import { LOCALES, path, type Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";

export function legalMetadata(l: Locale, doc: LegalPage): Metadata {
  const sub = Object.fromEntries(LOCALES.map((x) => [x, translateLegalSlug(doc.slug, l, x)]));
  // Taslak metinler arama motorlarında listelenmez
  return pageMetadata(l, "legal", { title: doc.title, description: doc.description, sub, noindex: LEGAL_DRAFT });
}

export function LegalView({ locale: l, doc }: { locale: Locale; doc: LegalPage }) {
  const t = UI[l];
  const current = path("legal", l, doc.slug);
  return (
    <>
      <PageHeader locale={l} crumbs={[{ label: doc.title }]} title={doc.title} lead={`${t.lastUpdated}: ${LEGAL_UPDATED[l]}`} />
      <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-12">
        <article className="prose-corp max-w-[46rem] lg:col-span-8">
          {LEGAL_DRAFT && (
            <p className="flex gap-3 rounded-md border border-line bg-canvas p-4 text-[14.5px]">
              <Info className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
              {t.legalDraft}
            </p>
          )}
          {doc.blocks.map((b) => (
            <section key={b.h}>
              <h2>{b.h}</h2>
              {b.p?.map((x) => (
                <p key={x}>{x}</p>
              ))}
              {b.list && (
                <ul>
                  {b.list.map((x) => (
                    <li key={x} className="mt-1.5">
                      {x}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
        <nav aria-label={t.legalDocs} className="lg:col-span-4">
          <p className="text-[14px] font-semibold text-fg">{t.legalDocs}</p>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {getLegalLinks(l).map((x) => (
              <li key={x.href}>
                <Link
                  href={x.href}
                  aria-current={x.href === current ? "page" : undefined}
                  className="block py-3 text-[15px] text-fg-muted transition-colors duration-200 hover:text-fg aria-[current=page]:font-semibold aria-[current=page]:text-fg"
                >
                  {x.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </>
  );
}
