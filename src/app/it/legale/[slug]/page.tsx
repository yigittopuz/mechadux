import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LEGAL_DOCS, getLegalDoc } from "@/content/legal";
import { LegalView, legalMetadata } from "@/views/legal";

// Tüm sayfalar generateStaticParams ile önceden üretilir; ortak kabuk yerine sayfa bazlı statik HTML yeterli.
export const instant = false;

export function generateStaticParams() {
  return LEGAL_DOCS["it"].map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/it/legale/[slug]">): Promise<Metadata> {
  const doc = getLegalDoc("it", (await params).slug);
  return doc ? legalMetadata("it", doc) : {};
}

export default async function Page({ params }: PageProps<"/it/legale/[slug]">) {
  const doc = getLegalDoc("it", (await params).slug);
  if (!doc) notFound();
  return <LegalView locale="it" doc={doc} />;
}
