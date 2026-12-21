import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { CtaBand } from "@/components/layout/cta-band";
import { PageHeader } from "@/components/layout/page-header";
import { SolutionVisual } from "@/components/solutions/visuals";
import { ButtonLink } from "@/components/ui/button";
import { getSolutions } from "@/content/solutions";
import { path, type Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";
import { cn } from "@/lib/cn";

const T = {
  tr: {
    title: "Çözümler",
    description:
      "Dijital kullanım kılavuzu, kaynaklı servis asistanı, 3D parça seçici ve WebAR, saha analitiği: aynı QR kod üzerinde çalışan dört modül.",
    h1: "Tek QR kod, dört modül",
    lead: "Tüm modüller ürününüzün kalıcı adresinde birlikte çalışır. Mevzuat odaklı dijital kılavuzla başlayabilir, servis ve satış modüllerini ihtiyaca göre ekleyebilirsiniz.",
    compare: "Paketleri karşılaştırın",
    modules: "Çözüm modülleri",
    module: "Modül",
    scope: "Kapsam",
  },
  en: {
    title: "Solutions",
    description:
      "Digital instructions for use, a source-cited service assistant, a 3D part selector with WebAR, and field analytics: four modules running on the same QR code.",
    h1: "One QR code, four modules",
    lead: "All modules work together at your product's permanent address. Start with regulation-focused digital instructions and add service and sales modules as you need them.",
    compare: "Compare packages",
    modules: "Solution modules",
    module: "Module",
    scope: "Scope",
  },
  // TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
  de: {
    title: "Lösungen",
    description:
      "Digitale Betriebs­anleitung, Service­assistent mit Quellenangabe, 3D-Teileauswahl mit WebAR und Feldanalyse: vier Module auf demselben QR-Code.",
    h1: "Ein QR-Code, vier Module",
    lead: "Alle Module arbeiten gemeinsam unter der dauerhaften Adresse Ihres Produkts. Beginnen Sie mit der verordnungskonformen digitalen Betriebs­anleitung und ergänzen Sie Service- und Vertriebsmodule nach Bedarf.",
    compare: "Pakete vergleichen",
    modules: "Lösungsmodule",
    module: "Modul",
    scope: "Umfang",
  },
  fr: {
    title: "Solutions",
    description:
      "Notice d’instructions numérique, assistant SAV avec sources, sélecteur de pièces 3D avec WebAR et analyse terrain : quatre modules sur le même QR code.",
    h1: "Un QR code, quatre modules",
    lead: "Tous les modules fonctionnent ensemble à l’adresse permanente de votre produit. Commencez par la notice numérique axée sur la réglementation, puis ajoutez les modules SAV et vente selon vos besoins.",
    compare: "Comparer les offres",
    modules: "Modules de la solution",
    module: "Module",
    scope: "Périmètre",
  },
  it: {
    title: "Soluzioni",
    description:
      "Istruzioni per l’uso digitali, assistente di servizio con fonti, selettore ricambi 3D con WebAR e analisi sul campo: quattro moduli sullo stesso QR code.",
    h1: "Un QR code, quattro moduli",
    lead: "Tutti i moduli lavorano insieme all’indirizzo permanente del vostro prodotto. Iniziate con le istruzioni digitali orientate al regolamento e aggiungete i moduli di assistenza e vendita in base alle esigenze.",
    compare: "Confrontate i pacchetti",
    modules: "Moduli della soluzione",
    module: "Modulo",
    scope: "Contenuto",
  },
  es: {
    title: "Soluciones",
    description:
      "Instrucciones digitales, asistente de servicio con fuentes, selector de piezas 3D con WebAR y analítica de campo: cuatro módulos sobre el mismo código QR.",
    h1: "Un código QR, cuatro módulos",
    lead: "Todos los módulos funcionan juntos en la dirección permanente de su producto. Empiece con las instrucciones digitales orientadas a la normativa y añada los módulos de servicio y ventas según los necesite.",
    compare: "Comparar paquetes",
    modules: "Módulos de la solución",
    module: "Módulo",
    scope: "Alcance",
  },
} satisfies Record<Locale, unknown>;

export const solutionsMetadata = (l: Locale): Metadata =>
  pageMetadata(l, "solutions", { title: T[l].title, description: T[l].description });

export function SolutionsView({ locale: l }: { locale: Locale }) {
  const t = T[l];
  const solutions = getSolutions(l);
  return (
    <>
      <PageHeader
        locale={l}
        crumbs={[{ label: t.title }]}
        eyebrow={t.title}
        title={t.h1}
        lead={t.lead}
        actions={
          <>
            <ButtonLink href={path("contact", l)} size="lg">
              {UI[l].demo}
            </ButtonLink>
            <ButtonLink href={path("packages", l)} variant="secondary" size="lg">
              {t.compare}
            </ButtonLink>
          </>
        }
      />

      {/* Sayfa içi gezinme */}
      <nav aria-label={t.modules} className="sticky top-[68px] z-30 border-b border-line bg-surface">
        <Container>
          <ul className="-mx-1 flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
            {solutions.map((s) => (
              <li key={s.id} className="shrink-0">
                <Link
                  href={`#${s.id}`}
                  className="block rounded-md px-3 py-2 text-[14.5px] font-medium text-fg-muted transition-colors duration-200 hover:bg-canvas hover:text-fg"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {solutions.map((s, i) => {
        return (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-heading`}
            className={cn("scroll-mt-32 border-b border-line py-16 md:py-24", i % 2 === 1 ? "bg-canvas" : "bg-surface")}
          >
            <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div className={cn(i % 2 === 1 && "lg:order-2")}>
                <s.Icon className="size-7 text-accent" strokeWidth={1.5} />
                <p className="mt-5 text-[14px] font-semibold text-fg-muted">{t.module} {i + 1}</p>
                <h2 id={`${s.id}-heading`} className="mt-1 text-[28px] sm:text-[34px]">
                  {s.name}
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-fg-muted">{s.description}</p>
                <h3 className="mt-8 text-[15px] font-semibold">{t.scope}</h3>
                <ul className="mt-3 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15.5px] leading-relaxed text-fg">
                      <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={1.5} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={cn("min-w-0", i % 2 === 1 && "lg:order-1")}>
                <SolutionVisual kind={s.key} locale={l} />
              </div>
            </Container>
          </section>
        );
      })}

      <CtaBand locale={l} />
    </>
  );
}
