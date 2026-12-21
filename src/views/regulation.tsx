import { Check, Info, X } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/cta-band";
import { Faq } from "@/components/layout/faq";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { getRegulation } from "@/content/regulation";
import { getSolution, solutionHref } from "@/content/solutions";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";

const T = {
  tr: {
    title: "2023/1230/AB Makine Yönetmeliği Rehberi",
    description:
      "20 Ocak 2027'de uygulanmaya başlayan 2023/1230/AB Makine Yönetmeliği'nin dijital kullanım talimatı şartları: 10 yıl erişim, indirilebilirlik, basılı kopya talebi.",
    crumb: "2027 Mevzuatı",
    h1: "2023/1230/AB Makine Yönetmeliği ve dijital kullanım talimatı",
    lead: "Yeni yönetmelik 20 Ocak 2027'de 2006/42/AT Makine Direktifi'nin yerini alıyor. Kullanım talimatının dijital olarak sağlanmasına izin veriyor; ancak erişim, süre ve format konusunda açık şartlar getiriyor.",
    reqEyebrow: "Temel şartlar",
    reqTitle: "Dijital kullanım talimatı için öne çıkan yükümlülükler",
    reqAnswer:
      "Mechadux bu şartların her biri için hazır bir karşılık sunar: kalıcı adres, PDF çıktısı, basılı kopya akışı ve revizyon kaydı.",
    reqLink: "Dijital kılavuz modülü",
    cmpEyebrow: "Karşılaştırma",
    cmpTitle: "Kâğıt veya statik PDF kılavuz ile Mechadux",
    cmpCaption: "Kâğıt kılavuz ve Mechadux karşılaştırması",
    topic: "Konu",
    paper: "Kâğıt / statik PDF",
    missing: "Eksik",
    met: "Karşılanır",
    faqEyebrow: "Sık sorulan sorular",
    faqTitle: "Uyum sürecinde en çok sorulanlar",
    ctaTitle: "Kılavuzunuzun uyum durumunu birlikte değerlendirelim",
    ctaText:
      "Mevcut kılavuzunuzu paylaşın; dijital talimat şartları açısından eksikleri ve geçiş takvimini içeren bir değerlendirme hazırlayalım.",
    ctaWa: "Merhaba, kılavuzumuzun 2023/1230/AB dijital talimat şartlarına uygunluğunu değerlendirmek istiyoruz.",
  },
  en: {
    title: "EU Machinery Regulation 2023/1230 Guide",
    description:
      "What EU Machinery Regulation 2023/1230 requires of digital instructions from 20 January 2027: 10-year access, downloadable files and paper copies on request.",
    crumb: "2027 Regulation",
    h1: "EU Machinery Regulation 2023/1230 and digital instructions for use",
    lead: "On 20 January 2027 the new Regulation replaces Machinery Directive 2006/42/EC. It allows instructions for use to be provided digitally, but sets clear requirements on access, duration and format.",
    reqEyebrow: "Key requirements",
    reqTitle: "The main obligations for digital instructions for use",
    reqAnswer:
      "Mechadux provides a ready answer to each of these requirements: a permanent address, PDF output, a paper-copy request flow and a revision record.",
    reqLink: "Digital instructions module",
    cmpEyebrow: "Comparison",
    cmpTitle: "Paper or static PDF manuals vs. Mechadux",
    cmpCaption: "Comparison of paper manuals and Mechadux",
    topic: "Topic",
    paper: "Paper / static PDF",
    missing: "Not covered",
    met: "Covered",
    faqEyebrow: "Frequently asked questions",
    faqTitle: "The most common compliance questions",
    ctaTitle: "Let's assess your manual's compliance together",
    ctaText:
      "Share your current manual; we will prepare an assessment of the gaps against the digital instruction requirements and a transition schedule.",
    ctaWa: "Hello, we would like to assess whether our manual meets the digital instruction requirements of 2023/1230/EU.",
  },
  // TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
  de: {
    title: "Leitfaden zur Maschinen­verordnung (EU) 2023/1230",
    description:
      "Anforderungen der Maschinen­verordnung (EU) 2023/1230 an die digitale Betriebs­anleitung ab dem 20. Januar 2027: 10 Jahre Zugang, Herunterladbarkeit und Papierfassung auf Anfrage.",
    crumb: "Verordnung 2027",
    h1: "Maschinen­verordnung (EU) 2023/1230 und digitale Betriebs­anleitung",
    lead: "Am 20. Januar 2027 ersetzt die neue Verordnung die Maschinenrichtlinie 2006/42/EG. Sie erlaubt die Bereitstellung der Betriebs­anleitung in digitalem Format, stellt aber klare Anforderungen an Zugang, Dauer und Format.",
    reqEyebrow: "Wesentliche Anforderungen",
    reqTitle: "Die wichtigsten Pflichten für die digitale Betriebs­anleitung",
    reqAnswer:
      "Mechadux deckt jede dieser Anforderungen ab: dauerhafte Adresse, PDF-Ausgabe, Ablauf für Papierfassungen und Revisionsprotokoll.",
    reqLink: "Modul Digitale Betriebs­anleitung",
    cmpEyebrow: "Vergleich",
    cmpTitle: "Papier- oder statische PDF-Anleitung im Vergleich zu Mechadux",
    cmpCaption: "Vergleich von Papieranleitung und Mechadux",
    topic: "Thema",
    paper: "Papier / statisches PDF",
    missing: "Nicht abgedeckt",
    met: "Abgedeckt",
    faqEyebrow: "Häufige Fragen",
    faqTitle: "Die häufigsten Fragen zur Konformität",
    ctaTitle: "Prüfen wir gemeinsam die Konformität Ihrer Anleitung",
    ctaText:
      "Senden Sie uns Ihre aktuelle Anleitung; wir erstellen eine Bewertung der Lücken gegenüber den Anforderungen an die digitale Betriebs­anleitung sowie einen Zeitplan für die Umstellung.",
    ctaWa: "Guten Tag, wir möchten prüfen lassen, ob unsere Anleitung die Anforderungen der Verordnung (EU) 2023/1230 an die digitale Betriebs­anleitung erfüllt.",
  },
  fr: {
    title: "Guide du règlement Machines (UE) 2023/1230",
    description:
      "Ce que le règlement Machines (UE) 2023/1230 exige de la notice d’instructions numérique à partir du 20 janvier 2027 : 10 ans d’accès, téléchargement et version papier sur demande.",
    crumb: "Règlement 2027",
    h1: "Règlement Machines (UE) 2023/1230 et notice d’instructions numérique",
    lead: "Le 20 janvier 2027, le nouveau règlement remplace la directive Machines 2006/42/CE. Il autorise la fourniture de la notice d’instructions au format numérique, mais fixe des exigences claires en matière d’accès, de durée et de format.",
    reqEyebrow: "Exigences essentielles",
    reqTitle: "Les principales obligations pour la notice d’instructions numérique",
    reqAnswer:
      "Mechadux apporte une réponse à chacune de ces exigences : adresse permanente, sortie PDF, procédure de demande de version papier et registre des révisions.",
    reqLink: "Module notice numérique",
    cmpEyebrow: "Comparaison",
    cmpTitle: "Notice papier ou PDF statique face à Mechadux",
    cmpCaption: "Comparaison entre notice papier et Mechadux",
    topic: "Sujet",
    paper: "Papier / PDF statique",
    missing: "Non couvert",
    met: "Couvert",
    faqEyebrow: "Questions fréquentes",
    faqTitle: "Les questions les plus fréquentes sur la conformité",
    ctaTitle: "Évaluons ensemble la conformité de votre notice",
    ctaText:
      "Transmettez-nous votre notice actuelle ; nous établirons une évaluation des écarts par rapport aux exigences de la notice numérique ainsi qu’un calendrier de transition.",
    ctaWa: "Bonjour, nous souhaitons faire évaluer la conformité de notre notice aux exigences du règlement (UE) 2023/1230 relatives à la notice numérique.",
  },
  it: {
    title: "Guida al regolamento Macchine (UE) 2023/1230",
    description:
      "Cosa richiede il regolamento Macchine (UE) 2023/1230 per le istruzioni per l’uso digitali dal 20 gennaio 2027: 10 anni di accesso, file scaricabili e copia cartacea su richiesta.",
    crumb: "Regolamento 2027",
    h1: "Regolamento Macchine (UE) 2023/1230 e istruzioni per l’uso digitali",
    lead: "Il 20 gennaio 2027 il nuovo regolamento sostituisce la direttiva Macchine 2006/42/CE. Consente di fornire le istruzioni per l’uso in formato digitale, ma stabilisce requisiti precisi su accesso, durata e formato.",
    reqEyebrow: "Requisiti principali",
    reqTitle: "I principali obblighi per le istruzioni per l’uso digitali",
    reqAnswer:
      "Mechadux offre una risposta pronta a ciascuno di questi requisiti: indirizzo permanente, output PDF, gestione delle richieste di copia cartacea e registro delle revisioni.",
    reqLink: "Modulo istruzioni digitali",
    cmpEyebrow: "Confronto",
    cmpTitle: "Manuale cartaceo o PDF statico a confronto con Mechadux",
    cmpCaption: "Confronto tra manuale cartaceo e Mechadux",
    topic: "Aspetto",
    paper: "Carta / PDF statico",
    missing: "Non coperto",
    met: "Coperto",
    faqEyebrow: "Domande frequenti",
    faqTitle: "Le domande più frequenti sulla conformità",
    ctaTitle: "Valutiamo insieme la conformità del vostro manuale",
    ctaText:
      "Inviateci il manuale attuale; prepareremo una valutazione delle lacune rispetto ai requisiti per le istruzioni digitali e un calendario di transizione.",
    ctaWa: "Buongiorno, vorremmo verificare se il nostro manuale soddisfa i requisiti del regolamento (UE) 2023/1230 per le istruzioni digitali.",
  },
  es: {
    title: "Guía del Reglamento de Máquinas (UE) 2023/1230",
    description:
      "Qué exige el Reglamento de Máquinas (UE) 2023/1230 a las instrucciones digitales a partir del 20 de enero de 2027: 10 años de acceso, archivos descargables y copia en papel a petición.",
    crumb: "Reglamento 2027",
    h1: "Reglamento de Máquinas (UE) 2023/1230 e instrucciones en formato digital",
    lead: "El 20 de enero de 2027 el nuevo Reglamento sustituye a la Directiva de Máquinas 2006/42/CE. Permite facilitar las instrucciones en formato digital, pero establece requisitos claros de acceso, duración y formato.",
    reqEyebrow: "Requisitos clave",
    reqTitle: "Las principales obligaciones para las instrucciones digitales",
    reqAnswer:
      "Mechadux ofrece una respuesta a cada uno de estos requisitos: dirección permanente, salida en PDF, flujo de solicitud de copia en papel y registro de revisiones.",
    reqLink: "Módulo de instrucciones digitales",
    cmpEyebrow: "Comparativa",
    cmpTitle: "Manual en papel o PDF estático frente a Mechadux",
    cmpCaption: "Comparativa entre manual en papel y Mechadux",
    topic: "Aspecto",
    paper: "Papel / PDF estático",
    missing: "No cubierto",
    met: "Cubierto",
    faqEyebrow: "Preguntas frecuentes",
    faqTitle: "Las preguntas más habituales sobre conformidad",
    ctaTitle: "Evaluemos juntos la conformidad de su manual",
    ctaText:
      "Envíenos su manual actual; prepararemos una evaluación de las carencias frente a los requisitos de las instrucciones digitales y un calendario de transición.",
    ctaWa: "Hola, queremos evaluar si nuestro manual cumple los requisitos del Reglamento (UE) 2023/1230 para las instrucciones digitales.",
  },
} satisfies Record<Locale, unknown>;

