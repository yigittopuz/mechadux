import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LEGAL_DOCS, getLegalDoc } from "@/content/legal";
import { LegalView, legalMetadata } from "@/views/legal";

// Tüm sayfalar generateStaticParams ile önceden üretilir; ortak kabuk yerine sayfa bazlı statik HTML yeterli.
export const instant = false;

export function generateStaticParams() {
  return LEGAL_DOCS["tr"].map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/yasal/[slug]">): Promise<Metadata> {
  const doc = getLegalDoc("tr", (await params).slug);
  return doc ? legalMetadata("tr", doc) : {};
}

export default async function Page({ params }: PageProps<"/yasal/[slug]">) {
  const doc = getLegalDoc("tr", (await params).slug);
  if (!doc) notFound();
  return <LegalView locale="tr" doc={doc} />;
}
