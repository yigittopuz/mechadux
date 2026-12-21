import { Check } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/cta-band";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { ButtonLink } from "@/components/ui/button";
import { path, type Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";
import { whatsappLink } from "@/lib/site";

const TR = {
  title: "Çözüm Ortaklığı Programı",
  description:
    "CE belgelendirme ve makine emniyeti danışmanları için Mechadux Çözüm Ortaklığı Programı: müşterilerinize 2023/1230/AB uyumlu dijital kılavuz sunun.",
  crumb: "Çözüm Ortaklığı",
  h1: "CE danışmanları ve makine emniyeti uzmanları için iş ortaklığı",
  lead: "Müşterileriniz 2023/1230/AB'ye geçişte dijital talimat şartlarını karşılamak zorunda. Uyum sürecini siz yönetin, dijital kılavuz altyapısını biz kuralım.",
  msg: "Merhaba, CE / makine emniyeti danışmanıyım. Mechadux Çözüm Ortaklığı Programı hakkında bilgi almak istiyorum.",
  talk: "Programı görüşelim",
  whoEyebrow: "Kimler için",
  whoTitle: "Program kimlere yönelik",
  who: [
    "CE belgelendirme danışmanları",
    "Makine emniyeti ve risk değerlendirme uzmanları",
    "Teknik dokümantasyon ve çeviri firmaları",
    "Sanayi odaklı yazılım ve otomasyon entegratörleri",
  ],
  benEyebrow: "Kazanımlar",
  benTitle: "Ortaklarımıza sunduklarımız",
  benefits: [
    "Müşterilerinize 2027 öncesi somut bir dijital talimat çözümü",
    "Kurulum ve teknik destek Mechadux ekibinde",
    "Ortak müşteri projeleri için öncelikli takvim",
    "Teknik dosyaya eklenebilir revizyon ve dil kayıtları",
  ],
  procEyebrow: "Süreç",
  procTitle: "Nasıl başlıyoruz",
  step: "Adım",
  steps: [
    { title: "Tanışma görüşmesi", text: "Müşteri profilinizi ve çalışma modelinizi konuşuruz." },
    { title: "Ortaklık anlaşması", text: "Yönlendirme veya birlikte satış modelinde anlaşırız; koşullar yazılı olarak belirlenir." },
    {
      title: "Ortak müşteri projesi",
      text: "Teknik dosya hazırlığında dijital kılavuz kurulumunu biz üstleniriz; siz uyum sürecine odaklanırsınız.",
    },
  ],
  ctaTitle: "Ortaklık koşullarını konuşalım",
  ctaText: "Müşteri profilinizi ve çalışma şeklinizi paylaşın; size uygun ortaklık modelini birlikte belirleyelim.",
};

const EN: typeof TR = {
  title: "Partner Program",
  description:
    "The Mechadux Partner Program for CE certification and machinery safety consultants: offer your clients digital instructions aligned with 2023/1230/EU.",
  crumb: "Partner Program",
  h1: "A partnership for CE consultants and machinery safety experts",
  lead: "Your clients must meet the digital instruction requirements when moving to 2023/1230/EU. You manage the compliance process; we build the digital instructions infrastructure.",
  msg: "Hello, I am a CE / machinery safety consultant. I would like information about the Mechadux Partner Program.",
  talk: "Let's discuss the program",
  whoEyebrow: "Who it is for",
  whoTitle: "Who the program is for",
  who: [
    "CE certification consultants",
    "Machinery safety and risk assessment specialists",
    "Technical documentation and translation companies",
    "Industrial software and automation integrators",
  ],
  benEyebrow: "Benefits",
  benTitle: "What we offer our partners",
  benefits: [
    "A concrete digital instructions solution for your clients before 2027",
    "Set-up and technical support handled by the Mechadux team",
    "Priority scheduling for joint client projects",
    "Revision and language records ready to add to the technical file",
  ],
  procEyebrow: "Process",
  procTitle: "How we get started",
  step: "Step",
  steps: [
    { title: "Introductory call", text: "We discuss your client profile and the way you work." },
    { title: "Partnership agreement", text: "We agree on a referral or joint-sales model; terms are set out in writing." },
    {
      title: "Joint client project",
      text: "While the technical file is prepared, we handle the digital instructions set-up so you can focus on compliance.",
    },
  ],
  ctaTitle: "Let's talk about partnership terms",
  ctaText: "Share your client profile and how you work; we will agree on the right partnership model together.",
};

// TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
const DE: typeof TR = {
  title: "Partnerprogramm",
  description:
    "Das Mechadux-Partnerprogramm für Berater in CE-Kennzeichnung und Maschinen­sicherheit: Bieten Sie Ihren Kunden digitale Betriebs­anleitungen gemäß Verordnung (EU) 2023/1230.",
  crumb: "Partnerprogramm",
  h1: "Partnerschaft für CE-Berater und Experten für Maschinen­sicherheit",
  lead: "Ihre Kunden müssen beim Übergang zur Verordnung (EU) 2023/1230 die Anforderungen an digitale Betriebs­anleitungen erfüllen. Sie steuern den Konformitätsprozess, wir bauen die Infrastruktur für die digitale Betriebs­anleitung auf.",
  msg: "Guten Tag, ich bin Berater für CE-Kennzeichnung / Maschinen­sicherheit und möchte mich über das Mechadux-Partnerprogramm informieren.",
  talk: "Programm besprechen",
  whoEyebrow: "Zielgruppe",
  whoTitle: "Für wen das Programm gedacht ist",
  who: [
    "Berater für CE-Kennzeichnung",
    "Experten für Maschinen­sicherheit und Risikobeurteilung",
    "Dienstleister für technische Dokumentation und Übersetzung",
    "Software- und Automatisierungsintegratoren für die Industrie",
  ],
  benEyebrow: "Vorteile",
  benTitle: "Was wir unseren Partnern bieten",
  benefits: [
    "Eine konkrete Lösung für digitale Betriebs­anleitungen für Ihre Kunden vor 2027",
    "Einrichtung und technischer Support durch das Mechadux-Team",
    "Bevorzugte Terminplanung für gemeinsame Kundenprojekte",
    "Revisions- und Sprachnachweise zur Aufnahme in die technischen Unterlagen",
  ],
  procEyebrow: "Ablauf",
  procTitle: "So starten wir",
  step: "Schritt",
  steps: [
    { title: "Kennenlern­gespräch", text: "Wir besprechen Ihr Kundenprofil und Ihre Arbeitsweise." },
    { title: "Partner­vereinbarung", text: "Wir einigen uns auf ein Empfehlungs- oder gemeinsames Vertriebsmodell; die Konditionen werden schriftlich festgehalten." },
    {
      title: "Gemeinsames Kundenprojekt",
      text: "Während die technischen Unterlagen erstellt werden, übernehmen wir die Einrichtung der digitalen Betriebs­anleitung; Sie konzentrieren sich auf die Konformität.",
    },
  ],
  ctaTitle: "Sprechen wir über die Partner­konditionen",
  ctaText: "Schildern Sie uns Ihr Kundenprofil und Ihre Arbeitsweise; gemeinsam legen wir das passende Partnermodell fest.",
};

const FR: typeof TR = {
  title: "Programme partenaires",
  description:
    "Le programme partenaires Mechadux pour les consultants en marquage CE et en sécurité des machines : proposez à vos clients des notices numériques conformes au règlement (UE) 2023/1230.",
  crumb: "Programme partenaires",
  h1: "Un partenariat pour les consultants CE et les experts en sécurité des machines",
  lead: "Avec le passage au règlement (UE) 2023/1230, vos clients doivent satisfaire aux exigences relatives aux notices numériques. Vous pilotez la démarche de conformité ; nous mettons en place l’infrastructure de notice numérique.",
  msg: "Bonjour, je suis consultant en marquage CE / sécurité des machines. Je souhaiterais des informations sur le programme partenaires Mechadux.",
  talk: "Échanger sur le programme",
  whoEyebrow: "Pour qui",
  whoTitle: "À qui s’adresse le programme",
  who: [
    "Consultants en marquage CE",
    "Experts en sécurité des machines et en appréciation des risques",
    "Sociétés de documentation technique et de traduction",
    "Intégrateurs de logiciels industriels et d’automatisation",
  ],
  benEyebrow: "Avantages",
  benTitle: "Ce que nous offrons à nos partenaires",
  benefits: [
    "Une solution concrète de notice numérique pour vos clients avant 2027",
    "Mise en place et support technique assurés par l’équipe Mechadux",
    "Planification prioritaire pour les projets clients communs",
    "Historique des révisions et des langues à joindre au dossier technique",
  ],
  procEyebrow: "Démarche",
  procTitle: "Comment nous démarrons",
  step: "Étape",
  steps: [
    { title: "Premier échange", text: "Nous faisons le point sur votre profil de clientèle et votre mode de travail." },
    { title: "Accord de partenariat", text: "Nous convenons d’un modèle de recommandation ou de vente conjointe ; les conditions sont fixées par écrit." },
    {
      title: "Projet client commun",
      text: "Pendant la préparation du dossier technique, nous prenons en charge la mise en place de la notice numérique ; vous vous concentrez sur la conformité.",
    },
  ],
  ctaTitle: "Parlons des conditions de partenariat",
  ctaText: "Présentez-nous votre clientèle et votre façon de travailler ; nous définirons ensemble le modèle de partenariat adapté.",
};

const IT: typeof TR = {
  title: "Programma partner",
  description:
    "Il programma partner Mechadux per consulenti di marcatura CE e sicurezza delle macchine: offrite ai vostri clienti istruzioni digitali conformi al regolamento (UE) 2023/1230.",
  crumb: "Programma partner",
  h1: "Una partnership per consulenti CE ed esperti di sicurezza delle macchine",
  lead: "Con il passaggio al regolamento (UE) 2023/1230 i vostri clienti devono soddisfare i requisiti sulle istruzioni digitali. Voi gestite il percorso di conformità, noi realizziamo l’infrastruttura per le istruzioni digitali.",
  msg: "Buongiorno, sono un consulente di marcatura CE / sicurezza delle macchine. Vorrei ricevere informazioni sul programma partner Mechadux.",
  talk: "Parliamo del programma",
  whoEyebrow: "A chi si rivolge",
  whoTitle: "Per chi è pensato il programma",
  who: [
    "Consulenti di marcatura CE",
    "Esperti di sicurezza delle macchine e valutazione dei rischi",
    "Società di documentazione tecnica e traduzione",
    "Integratori di software industriale e automazione",
  ],
  benEyebrow: "Vantaggi",
  benTitle: "Cosa offriamo ai nostri partner",
  benefits: [
    "Una soluzione concreta di istruzioni digitali per i vostri clienti prima del 2027",
    "Configurazione e supporto tecnico a cura del team Mechadux",
    "Pianificazione prioritaria per i progetti con clienti comuni",
    "Registri di revisione e lingue da inserire nel fascicolo tecnico",
  ],
  procEyebrow: "Percorso",
  procTitle: "Come iniziamo",
  step: "Fase",
  steps: [
    { title: "Colloquio conoscitivo", text: "Parliamo del profilo dei vostri clienti e del vostro modo di lavorare." },
    { title: "Accordo di partnership", text: "Concordiamo un modello di segnalazione o di vendita congiunta; le condizioni vengono definite per iscritto." },
    {
      title: "Progetto con cliente comune",
      text: "Durante la preparazione del fascicolo tecnico ci occupiamo della configurazione delle istruzioni digitali; voi vi concentrate sulla conformità.",
    },
  ],
  ctaTitle: "Parliamo delle condizioni di partnership",
  ctaText: "Raccontateci il profilo dei vostri clienti e come lavorate; definiremo insieme il modello di partnership più adatto.",
};

const ES: typeof TR = {
  title: "Programa de socios",
  description:
    "El programa de socios de Mechadux para consultores de marcado CE y seguridad de máquinas: ofrezca a sus clientes instrucciones digitales conformes al Reglamento (UE) 2023/1230.",
  crumb: "Programa de socios",
  h1: "Una colaboración para consultores CE y expertos en seguridad de máquinas",
  lead: "Con la transición al Reglamento (UE) 2023/1230, sus clientes deben cumplir los requisitos de las instrucciones digitales. Usted gestiona el proceso de conformidad; nosotros implantamos la infraestructura de instrucciones digitales.",
  msg: "Hola, soy consultor de marcado CE / seguridad de máquinas. Me gustaría recibir información sobre el programa de socios de Mechadux.",
  talk: "Hablemos del programa",
  whoEyebrow: "A quién se dirige",
  whoTitle: "Para quién es el programa",
  who: [
    "Consultores de marcado CE",
    "Expertos en seguridad de máquinas y evaluación de riesgos",
    "Empresas de documentación técnica y traducción",
    "Integradores de software industrial y automatización",
  ],
  benEyebrow: "Ventajas",
  benTitle: "Lo que ofrecemos a nuestros socios",
  benefits: [
    "Una solución concreta de instrucciones digitales para sus clientes antes de 2027",
    "Puesta en marcha y soporte técnico a cargo del equipo de Mechadux",
    "Planificación prioritaria para proyectos con clientes comunes",
    "Registros de revisiones e idiomas listos para incorporar al expediente técnico",
  ],
  procEyebrow: "Proceso",
  procTitle: "Cómo empezamos",
  step: "Paso",
  steps: [
    { title: "Reunión inicial", text: "Hablamos del perfil de sus clientes y de su forma de trabajar." },
    { title: "Acuerdo de colaboración", text: "Acordamos un modelo de recomendación o de venta conjunta; las condiciones se fijan por escrito." },
    {
      title: "Proyecto con cliente común",
      text: "Mientras se prepara el expediente técnico, nos encargamos de la puesta en marcha de las instrucciones digitales; usted se centra en la conformidad.",
    },
  ],
  ctaTitle: "Hablemos de las condiciones de colaboración",
  ctaText: "Cuéntenos el perfil de sus clientes y cómo trabaja; definiremos juntos el modelo de colaboración adecuado.",
};

const T: Record<Locale, typeof TR> = { tr: TR, en: EN, de: DE, fr: FR, it: IT, es: ES };

export const partnersMetadata = (l: Locale): Metadata =>
  pageMetadata(l, "partners", { title: T[l].title, description: T[l].description });

export function PartnersView({ locale: l }: { locale: Locale }) {
  const t = T[l];
  return (
    <>
      <PageHeader
        locale={l}
        crumbs={[{ label: UI[l].colCompany, href: path("company", l) }, { label: t.crumb }]}
        eyebrow={t.title}
        title={t.h1}
        lead={t.lead}
        actions={
          <ButtonLink href={whatsappLink(t.msg)} target="_blank" rel="noopener noreferrer" size="lg">
            <WhatsAppIcon />
            {t.talk}
          </ButtonLink>
        }
      />

      <Section aria-labelledby="who">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader id="who" eyebrow={t.whoEyebrow} title={t.whoTitle} />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {t.who.map((w) => (
                <li key={w} className="py-4 text-[16.5px] text-fg">
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader eyebrow={t.benEyebrow} title={t.benTitle} />
            <ul className="mt-8 space-y-3">
              {t.benefits.map((b) => (
                <li key={b} className="flex gap-3 text-[16px] leading-relaxed text-fg">
                  <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={1.5} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="process">
        <SectionHeader id="process" eyebrow={t.procEyebrow} title={t.procTitle} />
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {t.steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-fg pt-5">
              <p className="text-[14px] font-semibold text-fg-muted">{t.step} {i + 1}</p>
              <h3 className="mt-2 text-[19px]">{s.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-fg-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand locale={l} title={t.ctaTitle} text={t.ctaText} whatsappMessage={t.msg} />
    </>
  );
}
