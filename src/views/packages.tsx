import { Check, Minus } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/cta-band";
import { Faq } from "@/components/layout/faq";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { getComparison, getPackages } from "@/content/packages";
import { PACKAGE_PARAM, path, type Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";
import { cn } from "@/lib/cn";

const TR = {
  description:
    "Tek seferlik kurulum ve 12 aylık abonelikten oluşan dört Mechadux paketi: 3D ve Satış Hızlandırıcı, Uyum ve AI Starter, AI Servis Pro, Tam Ürün Merkezi.",
  h1: "İhtiyacınıza göre başlayın, aynı QR üzerinde genişletin",
  lead: "Her paket tek seferlik kurulum ve 12 aylık abonelikten oluşur. Fiyatlar ürün ve dil sayısına göre belirlenir; ürününüzü inceledikten sonra yazılı teklif sunarız.",
  pilotTitle: "Kurucu pilot programı",
  pilotText: "İlk 5 firma için kurulum ve abonelikte pilot koşulları uygulanır.",
  quote: "Teklif isteyin",
  terms: "Kurulum + 12 ay abonelik",
  included: "Dahil",
  notIncluded: "Dahil değil",
  cmpEyebrow: "Karşılaştırma",
  cmpTitle: "Paket kapsamları",
  cmpCaption: "Paket kapsam karşılaştırması",
  feature: "Özellik",
  faqEyebrow: "Sık sorulan sorular",
  faqTitle: "Fiyatlandırma ve sözleşme",
  ctaTitle: "Ürününüze özel teklif alın",
  faq: [
    {
      q: "Fiyatlandırma nasıl belirleniyor?",
      a: "Her paket tek seferlik kurulum bedeli ve 12 aylık abonelikten oluşur. Kurulum bedeli ürün sayısı, dil sayısı ve mevcut dokümanların durumuna göre belirlenir; ürününüzü inceledikten sonra yazılı teklif sunarız.",
    },
    {
      q: "Paketler arasında geçiş yapabilir miyiz?",
      a: "Evet. Modüller aynı QR kod ve aynı adres üzerinde çalıştığı için üst pakete geçişte etiketleriniz ve içerikleriniz değişmez.",
    },
    {
      q: "Abonelik sona ererse ne olur?",
      a: "Tüm içerik statik HTML ve PDF paketi olarak size teslim edilir. Kendi alt alan adınız kullanıldığı için QR kodlarınız kendi sunucunuzda çalışmaya devam eder.",
    },
    {
      q: "Kurucu pilot programı neleri kapsıyor?",
      a: "İlk 5 firma için kurulum ve abonelikte pilot koşulları uygulanır. Ayrıntılar teklif aşamasında paylaşılır.",
    },
  ],
};

const EN: typeof TR = {
  description:
    "Four Mechadux packages, each a one-off set-up plus a 12-month subscription: 3D Sales Accelerator, Compliance & AI Starter, AI Service Pro and Complete Product Hub.",
  h1: "Start with what you need, expand on the same QR code",
  lead: "Each package consists of a one-off set-up and a 12-month subscription. Prices depend on the number of products and languages; we send a written quote after reviewing your product.",
  pilotTitle: "Founding pilot program",
  pilotText: "Pilot terms apply to set-up and subscription for the first 5 companies.",
  quote: "Request a quote",
  terms: "Set-up + 12-month subscription",
  included: "Included",
  notIncluded: "Not included",
  cmpEyebrow: "Comparison",
  cmpTitle: "What each package includes",
  cmpCaption: "Package scope comparison",
  feature: "Feature",
  faqEyebrow: "Frequently asked questions",
  faqTitle: "Pricing and contract",
  ctaTitle: "Get a quote for your product",
  faq: [
    {
      q: "How is pricing determined?",
      a: "Each package consists of a one-off set-up fee and a 12-month subscription. The set-up fee depends on the number of products, the number of languages and the state of your existing documentation; we send a written quote after reviewing your product.",
    },
    {
      q: "Can we switch between packages?",
      a: "Yes. Because all modules run on the same QR code and the same address, your labels and content stay the same when you upgrade.",
    },
    {
      q: "What happens when the subscription ends?",
      a: "All content is delivered to you as a static HTML and PDF package. Because your own subdomain is used, your QR codes keep working on your own server.",
    },
    {
      q: "What does the founding pilot program cover?",
      a: "Pilot terms apply to set-up and subscription for the first 5 companies. Details are shared at the quotation stage.",
    },
  ],
};

// TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
const DE: typeof TR = {
  description:
    "Vier Mechadux-Pakete, jeweils aus einmaliger Einrichtung und 12-monatigem Abonnement: 3D-Vertriebsbeschleuniger, Compliance & AI Starter, AI Service Pro und Complete Product Hub.",
  h1: "Mit dem Nötigen beginnen, auf demselben QR-Code erweitern",
  lead: "Jedes Paket besteht aus einer einmaligen Einrichtung und einem 12-monatigen Abonnement. Die Preise richten sich nach der Anzahl der Produkte und Sprachen; nach Prüfung Ihres Produkts erhalten Sie ein schriftliches Angebot.",
  pilotTitle: "Pilotprogramm für Erstkunden",
  pilotText: "Für die ersten 5 Unternehmen gelten Pilotkonditionen für Einrichtung und Abonnement.",
  quote: "Angebot anfordern",
  terms: "Einrichtung + 12 Monate Abonnement",
  included: "Enthalten",
  notIncluded: "Nicht enthalten",
  cmpEyebrow: "Vergleich",
  cmpTitle: "Leistungs­umfang der Pakete",
  cmpCaption: "Vergleich des Leistungs­umfangs der Pakete",
  feature: "Funktion",
  faqEyebrow: "Häufige Fragen",
  faqTitle: "Preise und Vertrag",
  ctaTitle: "Angebot für Ihr Produkt anfordern",
  faq: [
    {
      q: "Wie werden die Preise festgelegt?",
      a: "Jedes Paket besteht aus einer einmaligen Einrichtungsgebühr und einem 12-monatigen Abonnement. Die Einrichtungsgebühr richtet sich nach der Anzahl der Produkte, der Anzahl der Sprachen und dem Zustand Ihrer vorhandenen Dokumentation; nach Prüfung Ihres Produkts erhalten Sie ein schriftliches Angebot.",
    },
    {
      q: "Können wir zwischen den Paketen wechseln?",
      a: "Ja. Da alle Module auf demselben QR-Code und unter derselben Adresse laufen, bleiben Ihre Etiketten und Inhalte beim Wechsel in ein höheres Paket unverändert.",
    },
    {
      q: "Was geschieht, wenn das Abonnement endet?",
      a: "Sie erhalten sämtliche Inhalte als statisches HTML- und PDF-Paket. Da Ihre eigene Subdomain verwendet wird, funktionieren Ihre QR-Codes auf Ihrem eigenen Server weiter.",
    },
    {
      q: "Was umfasst das Pilotprogramm für Erstkunden?",
      a: "Für die ersten 5 Unternehmen gelten Pilotkonditionen für Einrichtung und Abonnement. Einzelheiten erhalten Sie mit dem Angebot.",
    },
  ],
};

const FR: typeof TR = {
  description:
    "Quatre offres Mechadux, chacune composée d’une mise en service unique et d’un abonnement de 12 mois : Accélérateur de ventes 3D, Compliance & AI Starter, AI Service Pro et Complete Product Hub.",
  h1: "Commencez par l’essentiel, étendez sur le même QR code",
  lead: "Chaque offre comprend une mise en service unique et un abonnement de 12 mois. Les prix dépendent du nombre de produits et de langues ; nous vous adressons un devis écrit après examen de votre produit.",
  pilotTitle: "Programme pilote fondateur",
  pilotText: "Des conditions pilotes s’appliquent à la mise en service et à l’abonnement pour les 5 premières entreprises.",
  quote: "Demander un devis",
  terms: "Mise en service + abonnement de 12 mois",
  included: "Inclus",
  notIncluded: "Non inclus",
  cmpEyebrow: "Comparaison",
  cmpTitle: "Contenu de chaque offre",
  cmpCaption: "Comparaison du périmètre des offres",
  feature: "Fonction",
  faqEyebrow: "Questions fréquentes",
  faqTitle: "Tarifs et contrat",
  ctaTitle: "Obtenez un devis pour votre produit",
  faq: [
    {
      q: "Comment les prix sont-ils déterminés ?",
      a: "Chaque offre comprend des frais de mise en service uniques et un abonnement de 12 mois. Les frais de mise en service dépendent du nombre de produits, du nombre de langues et de l’état de votre documentation existante ; nous vous adressons un devis écrit après examen de votre produit.",
    },
    {
      q: "Peut-on changer d’offre ?",
      a: "Oui. Tous les modules fonctionnant sur le même QR code et à la même adresse, vos étiquettes et vos contenus restent inchangés lors du passage à une offre supérieure.",
    },
    {
      q: "Que se passe-t-il à la fin de l’abonnement ?",
      a: "L’ensemble des contenus vous est remis sous forme de paquet HTML statique et PDF. Comme votre propre sous-domaine est utilisé, vos QR codes continuent de fonctionner sur votre propre serveur.",
    },
    {
      q: "Que couvre le programme pilote fondateur ?",
      a: "Des conditions pilotes s’appliquent à la mise en service et à l’abonnement pour les 5 premières entreprises. Les détails sont communiqués au stade du devis.",
    },
  ],
};

const IT: typeof TR = {
  description:
    "Quattro pacchetti Mechadux, ciascuno composto da un’attivazione una tantum e da un abbonamento di 12 mesi: Acceleratore vendite 3D, Compliance & AI Starter, AI Service Pro e Complete Product Hub.",
  h1: "Partite da ciò che vi serve, ampliate sullo stesso QR code",
  lead: "Ogni pacchetto comprende un’attivazione una tantum e un abbonamento di 12 mesi. I prezzi dipendono dal numero di prodotti e di lingue; dopo aver esaminato il vostro prodotto inviamo un’offerta scritta.",
  pilotTitle: "Programma pilota per i primi clienti",
  pilotText: "Per le prime 5 aziende si applicano condizioni pilota su attivazione e abbonamento.",
  quote: "Richiedete un’offerta",
  terms: "Attivazione + abbonamento di 12 mesi",
  included: "Incluso",
  notIncluded: "Non incluso",
  cmpEyebrow: "Confronto",
  cmpTitle: "Cosa include ogni pacchetto",
  cmpCaption: "Confronto dei contenuti dei pacchetti",
  feature: "Funzione",
  faqEyebrow: "Domande frequenti",
  faqTitle: "Prezzi e contratto",
  ctaTitle: "Richiedete un’offerta per il vostro prodotto",
  faq: [
    {
      q: "Come vengono determinati i prezzi?",
      a: "Ogni pacchetto comprende un costo di attivazione una tantum e un abbonamento di 12 mesi. Il costo di attivazione dipende dal numero di prodotti, dal numero di lingue e dallo stato della documentazione esistente; dopo aver esaminato il vostro prodotto inviamo un’offerta scritta.",
    },
    {
      q: "È possibile passare da un pacchetto all’altro?",
      a: "Sì. Poiché tutti i moduli funzionano sullo stesso QR code e allo stesso indirizzo, etichette e contenuti restano invariati quando si passa a un pacchetto superiore.",
    },
    {
      q: "Cosa succede alla scadenza dell’abbonamento?",
      a: "Tutti i contenuti vi vengono consegnati come pacchetto HTML statico e PDF. Poiché si utilizza il vostro sottodominio, i QR code continuano a funzionare sul vostro server.",
    },
    {
      q: "Cosa comprende il programma pilota per i primi clienti?",
      a: "Per le prime 5 aziende si applicano condizioni pilota su attivazione e abbonamento. I dettagli vengono comunicati in fase di offerta.",
    },
  ],
};

const ES: typeof TR = {
  description:
    "Cuatro paquetes Mechadux, cada uno con una puesta en marcha única y una suscripción de 12 meses: Acelerador de ventas 3D, Compliance & AI Starter, AI Service Pro y Complete Product Hub.",
  h1: "Empiece por lo que necesita y amplíe sobre el mismo código QR",
  lead: "Cada paquete consta de una puesta en marcha única y una suscripción de 12 meses. Los precios dependen del número de productos e idiomas; tras revisar su producto le enviamos un presupuesto por escrito.",
  pilotTitle: "Programa piloto fundador",
  pilotText: "Las 5 primeras empresas disfrutan de condiciones piloto en la puesta en marcha y la suscripción.",
  quote: "Solicitar presupuesto",
  terms: "Puesta en marcha + suscripción de 12 meses",
  included: "Incluido",
  notIncluded: "No incluido",
  cmpEyebrow: "Comparativa",
  cmpTitle: "Qué incluye cada paquete",
  cmpCaption: "Comparativa del alcance de los paquetes",
  feature: "Función",
  faqEyebrow: "Preguntas frecuentes",
  faqTitle: "Precios y contrato",
  ctaTitle: "Solicite un presupuesto para su producto",
  faq: [
    {
      q: "¿Cómo se determinan los precios?",
      a: "Cada paquete consta de una tarifa única de puesta en marcha y una suscripción de 12 meses. La tarifa de puesta en marcha depende del número de productos, del número de idiomas y del estado de su documentación actual; tras revisar su producto le enviamos un presupuesto por escrito.",
    },
    {
      q: "¿Podemos cambiar de paquete?",
      a: "Sí. Como todos los módulos funcionan sobre el mismo código QR y la misma dirección, sus etiquetas y contenidos no cambian al pasar a un paquete superior.",
    },
    {
      q: "¿Qué ocurre cuando finaliza la suscripción?",
      a: "Le entregamos todo el contenido como paquete HTML estático y PDF. Como se utiliza su propio subdominio, sus códigos QR siguen funcionando en su propio servidor.",
    },
    {
      q: "¿Qué incluye el programa piloto fundador?",
      a: "Las 5 primeras empresas disfrutan de condiciones piloto en la puesta en marcha y la suscripción. Los detalles se comunican en la fase de presupuesto.",
    },
  ],
};

const T: Record<Locale, typeof TR> = { tr: TR, en: EN, de: DE, fr: FR, it: IT, es: ES };

export const packagesMetadata = (l: Locale): Metadata =>
  pageMetadata(l, "packages", { title: UI[l].packages, description: T[l].description });

function Cell({ v, t }: { v: boolean | string; t: (typeof T)["tr"] }) {
  if (typeof v === "string") return <span className="text-[14.5px] text-fg">{v}</span>;
  return v ? (
    <Check className="mx-auto size-5 text-accent" strokeWidth={1.5} aria-label={t.included} />
  ) : (
    <Minus className="mx-auto size-4 text-fg-muted/50" strokeWidth={1.5} aria-label={t.notIncluded} />
  );
}

export function PackagesView({ locale: l }: { locale: Locale }) {
  const t = T[l];
  const PACKAGES = getPackages(l);
  const COMPARISON = getComparison(l);
  return (
    <>
      <PageHeader
        locale={l}
        crumbs={[{ label: UI[l].packages }]}
        eyebrow={UI[l].packages}
        title={t.h1}
        lead={t.lead}
        aside={
          <div className="rounded-lg border border-line bg-surface p-6">
            <p className="text-[15px] font-semibold text-fg">{t.pilotTitle}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">
              {t.pilotText}
            </p>
            <ButtonLink href={path("contact", l)} className="mt-5">
              {t.quote}
            </ButtonLink>
          </div>
        }
      />

      <Section aria-label={UI[l].packages}>
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((p) => (
            <li
              key={p.id}
              className={cn(
                "relative flex flex-col rounded-lg border bg-surface p-7",
                p.featured ? "border-accent ring-1 ring-accent" : "border-line",
              )}
            >
              <div className="flex min-h-6 items-start justify-between gap-3">
                {p.tag && (
                  <span
                    className={cn(
                      "rounded-[4px] px-2 py-0.5 text-[12.5px] font-semibold",
                      p.featured ? "bg-accent text-white" : "bg-canvas text-fg-muted",
                    )}
                  >
                    {p.tag}
                  </span>
                )}
              </div>
              <h2 className="mt-4 text-[22px]">{p.name}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{p.who}</p>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-[15px] leading-snug text-fg">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={1.5} />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-[14px] text-fg-muted">{t.terms}</p>
              <ButtonLink
                href={`${path("contact", l)}?${PACKAGE_PARAM[l]}=${p.id}`}
                variant={p.featured ? "primary" : "secondary"}
                className="mt-3 w-full"
              >
                {t.quote}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted" aria-labelledby="comparison">
        <SectionHeader id="comparison" eyebrow={t.cmpEyebrow} title={t.cmpTitle} />
        <div className="mt-10 overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full min-w-[760px] text-left">
            <caption className="sr-only">{t.cmpCaption}</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="w-[32%] px-5 py-4 text-[14px] font-semibold text-fg-muted">{t.feature}</th>
                {PACKAGES.map((p) => (
                  <th
                    key={p.id}
                    scope="col"
                    className={cn("px-3 py-4 text-center text-[14.5px] font-semibold text-fg", p.featured && "bg-accent/[0.05]")}
                  >
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            {COMPARISON.map((g) => (
              <tbody key={g.group}>
                <tr className="border-b border-line bg-canvas">
                  <th colSpan={PACKAGES.length + 1} scope="colgroup" className="px-5 py-2.5 text-[13.5px] font-semibold text-fg">
                    {g.group}
                  </th>
                </tr>
                {g.rows.map((r) => (
                  <tr key={r.label} className="border-b border-line last:border-b-0">
                    <th scope="row" className="px-5 py-3.5 text-[15px] font-normal text-fg">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={PACKAGES[i].id} className={cn("px-3 py-3.5 text-center", PACKAGES[i].featured && "bg-accent/[0.05]")}>
                        <Cell v={v} t={t} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </Section>

      <Section aria-labelledby="pricing-faq">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="pricing-faq" eyebrow={t.faqEyebrow} title={t.faqTitle} />
          </div>
          <div className="lg:col-span-8">
            <Faq items={t.faq} />
          </div>
        </div>
      </Section>

      <CtaBand locale={l} title={t.ctaTitle} />
    </>
  );
}
