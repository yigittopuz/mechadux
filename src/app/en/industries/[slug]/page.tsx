import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSector, getSectors } from "@/content/sectors";
import { IndustryView, industryMetadata } from "@/views/industry";

// Tüm sayfalar generateStaticParams ile önceden üretilir; ortak kabuk yerine sayfa bazlı statik HTML yeterli.
export const instant = false;

export function generateStaticParams() {
  return getSectors("en").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/en/industries/[slug]">): Promise<Metadata> {
  const s = getSector("en", (await params).slug);
  return s ? industryMetadata("en", s) : {};
}

export default async function Page({ params }: PageProps<"/en/industries/[slug]">) {
  const s = getSector("en", (await params).slug);
  if (!s) notFound();
  return <IndustryView locale="en" sector={s} />;
}
