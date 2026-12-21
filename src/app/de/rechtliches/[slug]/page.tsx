import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LEGAL_DOCS, getLegalDoc } from "@/content/legal";
import { LegalView, legalMetadata } from "@/views/legal";

// Tüm sayfalar generateStaticParams ile önceden üretilir; ortak kabuk yerine sayfa bazlı statik HTML yeterli.
export const instant = false;

export function generateStaticParams() {
  return LEGAL_DOCS["de"].map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/de/rechtliches/[slug]">): Promise<Metadata> {
  const doc = getLegalDoc("de", (await params).slug);
  return doc ? legalMetadata("de", doc) : {};
}

export default async function Page({ params }: PageProps<"/de/rechtliches/[slug]">) {
  const doc = getLegalDoc("de", (await params).slug);
  if (!doc) notFound();
  return <LegalView locale="de" doc={doc} />;
}
