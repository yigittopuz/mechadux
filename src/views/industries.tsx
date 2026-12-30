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
      "Makine ve ekipman, pergola ve dış mekân, mobilya ve HORECA, medikal cihaz üreticileri ile mermer ve doğal taş ihracatçıları için Mechadux uygulamaları.",
    h1: "Aynı altyapı, sektöre göre farklı öncelikler",
    lead: "Makine üreticisi için öncelik mevzuat uyumu ve servis yüküdür; pergola veya mobilya üreticisi için satış öncesi tereddüdün giderilmesidir. Mechadux her sektörde farklı modül kombinasyonuyla kurulur.",
    go: "Sektör sayfasına gidin",
  },
  en: {
    title: "Industries",
    description:
      "Mechadux applications for machinery and equipment, pergolas and outdoor systems, furniture and HORECA, and medical device manufacturers, and for marble and natural stone exporters.",
    h1: "The same platform, different priorities by industry",
    lead: "For a machinery manufacturer the priority is regulatory compliance and service load; for a pergola or furniture manufacturer it is removing pre-sale hesitation. Mechadux is set up with a different combination of modules in each industry.",
    go: "Go to industry page",
  },
  // TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
  de: {
    title: "Branchen",
    description:
      "Mechadux-Anwendungen für Hersteller von Maschinen und Anlagen, Pergolen und Outdoor-Systemen, Möbeln und HORECA-Aus­stattung sowie Medizin­produkten und für Marmor- und Naturstein-Exporteure.",
    h1: "Dieselbe Plattform, unterschiedliche Prioritäten je Branche",
    lead: "Für Maschinenhersteller stehen Konformität mit den Vorschriften und die Entlastung des Service im Vordergrund; für Hersteller von Pergolen oder Möbeln geht es darum, Unsicherheiten vor dem Kauf auszuräumen. Mechadux wird in jeder Branche mit einer anderen Kombination von Modulen eingerichtet.",
    go: "Zur Branchenseite",
  },
  fr: {
    title: "Secteurs",
    description:
      "Applications Mechadux pour les fabricants de machines et d’équipements, de pergolas et de systèmes extérieurs, de mobilier et d’équipements HORECA, et de dispositifs médicaux, et pour les exportateurs de marbre et de pierre naturelle.",
    h1: "La même plateforme, des priorités différentes selon le secteur",
    lead: "Pour un fabricant de machines, la priorité est la conformité réglementaire et la charge du service après-vente ; pour un fabricant de pergolas ou de mobilier, il s’agit de lever les hésitations avant l’achat. Mechadux est mis en place avec une combinaison de modules différente dans chaque secteur.",
    go: "Voir la page du secteur",
  },
  it: {
    title: "Settori",
    description:
      "Applicazioni Mechadux per costruttori di macchine e attrezzature, produttori di pergole e sistemi per esterni, di arredo e attrezzature HORECA e di dispositivi medici, e per esportatori di marmo e pietra naturale.",
    h1: "La stessa piattaforma, priorità diverse per ogni settore",
    lead: "Per un costruttore di macchine la priorità è la conformità normativa e il carico di assistenza; per un produttore di pergole o di arredo è eliminare le esitazioni prima dell’acquisto. Mechadux viene configurato con una diversa combinazione di moduli in ciascun settore.",
    go: "Andate alla pagina del settore",
  },
  es: {
    title: "Sectores",
    description:
      "Aplicaciones de Mechadux para fabricantes de maquinaria y equipos, pérgolas y sistemas de exterior, mobiliario y equipamiento HORECA, y productos sanitarios, y para exportadores de mármol y piedra natural.",
    h1: "La misma plataforma, prioridades distintas según el sector",
    lead: "Para un fabricante de maquinaria, la prioridad es el cumplimiento normativo y la carga de servicio técnico; para un fabricante de pérgolas o mobiliario, es despejar las dudas antes de la compra. Mechadux se configura con una combinación de módulos distinta en cada sector.",
    go: "Ir a la página del sector",
  },
} satisfies Record<Locale, { title: string; description: string; h1: string; lead: string; go: string }>;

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
            <li key={s.slug} className="md:last:odd:col-span-2">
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
