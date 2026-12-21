import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSector, getSectors } from "@/content/sectors";
import { IndustryView, industryMetadata } from "@/views/industry";

// Tüm sayfalar generateStaticParams ile önceden üretilir; ortak kabuk yerine sayfa bazlı statik HTML yeterli.
export const instant = false;

export function generateStaticParams() {
  return getSectors("it").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/it/settori/[slug]">): Promise<Metadata> {
  const s = getSector("it", (await params).slug);
  return s ? industryMetadata("it", s) : {};
}

export default async function Page({ params }: PageProps<"/it/settori/[slug]">) {
  const s = getSector("it", (await params).slug);
  if (!s) notFound();
  return <IndustryView locale="it" sector={s} />;
}
