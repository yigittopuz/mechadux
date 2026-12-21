import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSector, getSectors } from "@/content/sectors";
import { IndustryView, industryMetadata } from "@/views/industry";

// Tüm sayfalar generateStaticParams ile önceden üretilir; ortak kabuk yerine sayfa bazlı statik HTML yeterli.
export const instant = false;

export function generateStaticParams() {
  return getSectors("fr").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/fr/secteurs/[slug]">): Promise<Metadata> {
  const s = getSector("fr", (await params).slug);
  return s ? industryMetadata("fr", s) : {};
}

export default async function Page({ params }: PageProps<"/fr/secteurs/[slug]">) {
  const s = getSector("fr", (await params).slug);
  if (!s) notFound();
  return <IndustryView locale="fr" sector={s} />;
}
