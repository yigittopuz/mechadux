import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/layout/cta-band";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { getSectors, sectorHref } from "@/content/sectors";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";

const T = {
  tr: {
    title: "Sektörler",
    description:
      "Makine ve ekipman, pergola ve dış mekân, mobilya ve HORECA, medikal cihaz üreticileri için Mechadux uygulamaları.",
    h1: "Aynı altyapı, sektöre göre farklı öncelikler",
    lead: "Makine üreticisi için öncelik mevzuat uyumu ve servis yüküdür; pergola veya mobilya üreticisi için satış öncesi tereddüdün giderilmesidir. Mechadux her sektörde farklı modül kombinasyonuyla kurulur.",
    go: "Sektör sayfasına gidin",
  },
  en: {
    title: "Industries",
    description:
      "Mechadux applications for machinery and equipment, pergolas and outdoor systems, furniture and HORECA, and medical device manufacturers.",
    h1: "The same platform, different priorities by industry",
    lead: "For a machinery manufacturer the priority is regulatory compliance and service load; for a pergola or furniture manufacturer it is removing pre-sale hesitation. Mechadux is set up with a different combination of modules in each industry.",
    go: "Go to industry page",
  },
};

export const industriesMetadata = (l: Locale): Metadata =>
  pageMetadata(l, "industries", { title: T[l].title, description: T[l].description });

export function IndustriesView({ locale: l }: { locale: Locale }) {
  const t = T[l];
  return (
    <>
      <PageHeader
        locale={l}
        crumbs={[{ label: t.title }]}
        eyebrow={t.title}
        title={t.h1}
        lead={t.lead}
      />
      <Section>
        <ul className="grid gap-6 md:grid-cols-2">
          {getSectors(l).map((s) => (
            <li key={s.slug}>
              <Link
                href={sectorHref(l, s)}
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
                  {t.go}
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand locale={l} />
    </>
  );
}
