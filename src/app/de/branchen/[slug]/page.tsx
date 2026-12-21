import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSector, getSectors } from "@/content/sectors";
import { IndustryView, industryMetadata } from "@/views/industry";

// Tüm sayfalar generateStaticParams ile önceden üretilir; ortak kabuk yerine sayfa bazlı statik HTML yeterli.
export const instant = false;

export function generateStaticParams() {
  return getSectors("de").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/de/branchen/[slug]">): Promise<Metadata> {
  const s = getSector("de", (await params).slug);
  return s ? industryMetadata("de", s) : {};
}

export default async function Page({ params }: PageProps<"/de/branchen/[slug]">) {
  const s = getSector("de", (await params).slug);
  if (!s) notFound();
  return <IndustryView locale="de" sector={s} />;
}
