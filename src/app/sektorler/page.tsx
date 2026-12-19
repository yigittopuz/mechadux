import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/layout/cta-band";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { SECTORS, sectorHref } from "@/content/sectors";

export const metadata: Metadata = {
  title: "Sektörler",
  description:
    "Makine ve ekipman, pergola ve dış mekân, mobilya ve HORECA, medikal cihaz üreticileri için Mechadux uygulamaları.",
  alternates: { canonical: "/sektorler" },
};

export default function SectorsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Sektörler" }]}
        eyebrow="Sektörler"
        title="Aynı altyapı, sektöre göre farklı öncelikler"
        lead="Makine üreticisi için öncelik mevzuat uyumu ve servis yüküdür; pergola veya mobilya üreticisi için satış öncesi tereddüdün giderilmesidir. Mechadux her sektörde farklı modül kombinasyonuyla kurulur."
      />
      <Section>
        <ul className="grid gap-6 md:grid-cols-2">
          {SECTORS.map((s) => (
            <li key={s.slug}>
              <Link
                href={sectorHref(s.slug)}
                className="group flex h-full flex-col rounded-lg border border-line bg-surface p-7 transition-colors duration-200 hover:border-fg/30 md:p-9"
              >
                <s.Icon className="size-7 text-accent" strokeWidth={1.5} />
                <h2 className="mt-6 text-[24px]">{s.name}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">{s.summary}</p>
                <ul className="mt-6 flex-1 space-y-2 border-t border-line pt-6">
                  {s.outcomes.slice(0, 3).map((o) => (
                    <li key={o.title} className="text-[15px] text-fg">
                      <span className="font-semibold">{o.title}:</span>{" "}
                      <span className="text-fg-muted">{o.text}</span>
                    </li>
                  ))}
                </ul>
                <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-accent">
                  Sektör sayfasına gidin
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