export const regulationMetadata = (l: Locale): Metadata =>
  pageMetadata(l, "regulation", { title: T[l].title, description: T[l].description });

export function RegulationView({ locale: l }: { locale: Locale }) {
  const t = T[l];
  const { TIMELINE, REQUIREMENTS, COMPARISON_ROWS, FAQ, SOURCE_NOTE } = getRegulation(l);
  return (
    <>
      <PageHeader
        locale={l}
        crumbs={[{ label: t.crumb }]}
        eyebrow={UI[l].regulationGuide}
        title={t.h1}
        lead={t.lead}
        aside={
          <ol className="rounded-lg border border-line bg-surface">
            {TIMELINE.map((x, i) => (
              <li key={x.date} className="flex gap-4 border-b border-line px-5 py-4 last:border-b-0">
                <span
                  className={
                    i === TIMELINE.length - 1
                      ? "mt-1.5 size-2.5 shrink-0 rounded-full bg-accent"
                      : "mt-1.5 size-2.5 shrink-0 rounded-full border border-fg-muted/50"
                  }
                  aria-hidden
                />
                <div>
                  <p className="text-[15px] font-semibold text-fg">{x.date}</p>
                  <p className="mt-0.5 text-[14.5px] leading-snug text-fg-muted">{x.text}</p>
                </div>
              </li>
            ))}
          </ol>
        }
      />

      <Section aria-labelledby="requirements">
        <SectionHeader
          id="requirements"
          eyebrow={t.reqEyebrow}
          title={t.reqTitle}
        />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {REQUIREMENTS.map((r, i) => (
            <li key={r.title} className="bg-surface p-7">
              <p className="text-[14px] font-semibold text-fg-muted">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-[19px]">{r.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-fg-muted">{r.text}</p>
            </li>
          ))}
          <li className="flex flex-col justify-between bg-canvas p-7">
            <p className="text-[15.5px] leading-relaxed text-fg">
              {t.reqAnswer}
            </p>
            <ButtonLink href={solutionHref(l, getSolution(l, "guide"))} variant="secondary" className="mt-6 self-start">
              {t.reqLink}
            </ButtonLink>
          </li>
        </ol>
      </Section>

      <Section tone="muted" aria-labelledby="comparison">
        <SectionHeader
          id="comparison"
          eyebrow={t.cmpEyebrow}
          title={t.cmpTitle}
        />
        <div className="mt-12 overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full min-w-[640px] text-left">
            <caption className="sr-only">{t.cmpCaption}</caption>
            <thead>
              <tr className="border-b border-line text-[14px]">
                <th scope="col" className="w-[22%] px-5 py-4 font-semibold text-fg-muted">{t.topic}</th>
                <th scope="col" className="w-[39%] px-5 py-4 font-semibold text-fg">{t.paper}</th>
                <th scope="col" className="w-[39%] bg-accent/[0.04] px-5 py-4 font-semibold text-fg">Mechadux</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((r) => (
                <tr key={r.k} className="border-b border-line align-top last:border-b-0">
                  <th scope="row" className="px-5 py-4 text-[15px] font-semibold text-fg">{r.k}</th>
                  <td className="px-5 py-4">
                    <span className="flex gap-2.5 text-[15px] leading-relaxed text-fg-muted">
                      <X className="mt-1 size-4 shrink-0 text-danger" strokeWidth={1.5} aria-label={t.missing} />
                      {r.paper}
                    </span>
                  </td>
                  <td className="bg-accent/[0.04] px-5 py-4">
                    <span className="flex gap-2.5 text-[15px] leading-relaxed text-fg">
                      <Check className="mt-1 size-4 shrink-0 text-ok" strokeWidth={1.5} aria-label={t.met} />
                      {r.mx}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section aria-labelledby="faq">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="faq" eyebrow={t.faqEyebrow} title={t.faqTitle} />
          </div>
          <div className="lg:col-span-8">
            <Faq items={FAQ} />
            <p className="mt-8 flex gap-3 rounded-md border border-line bg-canvas p-4 text-[14px] leading-relaxed text-fg-muted">
              <Info className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
              {SOURCE_NOTE}
            </p>
          </div>
        </div>
      </Section>

      <CtaBand locale={l} title={t.ctaTitle} text={t.ctaText} whatsappMessage={t.ctaWa} />
    </>
  );
}
