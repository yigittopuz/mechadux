import { ArrowRight, Check, Info } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/layout/cta-band";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { ButtonLink } from "@/components/ui/button";
import { getPackage } from "@/content/packages";
import { getSectors, sectorHref, translateSectorSlug, type Sector } from "@/content/sectors";
import { getSolution, solutionHref } from "@/content/solutions";
import { LOCALES, path, type Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";
import { whatsappLink } from "@/lib/site";

const T = {
  tr: {
    need: "İhtiyaç",
    needTitle: "Sahada karşılaşılan durum",
    with: "Mechadux ile",
    scenario: "Örnek senaryo",
    scenarioNote: "Temsili senaryodur; süreler örnek amaçlıdır.",
    rec: "Önerilen yapı",
    recTitle: "Bu sektörde öne çıkan modüller ve paketler",
    modules: "Modüller",
    compare: "Paketleri karşılaştırın",
    others: "Diğer sektörler",
  },
  en: {
    need: "The need",
    needTitle: "What happens in the field",
    with: "With Mechadux",
    scenario: "Example scenario",
    scenarioNote: "Illustrative scenario; times are for example purposes.",
    rec: "Recommended set-up",
    recTitle: "Key modules and packages for this industry",
    modules: "Modules",
    compare: "Compare packages",
    others: "Other industries",
  },
  // TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
  de: {
    need: "Ausgangslage",
    needTitle: "Was im Einsatz passiert",
    with: "Mit Mechadux",
    scenario: "Beispielszenario",
    scenarioNote: "Exemplarisches Szenario; die Zeitangaben dienen nur zur Veranschaulichung.",
    rec: "Empfohlener Aufbau",
    recTitle: "Wichtige Module und Pakete für diese Branche",
    modules: "Module",
    compare: "Pakete vergleichen",
    others: "Weitere Branchen",
  },
  fr: {
    need: "Le besoin",
    needTitle: "Ce qui se passe sur le terrain",
    with: "Avec Mechadux",
    scenario: "Exemple de scénario",
    scenarioNote: "Scénario illustratif ; les horaires sont donnés à titre d’exemple.",
    rec: "Configuration recommandée",
    recTitle: "Modules et offres clés pour ce secteur",
    modules: "Modules",
    compare: "Comparer les offres",
    others: "Autres secteurs",
  },
  it: {
    need: "L’esigenza",
    needTitle: "Cosa succede sul campo",
    with: "Con Mechadux",
    scenario: "Scenario di esempio",
    scenarioNote: "Scenario illustrativo; gli orari sono indicativi.",
    rec: "Configurazione consigliata",
    recTitle: "Moduli e pacchetti principali per questo settore",
    modules: "Moduli",
    compare: "Confrontate i pacchetti",
    others: "Altri settori",
  },
  es: {
    need: "La necesidad",
    needTitle: "Lo que ocurre sobre el terreno",
    with: "Con Mechadux",
    scenario: "Escenario de ejemplo",
    scenarioNote: "Escenario ilustrativo; los horarios son orientativos.",
    rec: "Configuración recomendada",
    recTitle: "Módulos y paquetes clave para este sector",
    modules: "Módulos",
    compare: "Comparar paquetes",
    others: "Otros sectores",
  },
} satisfies Record<Locale, Record<"need" | "needTitle" | "with" | "scenario" | "scenarioNote" | "rec" | "recTitle" | "modules" | "compare" | "others", string>>;

const GALLERY = ["bathroom", "lobby", "kitchen"] as const;

export function industryMetadata(l: Locale, s: Sector): Metadata {
  const sub = Object.fromEntries(LOCALES.map((x) => [x, translateSectorSlug(s.slug, l, x)]));
  return pageMetadata(l, "industries", { title: s.name, description: s.summary, sub });
}

export function IndustryView({ locale: l, sector: s }: { locale: Locale; sector: Sector }) {
  const t = T[l];
  const solutions = s.solutions.map((k) => getSolution(l, k));
  const packages = s.packages.map((id) => getPackage(l, id)).filter((p) => p !== undefined);
  const others = getSectors(l).filter((x) => x.key !== s.key);

  return (
    <>
      <PageHeader
        locale={l}
        crumbs={[{ label: UI[l].colIndustries, href: path("industries", l) }, { label: s.name }]}
        eyebrow={s.name}
        title={s.title}
        lead={s.intro}
        actions={
          <>
            <ButtonLink href={path("contact", l)} size="lg">
              {UI[l].demo}
            </ButtonLink>
            <ButtonLink href={whatsappLink(s.whatsapp)} target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
              <WhatsAppIcon />
              {UI[l].whatsappWrite}
            </ButtonLink>
          </>
        }
      />

      {/* Zorluklar → sonuçlar */}
      <Section aria-labelledby="need">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="need" eyebrow={t.need} title={t.needTitle} />
            <ul className="mt-8 space-y-4">
              {s.challenges.map((c) => (
                <li key={c} className="border-l-2 border-line pl-4 text-[15.5px] leading-relaxed text-fg-muted">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <h3 className="text-[15px] font-semibold text-fg-muted">{t.with}</h3>
            <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              {s.outcomes.map((o) => (
                <li key={o.title} className="bg-surface p-6">
                  <Check className="size-5 text-accent" strokeWidth={1.5} />
                  <h4 className="mt-4 text-[18px] font-semibold">{o.title}</h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{o.text}</p>
                </li>
              ))}
            </ul>
            {s.note && (
              <p className="mt-6 flex gap-3 rounded-md border border-line bg-canvas p-4 text-[14px] leading-relaxed text-fg-muted">
                <Info className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
                {s.note}
              </p>
            )}
          </div>
        </div>
      </Section>

      {/* Mekân görselleri */}
      {s.gallery && (
        <Section aria-labelledby="gallery">
          <SectionHeader id="gallery" title={s.gallery.title} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {s.gallery.captions.map((c, i) => (
              <li key={c}>
                <figure>
                  <Image
                    src={`/sectors/stone/${GALLERY[i]}.webp`}
                    alt=""
                    width={800}
                    height={1000}
                    sizes="(min-width: 1280px) 400px, (min-width: 640px) 33vw, 100vw"
                    className="h-auto w-full rounded-lg border border-line"
                  />
                  <figcaption className="mt-3 text-[15px] text-fg">{c}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14px] text-fg-muted">{s.gallery.note}</p>
        </Section>
      )}

      {/* Senaryo */}
      <Section tone="muted" aria-labelledby="scenario">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="scenario" eyebrow={t.scenario} title={s.scenario.place} />
            <p className="mt-4 text-[14px] text-fg-muted">{t.scenarioNote}</p>
          </div>
          <ol className="relative lg:col-span-8">
            {s.scenario.steps.map(([time, text], i) => (
              <li key={time} className="relative flex gap-6 pb-8 last:pb-0">
                {i < s.scenario.steps.length - 1 && (
                  <span className="absolute top-3 left-[67px] h-full w-px bg-line" aria-hidden />
                )}
                <span className="w-12 shrink-0 pt-px text-right font-mono text-[14px] text-fg-muted">{time}</span>
                <span
                  className={
                    i === s.scenario.steps.length - 1
                      ? "relative z-10 mt-1.5 size-2.5 shrink-0 rounded-full bg-accent"
                      : "relative z-10 mt-1.5 size-2.5 shrink-0 rounded-full border border-fg-muted/60 bg-canvas"
                  }
                  aria-hidden
                />
                <p className="text-[16px] leading-relaxed text-fg">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Modüller ve paketler */}
      {packages.length > 0 && (
        <Section aria-labelledby="recommended">
          <SectionHeader id="recommended" eyebrow={t.rec} title={t.recTitle} />
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="text-[15px] font-semibold text-fg-muted">{t.modules}</h3>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {solutions.map((m) => (
                  <li key={m.id}>
                    <Link href={solutionHref(l, m)} className="group flex items-center gap-4 py-4">
                      <m.Icon className="size-5 shrink-0 text-accent" strokeWidth={1.5} />
                      <span className="flex-1 text-[16px] font-medium text-fg transition-colors duration-200 group-hover:text-accent">{m.name}</span>
                      <ArrowRight className="size-4 text-fg-muted transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-fg-muted">{UI[l].packages}</h3>
              <ul className="mt-4 space-y-3">
                {packages.map((p) => (
                  <li key={p.id} className="rounded-lg border border-line p-5">
                    <p className="text-[17px] font-semibold text-fg">{p.name}</p>
                    <p className="mt-1 text-[14.5px] text-fg-muted">{p.who}</p>
                  </li>
                ))}
              </ul>
              <Link href={path("packages", l)} className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-accent hover:text-accent-hover">
                {t.compare}
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </Section>
      )}

      {/* Diğer sektörler */}
      <Section tone="muted" aria-labelledby="other-industries">
        <h2 id="other-industries" className="text-[22px]">
          {t.others}
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => (
            <li key={o.key}>
              <Link
                href={sectorHref(l, o)}
                className="flex h-full items-center gap-4 rounded-lg border border-line bg-surface p-5 transition-colors duration-200 hover:border-fg/30"
              >
                <o.Icon className="size-5 shrink-0 text-fg" strokeWidth={1.5} />
                <span className="text-[15.5px] font-medium text-fg">{o.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand locale={l} whatsappMessage={s.whatsapp} />
    </>
  );
}
