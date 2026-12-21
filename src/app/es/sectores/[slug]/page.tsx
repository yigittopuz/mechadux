import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSector, getSectors } from "@/content/sectors";
import { IndustryView, industryMetadata } from "@/views/industry";

// Tüm sayfalar generateStaticParams ile önceden üretilir; ortak kabuk yerine sayfa bazlı statik HTML yeterli.
export const instant = false;

export function generateStaticParams() {
  return getSectors("es").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/es/sectores/[slug]">): Promise<Metadata> {
  const s = getSector("es", (await params).slug);
  return s ? industryMetadata("es", s) : {};
}

export default async function Page({ params }: PageProps<"/es/sectores/[slug]">) {
  const s = getSector("es", (await params).slug);
  if (!s) notFound();
  return <IndustryView locale="es" sector={s} />;
}
