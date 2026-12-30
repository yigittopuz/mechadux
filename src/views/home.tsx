import { ArrowRight, Check, CircleCheck, HardDriveDownload, ServerCog, UserCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Simulator } from "@/components/hero/simulator/simulator";
import { HeroReveal } from "@/components/hero/hero-reveal";
import { Container } from "@/components/layout/container";
import { CtaBand } from "@/components/layout/cta-band";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { SECURITY_ANCHOR } from "@/content/nav";
import { getRegulation } from "@/content/regulation";
import { getSectors, sectorHref } from "@/content/sectors";
import { getSolutions, solutionHref } from "@/content/solutions";
import { path, type Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";
import { COMPANY, REGULATION, SITE_URL, isPlaceholder } from "@/lib/site";

export const homeMetadata = (l: Locale): Metadata => pageMetadata(l, "home");

/** Arama motorları için kuruluş bilgisi; yer tutucu alanlar dahil edilmez. */
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.brand,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/icon-512.png`,
  ...(isPlaceholder(COMPANY.legalName) ? {} : { legalName: COMPANY.legalName }),
  ...(isPlaceholder(COMPANY.email) ? {} : { email: COMPANY.email }),
  ...(isPlaceholder(COMPANY.phone) ? {} : { telephone: COMPANY.phone }),
};

const PRINCIPLE_ICONS = [UserCheck, HardDriveDownload, ServerCog];

const TR = {
  heroEyebrow: "2023/1230/AB Makine Yönetmeliği'ne hazır",
  heroTitle: "Kullanım kılavuzu, teknik servis ve 3D ürün sunumu tek bir kalıcı QR kodda.",
  heroLead:
    "Mechadux, makine ve ekipman üreticilerinin kılavuzlarını 10 yıl erişilebilir, çok dilli ve kaynaklı servis desteğiyle sahaya taşır. Son kullanıcı uygulama indirmez; kurulumu ekibimiz yapar.",
  heroSecondary: "Çözümleri İnceleyin",
  facts: [
    { k: "10 yıl", v: "aynı adreste erişim güvencesi" },
    { k: "7+ dil", v: "telefon diline göre otomatik" },
    { k: "AB", v: "veri merkezlerinde barındırma" },
    { k: "Tarayıcıda", v: "uygulama indirmeden açılır" },
  ],
  regTitle: "Yeni Makine Yönetmeliği dijital kılavuzu kabul ediyor, ancak şartlarıyla.",
  regText:
    "2023/1230/AB, 2006/42/AT Makine Direktifi'nin yerini alıyor. AB pazarına makine sunan her üretici, kullanım talimatını yeni erişim ve süre şartlarına göre sağlamakla yükümlü.",
  regLink: "Mevzuat rehberini okuyun",
  solTitle: "Ürün yaşam döngüsü boyunca tek bir dijital ürün sayfası",
  solLead:
    "Dört modül, aynı QR kod ve aynı adres üzerinde çalışır. İhtiyacınız olan modüllerle başlar, zamanla genişletirsiniz.",
  solAll: "Tüm çözümler",
  details: "Ayrıntılar",
  secTitle: "Sektörünüzün ihtiyacına göre yapılandırılır",
  secAll: "Tüm sektörler",
  secPage: "Sektör sayfası",
  procEyebrow: "Çalışma süreci",
  procTitle: "Kurulumu biz yaparız, kontrol sizde kalır",
  procLead: "Ekibinizden beklenen; mevcut dokümanları paylaşmak ve içeriği onaylamaktır.",
  step: "Adım",
  process: [
    { title: "Doküman analizi", text: "Mevcut kılavuz, CAD ve ürün fotoğraflarınızı inceleyip kapsamı ve takvimi birlikte belirleriz." },
    { title: "Kurulum ve çeviri", text: "Kılavuz bölümlendirilir, çevrilir ve kendi alt alan adınızda yapılandırılır." },
    { title: "Onay ve yayın", text: "Teknik sorumlunuz içeriği onaylar; QR etiketleri üretime ve ambalaja eklenir." },
    { title: "Yönetim ve raporlama", text: "Revizyonları panelden yönetir, aylık kullanım ve arıza raporlarını alırsınız." },
  ],
  prEyebrow: "Güvence",
  prTitle: "Kurumsal süreçlerinize uygun çalışma ilkeleri",
  prLink: "Veri güvenliği",
  principles: [
    {
      title: "Onayınız olmadan hiçbir şey yayına alınmaz",
      text: "Çeviriler, revizyonlar ve servis asistanının dayandığı içerik teknik sorumlunuzun onayından geçer.",
    },
    {
      title: "Veriniz ve QR kodlarınız sizde kalır",
      text: "Kendi alt alan adınız kullanılır; tüm içerik dilediğiniz an statik HTML ve PDF olarak dışa aktarılabilir.",
    },
    {
      title: "AB'de barındırma, anonim kullanım",
      text: "Son kullanıcıdan kişisel veri istenmez. KVKK ve GDPR'a uygun Avrupa sunucularında barındırılır.",
    },
  ],
  pilotTitle: "Kurucu pilot programı:",
  pilotText: "İlk 5 firma için kurulum ve abonelikte pilot koşulları uygulanır.",
  pilotLink: "Paketleri inceleyin",
};

const EN: typeof TR = {
  heroEyebrow: "Ready for the EU Machinery Regulation 2023/1230",
  heroTitle: "Instructions for use, technical service and 3D product presentation in one permanent QR code.",
  heroLead:
    "Mechadux takes machinery and equipment manufacturers' manuals to the field: accessible for 10 years, multilingual and backed by source-cited service support. End users install nothing; our team handles the set-up.",
  heroSecondary: "Explore Solutions",
  facts: [
    { k: "10 years", v: "of access at the same address" },
    { k: "7+ languages", v: "matched to the phone's language" },
    { k: "EU", v: "hosting in EU data centres" },
    { k: "In-browser", v: "opens with no app to install" },
  ],
  regTitle: "The new Machinery Regulation accepts digital instructions, with conditions.",
  regText:
    "Regulation 2023/1230/EU replaces Machinery Directive 2006/42/EC. Every manufacturer placing machinery on the EU market must provide instructions for use in line with the new access and retention requirements.",
  regLink: "Read the regulation guide",
  solTitle: "One digital product page across the product lifecycle",
  solLead: "Four modules run on the same QR code and the same address. Start with the modules you need and expand over time.",
  solAll: "All solutions",
  details: "Details",
  secTitle: "Configured for the needs of your industry",
  secAll: "All industries",
  secPage: "Industry page",
  procEyebrow: "How we work",
  procTitle: "We handle the set-up; you stay in control",
  procLead: "All we need from your team is to share existing documents and approve the content.",
  step: "Step",
  process: [
    { title: "Document review", text: "We review your existing manuals, CAD files and product photos and agree the scope and schedule together." },
    { title: "Set-up and translation", text: "The manual is structured, translated and configured on your own subdomain." },
    { title: "Approval and launch", text: "Your responsible engineer approves the content; QR labels are added to production and packaging." },
    { title: "Management and reporting", text: "You manage revisions from the panel and receive monthly usage and fault reports." },
  ],
  prEyebrow: "Assurance",
  prTitle: "Working principles that fit your corporate processes",
  prLink: "Data security",
  principles: [
    {
      title: "Nothing is published without your approval",
      text: "Translations, revisions and the content the service assistant relies on are all approved by your responsible engineer.",
    },
    {
      title: "Your data and QR codes stay yours",
      text: "Your own subdomain is used; all content can be exported as static HTML and PDF at any time.",
    },
    {
      title: "EU hosting, anonymous usage",
      text: "No personal data is requested from end users. Content is hosted on European servers in line with GDPR and KVKK.",
    },
  ],
  pilotTitle: "Founding pilot program:",
  pilotText: "Pilot terms apply to set-up and subscription for the first 5 companies.",
  pilotLink: "View packages",
};

// TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
const DE: typeof TR = {
  heroEyebrow: "Bereit für die Maschinen­verordnung (EU) 2023/1230",
  heroTitle: "Betriebs­anleitung, technischer Service und 3D-Produkt­präsentation in einem dauerhaften QR-Code.",
  heroLead:
    "Mechadux bringt die Betriebs­anleitungen von Maschinen- und Anlagen­herstellern ins Feld: 10 Jahre abrufbar, mehrsprachig und mit Service­unter­stützung, die ihre Quellen angibt. Endanwender installieren nichts; die Einrichtung übernimmt unser Team.",
  heroSecondary: "Lösungen ansehen",
  facts: [
    { k: "10 Jahre", v: "Zugriff unter derselben Adresse" },
    { k: "7+ Sprachen", v: "passend zur Sprache des Telefons" },
    { k: "EU", v: "Hosting in EU-Rechenzentren" },
    { k: "Im Browser", v: "öffnet ohne App-Installation" },
  ],
  regTitle: "Die neue Maschinen­verordnung lässt digitale Betriebs­anleitungen zu – unter Bedingungen.",
  regText:
    "Die Verordnung (EU) 2023/1230 ersetzt die Maschinenrichtlinie 2006/42/EG. Jeder Hersteller, der Maschinen auf dem EU-Markt bereitstellt, muss die Betriebs­anleitung gemäß den neuen Anforderungen an Zugänglichkeit und Aufbewahrungsdauer bereitstellen.",
  regLink: "Leitfaden zur Verordnung lesen",
  solTitle: "Eine digitale Produktseite über den gesamten Produkt­lebens­zyklus",
  solLead:
    "Vier Module laufen über denselben QR-Code und dieselbe Adresse. Sie beginnen mit den Modulen, die Sie benötigen, und erweitern schrittweise.",
  solAll: "Alle Lösungen",
  details: "Details",
  secTitle: "Auf die Anforderungen Ihrer Branche abgestimmt",
  secAll: "Alle Branchen",
  secPage: "Branchenseite",
  procEyebrow: "Unsere Arbeitsweise",
  procTitle: "Wir übernehmen die Einrichtung, Sie behalten die Kontrolle",
  procLead: "Ihr Team stellt lediglich die vorhandenen Unterlagen bereit und gibt die Inhalte frei.",
  step: "Schritt",
  process: [
    { title: "Dokumenten­analyse", text: "Wir sichten Ihre vorhandenen Anleitungen, CAD-Daten und Produktfotos und legen Umfang und Zeitplan gemeinsam fest." },
    { title: "Einrichtung und Übersetzung", text: "Die Anleitung wird gegliedert, übersetzt und auf Ihrer eigenen Subdomain eingerichtet." },
    { title: "Freigabe und Veröffent­lichung", text: "Ihr technisch Verantwortlicher gibt die Inhalte frei; die QR-Etiketten gehen in Produktion und Verpackung." },
    { title: "Verwaltung und Reporting", text: "Sie verwalten Revisionen im Panel und erhalten monatliche Nutzungs- und Störungsberichte." },
  ],
  prEyebrow: "Verlässlichkeit",
  prTitle: "Arbeits­prinzipien, die zu Ihren Unternehmens­prozessen passen",
  prLink: "Datensicherheit",
  principles: [
    {
      title: "Nichts wird ohne Ihre Freigabe veröffentlicht",
      text: "Übersetzungen, Revisionen und die Inhalte, auf die sich der Service­assistent stützt, werden von Ihrem technisch Verantwortlichen freigegeben.",
    },
    {
      title: "Ihre Daten und QR-Codes bleiben Ihre",
      text: "Es wird Ihre eigene Subdomain verwendet; alle Inhalte lassen sich jederzeit als statisches HTML und PDF exportieren.",
    },
    {
      title: "Hosting in der EU, anonyme Nutzung",
      text: "Von Endanwendern werden keine personenbezogenen Daten abgefragt. Das Hosting erfolgt auf europäischen Servern gemäß DSGVO und KVKK.",
    },
  ],
  pilotTitle: "Pilotprogramm für Erstkunden:",
  pilotText: "Für die ersten 5 Unternehmen gelten Pilotkonditionen für Einrichtung und Abonnement.",
  pilotLink: "Pakete ansehen",
};

const FR: typeof TR = {
  heroEyebrow: "Prêt pour le règlement Machines (UE) 2023/1230",
  heroTitle: "Notice d’instructions, service technique et présentation produit 3D dans un seul QR code permanent.",
  heroLead:
    "Mechadux met les notices des fabricants de machines et d’équipements à disposition sur le terrain : accessibles pendant 10 ans, multilingues et accompagnées d’une assistance de service qui cite ses sources. L’utilisateur final n’installe rien ; notre équipe se charge de la mise en place.",
  heroSecondary: "Découvrir les solutions",
  facts: [
    { k: "10 ans", v: "d’accès à la même adresse" },
    { k: "7+ langues", v: "selon la langue du téléphone" },
    { k: "UE", v: "hébergement dans des centres de données de l’UE" },
    { k: "Dans le navigateur", v: "s’ouvre sans application à installer" },
  ],
  regTitle: "Le nouveau règlement Machines accepte la notice numérique, sous conditions.",
  regText:
    "Le règlement (UE) 2023/1230 remplace la directive Machines 2006/42/CE. Tout fabricant qui met des machines à disposition sur le marché de l’UE doit fournir la notice d’instructions conformément aux nouvelles exigences d’accès et de durée de conservation.",
  regLink: "Lire le guide réglementaire",
  solTitle: "Une seule page produit numérique tout au long du cycle de vie",
  solLead:
    "Quatre modules fonctionnent sur le même QR code et la même adresse. Vous commencez avec les modules dont vous avez besoin et élargissez au fil du temps.",
  solAll: "Toutes les solutions",
  details: "Détails",
  secTitle: "Configuré selon les besoins de votre secteur",
  secAll: "Tous les secteurs",
  secPage: "Page sectorielle",
  procEyebrow: "Notre méthode",
  procTitle: "Nous assurons la mise en place, vous gardez le contrôle",
  procLead: "Votre équipe n’a qu’à transmettre les documents existants et approuver le contenu.",
  step: "Étape",
  process: [
    { title: "Analyse documentaire", text: "Nous examinons vos notices, fichiers CAO et photos produit existants, puis définissons ensemble le périmètre et le calendrier." },
    { title: "Mise en place et traduction", text: "La notice est structurée, traduite et configurée sur votre propre sous-domaine." },
    { title: "Approbation et publication", text: "Votre responsable technique approuve le contenu ; les étiquettes QR sont intégrées à la production et à l’emballage." },
    { title: "Gestion et reporting", text: "Vous gérez les révisions depuis le tableau de bord et recevez chaque mois des rapports d’utilisation et de pannes." },
  ],
  prEyebrow: "Garanties",
  prTitle: "Des principes de travail adaptés à vos processus d’entreprise",
  prLink: "Sécurité des données",
  principles: [
    {
      title: "Rien n’est publié sans votre approbation",
      text: "Les traductions, les révisions et le contenu sur lequel s’appuie l’assistant de service sont approuvés par votre responsable technique.",
    },
    {
      title: "Vos données et vos QR codes vous appartiennent",
      text: "Votre propre sous-domaine est utilisé ; l’ensemble du contenu peut être exporté à tout moment en HTML statique et en PDF.",
    },
    {
      title: "Hébergement dans l’UE, utilisation anonyme",
      text: "Aucune donnée personnelle n’est demandée à l’utilisateur final. Le contenu est hébergé sur des serveurs européens conformément au RGPD et à la KVKK.",
    },
  ],
  pilotTitle: "Programme pilote fondateur :",
  pilotText: "Des conditions pilotes s’appliquent à la mise en place et à l’abonnement pour les 5 premières entreprises.",
  pilotLink: "Voir les offres",
};

const IT: typeof TR = {
  heroEyebrow: "Pronti per il regolamento Macchine (UE) 2023/1230",
  heroTitle: "Istruzioni per l’uso, assistenza tecnica e presentazione 3D del prodotto in un unico QR code permanente.",
  heroLead:
    "Mechadux porta sul campo i manuali dei costruttori di macchine e attrezzature: accessibili per 10 anni, multilingue e con un supporto all’assistenza che cita le fonti. L’utente finale non installa nulla; la configurazione è a cura del nostro team.",
  heroSecondary: "Scoprite le soluzioni",
  facts: [
    { k: "10 anni", v: "di accesso allo stesso indirizzo" },
    { k: "7+ lingue", v: "in base alla lingua del telefono" },
    { k: "UE", v: "hosting in data center dell’UE" },
    { k: "Nel browser", v: "si apre senza installare app" },
  ],
  regTitle: "Il nuovo regolamento Macchine ammette le istruzioni digitali, a determinate condizioni.",
  regText:
    "Il regolamento (UE) 2023/1230 sostituisce la direttiva Macchine 2006/42/CE. Ogni fabbricante che mette a disposizione macchine sul mercato dell’UE deve fornire le istruzioni per l’uso secondo i nuovi requisiti di accesso e di conservazione.",
  regLink: "Leggete la guida al regolamento",
  solTitle: "Un’unica pagina prodotto digitale per l’intero ciclo di vita",
  solLead:
    "Quattro moduli funzionano sullo stesso QR code e sullo stesso indirizzo. Si parte dai moduli necessari e si amplia nel tempo.",
  solAll: "Tutte le soluzioni",
  details: "Dettagli",
  secTitle: "Configurato in base alle esigenze del vostro settore",
  secAll: "Tutti i settori",
  secPage: "Pagina di settore",
  procEyebrow: "Come lavoriamo",
  procTitle: "Alla configurazione pensiamo noi, il controllo resta a voi",
  procLead: "Al vostro team chiediamo solo di condividere la documentazione esistente e di approvare i contenuti.",
  step: "Fase",
  process: [
    { title: "Analisi della documentazione", text: "Esaminiamo manuali, file CAD e foto di prodotto esistenti e definiamo insieme perimetro e tempistiche." },
    { title: "Configurazione e traduzione", text: "Il manuale viene strutturato, tradotto e configurato sul vostro sottodominio." },
    { title: "Approvazione e pubblicazione", text: "Il vostro responsabile tecnico approva i contenuti; le etichette QR vengono inserite in produzione e nell’imballaggio." },
    { title: "Gestione e reportistica", text: "Gestite le revisioni dal pannello e ricevete ogni mese i report di utilizzo e dei guasti." },
  ],
  prEyebrow: "Garanzie",
  prTitle: "Principi di lavoro in linea con i vostri processi aziendali",
  prLink: "Sicurezza dei dati",
  principles: [
    {
      title: "Nulla viene pubblicato senza la vostra approvazione",
      text: "Traduzioni, revisioni e i contenuti su cui si basa l’assistente all’assistenza vengono approvati dal vostro responsabile tecnico.",
    },
    {
      title: "I vostri dati e i vostri QR code restano vostri",
      text: "Viene utilizzato il vostro sottodominio; tutti i contenuti possono essere esportati in qualsiasi momento come HTML statico e PDF.",
    },
    {
      title: "Hosting nell’UE, utilizzo anonimo",
      text: "All’utente finale non viene richiesto alcun dato personale. I contenuti sono ospitati su server europei in conformità al GDPR e alla KVKK.",
    },
  ],
  pilotTitle: "Programma pilota per i primi clienti:",
  pilotText: "Per le prime 5 aziende si applicano condizioni pilota su configurazione e abbonamento.",
  pilotLink: "Consultate i pacchetti",
};

const ES: typeof TR = {
  heroEyebrow: "Preparado para el Reglamento de Máquinas (UE) 2023/1230",
  heroTitle: "Manual de instrucciones, servicio técnico y presentación 3D del producto en un único código QR permanente.",
  heroLead:
    "Mechadux lleva al terreno los manuales de los fabricantes de maquinaria y equipos: accesibles durante 10 años, multilingües y con un soporte de servicio que cita sus fuentes. El usuario final no instala nada; nuestro equipo se encarga de la puesta en marcha.",
  heroSecondary: "Ver soluciones",
  facts: [
    { k: "10 años", v: "de acceso en la misma dirección" },
    { k: "7+ idiomas", v: "según el idioma del teléfono" },
    { k: "UE", v: "alojamiento en centros de datos de la UE" },
    { k: "En el navegador", v: "se abre sin instalar ninguna app" },
  ],
  regTitle: "El nuevo Reglamento de Máquinas admite las instrucciones digitales, con condiciones.",
  regText:
    "El Reglamento (UE) 2023/1230 sustituye a la Directiva de Máquinas 2006/42/CE. Todo fabricante que comercialice máquinas en el mercado de la UE debe facilitar las instrucciones de uso conforme a los nuevos requisitos de acceso y conservación.",
  regLink: "Leer la guía del reglamento",
  solTitle: "Una única página de producto digital durante todo el ciclo de vida",
  solLead:
    "Cuatro módulos funcionan sobre el mismo código QR y la misma dirección. Empiece con los módulos que necesite y amplíe con el tiempo.",
  solAll: "Todas las soluciones",
  details: "Detalles",
  secTitle: "Configurado según las necesidades de su sector",
  secAll: "Todos los sectores",
  secPage: "Página del sector",
  procEyebrow: "Cómo trabajamos",
  procTitle: "Nosotros nos encargamos de la puesta en marcha; usted mantiene el control",
  procLead: "Lo único que necesitamos de su equipo es que comparta la documentación existente y apruebe el contenido.",
  step: "Paso",
  process: [
    { title: "Análisis documental", text: "Revisamos sus manuales, archivos CAD y fotos de producto existentes y acordamos juntos el alcance y el calendario." },
    { title: "Puesta en marcha y traducción", text: "El manual se estructura, se traduce y se configura en su propio subdominio." },
    { title: "Aprobación y publicación", text: "Su responsable técnico aprueba el contenido; las etiquetas QR se incorporan a la producción y al embalaje." },
    { title: "Gestión e informes", text: "Gestiona las revisiones desde el panel y recibe informes mensuales de uso y de averías." },
  ],
  prEyebrow: "Garantías",
  prTitle: "Principios de trabajo adaptados a sus procesos corporativos",
  prLink: "Seguridad de datos",
  principles: [
    {
      title: "Nada se publica sin su aprobación",
      text: "Las traducciones, las revisiones y el contenido en el que se basa el asistente de servicio pasan por la aprobación de su responsable técnico.",
    },
    {
      title: "Sus datos y sus códigos QR siguen siendo suyos",
      text: "Se utiliza su propio subdominio; todo el contenido puede exportarse en cualquier momento como HTML estático y PDF.",
    },
    {
      title: "Alojamiento en la UE, uso anónimo",
      text: "No se solicitan datos personales al usuario final. El contenido se aloja en servidores europeos conforme al RGPD y la KVKK.",
    },
  ],
  pilotTitle: "Programa piloto fundador:",
  pilotText: "Para las 5 primeras empresas se aplican condiciones piloto en la puesta en marcha y la suscripción.",
  pilotLink: "Ver paquetes",
};

const T: Record<Locale, typeof TR> = { tr: TR, en: EN, de: DE, fr: FR, it: IT, es: ES };

export function HomeView({ locale: l }: { locale: Locale }) {
  const t = T[l];
  const reg = getRegulation(l);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }} />
      {/* Giriş */}
      <section className="bg-canvas">
        <Container className="grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:items-center lg:gap-16 lg:py-20">
          <HeroReveal className="min-w-0">
            <p className="eyebrow">{t.heroEyebrow}</p>
            <h1 className="mt-4 text-[34px] sm:text-[42px] xl:text-[46px]">
              {t.heroTitle}
            </h1>
            <p className="mt-6 max-w-[36rem] text-[17px] leading-relaxed text-fg-muted md:text-[18px]">
              {t.heroLead}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={path("contact", l)} size="lg">
                {UI[l].demo}
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </ButtonLink>
              <ButtonLink href={path("solutions", l)} variant="secondary" size="lg">
                {t.heroSecondary}
              </ButtonLink>
            </div>
            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
              {t.facts.map((f) => (
                <div key={f.k}>
                  <dt className="text-[20px] font-semibold text-fg">{f.k}</dt>
                  <dd className="mt-1 text-[14px] leading-snug text-fg-muted">{f.v}</dd>
                </div>
              ))}
            </dl>
          </HeroReveal>
          <div className="min-w-0 rounded-lg border border-line bg-surface">
            <Simulator locale={l} />
          </div>
        </Container>
      </section>

      {/* Mevzuat */}
      <section className="bg-ink text-white" aria-labelledby="regulation-heading">
        <Container className="grid gap-12 py-16 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-accent-bright">{REGULATION.effectiveLabel[l]}</p>
            <h2 id="regulation-heading" className="mt-3 text-[28px] sm:text-[34px]">
              {t.regTitle}
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-white/70">
              {t.regText}
            </p>
            <Link
              href={path("regulation", l)}
              className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-white hover:text-accent-bright"
            >
              {t.regLink}
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
          <ul className="divide-y divide-ink-line border-y border-ink-line lg:col-span-7">
            {reg.REQUIREMENTS.slice(0, 4).map((r) => (
              <li key={r.title} className="flex gap-4 py-5">
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-accent-bright" strokeWidth={1.5} />
                <div>
                  <p className="text-[16px] font-semibold">{r.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/65">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Çözümler */}
      <Section aria-labelledby="solutions-heading">
        <SectionHeader
          id="solutions-heading"
          eyebrow={UI[l].colSolutions}
          title={t.solTitle}
          lead={t.solLead}
          action={
            <ButtonLink href={path("solutions", l)} variant="secondary">
              {t.solAll}
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
          {getSolutions(l).map((s) => (
            <li key={s.id} className="bg-surface">
              <Link href={solutionHref(l, s)} className="group flex h-full flex-col p-7 transition-colors duration-200 hover:bg-canvas md:p-8">
                <s.Icon className="size-6 text-accent" strokeWidth={1.5} />
                <h3 className="mt-5 text-[21px]">{s.name}</h3>
                <p className="mt-2 flex-1 text-[15.5px] leading-relaxed text-fg-muted">{s.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[14.5px] font-semibold text-accent">
                  {t.details}
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Sektörler */}
      <Section tone="muted" aria-labelledby="industries-heading">
        <SectionHeader
          id="industries-heading"
          eyebrow={UI[l].colIndustries}
          title={t.secTitle}
          action={
            <ButtonLink href={path("industries", l)} variant="secondary">
              {t.secAll}
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {getSectors(l).map((s, i) => (
            <li key={s.slug} className={i < 2 ? "lg:col-span-3" : "sm:last:odd:col-span-2 lg:col-span-2"}>
              <Link
                href={sectorHref(l, s)}
                className="group flex h-full flex-col rounded-lg border border-line bg-surface p-6 transition-colors duration-200 hover:border-fg/30"
              >
                <s.Icon className="size-6 text-fg" strokeWidth={1.5} />
                <h3 className="mt-5 text-[18px]">{s.name}</h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-fg-muted">{s.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-accent">
                  {t.secPage}
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Süreç */}
      <Section aria-labelledby="process-heading">
        <SectionHeader
          id="process-heading"
          eyebrow={t.procEyebrow}
          title={t.procTitle}
          lead={t.procLead}
        />
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {t.process.map((p, i) => (
            <li key={p.title} className="border-t-2 border-fg pt-5">
              <p className="text-[14px] font-semibold text-fg-muted">{t.step} {i + 1}</p>
              <h3 className="mt-2 text-[19px]">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* İlkeler */}
      <Section tone="muted" aria-labelledby="principles-heading">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">{t.prEyebrow}</p>
            <h2 id="principles-heading" className="mt-3 text-[28px] sm:text-[34px]">
              {t.prTitle}
            </h2>
            <Link
              href={path("company", l, undefined, SECURITY_ANCHOR[l])}
              className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-accent hover:text-accent-hover"
            >
              {t.prLink}
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
          <ul className="divide-y divide-line border-y border-line lg:col-span-8">
            {t.principles.map((p, i) => ({ ...p, Icon: PRINCIPLE_ICONS[i] })).map((p) => (
              <li key={p.title} className="flex gap-5 py-7">
                <span className="grid size-11 shrink-0 place-items-center rounded-md border border-line bg-surface text-fg">
                  <p.Icon className="size-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="text-[19px]">{p.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-fg-muted">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Kurucu pilot notu */}
      <section className="border-t border-line bg-surface">
        <Container className="flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
          <p className="flex items-start gap-3 text-[15.5px] text-fg">
            <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={1.5} />
            <span>
              <strong className="font-semibold">{t.pilotTitle}</strong>{" "}
              <span className="text-fg-muted">{t.pilotText}</span>
            </span>
          </p>
          <Link href={path("packages", l)} className="inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-accent hover:text-accent-hover">
            {t.pilotLink}
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </Link>
        </Container>
      </section>

      <CtaBand locale={l} />
    </>
  );
}
