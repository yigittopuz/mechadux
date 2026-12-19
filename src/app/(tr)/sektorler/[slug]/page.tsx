import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSector, getSectors } from "@/content/sectors";
import { IndustryView, industryMetadata } from "@/views/industry";

// Tüm sayfalar generateStaticParams ile önceden üretilir; ortak kabuk yerine sayfa bazlı statik HTML yeterli.
export const instant = false;

export function generateStaticParams() {
  return getSectors("tr").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/sektorler/[slug]">): Promise<Metadata> {
  const s = getSector("tr", (await params).slug);
  return s ? industryMetadata("tr", s) : {};
}

export default async function Page({ params }: PageProps<"/sektorler/[slug]">) {
  const s = getSector("tr", (await params).slug);
  if (!s) notFound();
  return <IndustryView locale="tr" sector={s} />;
}
