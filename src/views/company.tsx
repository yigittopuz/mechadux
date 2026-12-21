import { HardDriveDownload, ServerCog, UserCheck } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/cta-band";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import { SECURITY_ANCHOR } from "@/content/nav";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";
import { COMPANY } from "@/lib/site";

const SECURITY_ICONS = [UserCheck, HardDriveDownload, ServerCog];

const TR = {
  title: "Kurumsal",
  description: "Mechadux hakkında: çalışma ilkelerimiz, veri güvenliği yaklaşımımız ve şirket bilgilerimiz.",
  h1: "Sanayi üreticileri için dijital ürün dokümantasyonu",
  lead: "Mechadux; makine, ekipman ve dayanıklı tüketim ürünü üreten firmaların kullanım kılavuzlarını mevzuata uygun, çok dilli ve uzun ömürlü bir dijital yapıya taşır.",
  aboutEyebrow: "Hakkımızda",
  aboutTitle: "Neden Mechadux",
  // TODO: Kuruluş hikâyesi, ekip ve referanslar firma tarafından sağlanacak.
  storyPlaceholder:
    "[Kuruluş hikâyesi: şirketin kuruluş yılı, kurucuların sanayi ve yazılım deneyimi, Mechadux'un hangi ihtiyaçtan doğduğu. Bu alan firma tarafından doldurulacaktır.]",
  why: "2023/1230/AB Makine Yönetmeliği, kullanım talimatlarının dijital olarak sağlanmasına izin verirken bu talimatların en az 10 yıl erişilebilir kalmasını şart koşuyor. Mechadux, üreticilerin bu yükümlülüğü kendi kontrollerinden çıkmadan karşılaması için geliştirildi.",
  prEyebrow: "Çalışma ilkeleri",
  prTitle: "Nasıl çalışıyoruz",
  principles: [
    {
      title: "Somut sonuç",
      text: "Her kurulumu ölçülebilir bir hedefe bağlarız: mevzuat şartının karşılanması, servis çağrısı sayısı, satış süresi.",
    },
    {
      title: "Mühendislik dokümanına saygı",
      text: "Kılavuzunuz teknik bir belgedir. İçeriği yorumlamayız; yapılandırır, çevirir ve onayınızla yayınlarız.",
    },
    {
      title: "Uzun vadeli erişim",
      text: "Yönetmelik en az 10 yıllık erişim istiyor. Altyapımızı ve sözleşmelerimizi bu süreye göre kurgularız.",
    },
  ],
  secEyebrow: "Veri güvenliği",
  secTitle: "Kontrol sizde kalır: içerik, veri ve alan adı",
  secLead: "Kurumsal bilgi güvenliği ve satın alma süreçlerinde en sık sorulan üç konu.",
  security: [
    {
      title: "Müşteri onay kilidi",
      text: "Teknik sorumlunuz onaylamadan hiçbir çeviri, revizyon veya servis asistanı içeriği yayına alınmaz. Her değişiklik, onaylayan kişi ve tarihle kayıt altında tutulur.",
      spec: [
        ["Çeviriler", "Onaylı sürüm yayında"],
        ["Servis asistanı", "Yalnızca onaylı kılavuzdan"],
        ["Değişiklikler", "Revizyon kaydı ve onaylayan"],
      ],
    },
    {
      title: "Veri taşınabilirliği",
      text: "Kılavuzlar kendi alt alan adınızda (qr.firmaniz.com) yayınlanır. Dilediğiniz an tüm çok dilli içeriği statik HTML ve PDF paketi olarak kendi sunucunuza alabilirsiniz.",
      spec: [
        ["Alan adı", "qr.firmaniz.com"],
        ["Dışa aktarım", "Statik HTML ve PDF"],
        ["Bağımlılık", "Yok; QR kodlar sizde kalır"],
      ],
    },
    {
      title: "AB'de barındırma ve anonim kullanım",
      text: "Son kullanıcıdan ad, telefon veya kayıt istenmez. Platform, KVKK ve GDPR'a uygun Avrupa Birliği veri merkezlerinde barındırılır.",
      spec: [
        ["Barındırma", "AB veri merkezi"],
        ["Son kullanıcı", "Kayıt veya form yok"],
        ["Mevzuat", "KVKK ve GDPR"],
      ],
    },
  ],
  infoEyebrow: "Şirket bilgileri",
  infoTitle: "Resmî bilgiler",
  legalName: "Ticari ünvan",
  tax: "Vergi dairesi / no",
};

const EN: typeof TR = {
  title: "Company",
  description: "About Mechadux: our working principles, our approach to data security and our company details.",
  h1: "Digital product documentation for industrial manufacturers",
  lead: "Mechadux moves the instructions for use of machinery, equipment and durable goods manufacturers into a compliant, multilingual and long-lived digital structure.",
  aboutEyebrow: "About us",
  aboutTitle: "Why Mechadux",
  storyPlaceholder:
    "[Company story: year founded, the founders' industrial and software experience, and the need Mechadux grew out of. To be completed by the company.]",
  why: "The EU Machinery Regulation 2023/1230 allows instructions for use to be provided digitally, but requires them to remain accessible for at least 10 years. Mechadux was built so that manufacturers can meet this obligation without giving up control.",
  prEyebrow: "Working principles",
  prTitle: "How we work",
  principles: [
    {
      title: "Concrete results",
      text: "We tie every set-up to a measurable goal: meeting a regulatory requirement, the number of service calls, the length of the sales cycle.",
    },
    {
      title: "Respect for engineering documents",
      text: "Your manual is a technical document. We do not reinterpret its content; we structure it, translate it and publish it with your approval.",
    },
    {
      title: "Long-term access",
      text: "The Regulation requires at least 10 years of access. We design our infrastructure and contracts around that period.",
    },
  ],
  secEyebrow: "Data security",
  secTitle: "You stay in control: content, data and domain",
  secLead: "The three topics raised most often in corporate information security and procurement reviews.",
  security: [
    {
      title: "Customer approval lock",
      text: "No translation, revision or service assistant content is published until your responsible engineer approves it. Every change is recorded with the approver's name and date.",
      spec: [
        ["Translations", "Approved version live"],
        ["Service assistant", "Approved manual only"],
        ["Changes", "Revision log and approver"],
      ],
    },
    {
      title: "Data portability",
      text: "Manuals are published on your own subdomain (qr.yourcompany.com). You can take all multilingual content to your own server as a static HTML and PDF package at any time.",
      spec: [
        ["Domain", "qr.yourcompany.com"],
        ["Export", "Static HTML and PDF"],
        ["Lock-in", "None; QR codes stay yours"],
      ],
    },
    {
      title: "EU hosting and anonymous usage",
      text: "End users are never asked for a name, phone number or registration. The platform is hosted in European Union data centres in line with GDPR and KVKK.",
      spec: [
        ["Hosting", "EU data centre"],
        ["End users", "No registration or forms"],
        ["Regulations", "GDPR and KVKK"],
      ],
    },
  ],
  infoEyebrow: "Company details",
  infoTitle: "Official information",
  legalName: "Registered name",
  tax: "Tax office / number",
};

// TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
const DE: typeof TR = {
  title: "Unternehmen",
  description: "Über Mechadux: unsere Arbeits­prinzipien, unser Ansatz zur Datensicherheit und unsere Unternehmensangaben.",
  h1: "Digitale Produkt­dokumentation für Industrie­hersteller",
  lead: "Mechadux überführt die Betriebs­anleitungen von Herstellern von Maschinen, Anlagen und langlebigen Gebrauchsgütern in eine rechtskonforme, mehrsprachige und langlebige digitale Struktur.",
  aboutEyebrow: "Über uns",
  aboutTitle: "Warum Mechadux",
  storyPlaceholder:
    "[Unternehmensgeschichte: Gründungsjahr, Industrie- und Softwareerfahrung der Gründer und der Bedarf, aus dem Mechadux entstanden ist. Wird vom Unternehmen ergänzt.]",
  why: "Die Maschinen­verordnung (EU) 2023/1230 erlaubt die digitale Bereitstellung der Betriebs­anleitung, verlangt aber, dass sie mindestens 10 Jahre zugänglich bleibt. Mechadux wurde entwickelt, damit Hersteller diese Pflicht erfüllen können, ohne die Kontrolle abzugeben.",
  prEyebrow: "Arbeits­prinzipien",
  prTitle: "Wie wir arbeiten",
  principles: [
    {
      title: "Konkrete Ergebnisse",
      text: "Jede Einrichtung knüpfen wir an ein messbares Ziel: die Erfüllung einer regulatorischen Anforderung, die Zahl der Serviceanfragen, die Dauer des Vertriebszyklus.",
    },
    {
      title: "Respekt vor technischen Dokumenten",
      text: "Ihre Betriebs­anleitung ist ein technisches Dokument. Wir interpretieren ihren Inhalt nicht um; wir gliedern, übersetzen und veröffentlichen ihn mit Ihrer Freigabe.",
    },
    {
      title: "Langfristiger Zugang",
      text: "Die Verordnung verlangt mindestens 10 Jahre Zugänglichkeit. Unsere Infrastruktur und unsere Verträge sind auf diesen Zeitraum ausgelegt.",
    },
  ],
  secEyebrow: "Datensicherheit",
  secTitle: "Sie behalten die Kontrolle: Inhalte, Daten und Domain",
  secLead: "Die drei Themen, die in Prüfungen von Informationssicherheit und Einkauf am häufigsten zur Sprache kommen.",
  security: [
    {
      title: "Freigabesperre durch den Kunden",
      text: "Keine Übersetzung, Revision und kein Inhalt des Service­assistenten wird veröffentlicht, bevor Ihr technisch Verantwortlicher ihn freigibt. Jede Änderung wird mit Name der freigebenden Person und Datum protokolliert.",
      spec: [
        ["Übersetzungen", "Freigegebene Version online"],
        ["Service­assistent", "Nur aus freigegebener Anleitung"],
        ["Änderungen", "Revisionsprotokoll und Freigebender"],
      ],
    },
    {
      title: "Daten­portabilität",
      text: "Die Anleitungen werden auf Ihrer eigenen Subdomain (qr.ihrefirma.de) veröffentlicht. Sie können alle mehrsprachigen Inhalte jederzeit als statisches HTML- und PDF-Paket auf Ihren eigenen Server übernehmen.",
      spec: [
        ["Domain", "qr.ihrefirma.de"],
        ["Export", "Statisches HTML und PDF"],
        ["Anbieter­bindung", "Keine; die QR-Codes bleiben Ihre"],
      ],
    },
    {
      title: "Hosting in der EU und anonyme Nutzung",
      text: "Endanwender werden nie nach Namen, Telefonnummer oder Registrierung gefragt. Die Plattform wird in Rechenzentren der Europäischen Union gemäß DSGVO und KVKK gehostet.",
      spec: [
        ["Hosting", "EU-Rechenzentrum"],
        ["Endanwender", "Keine Registrierung, keine Formulare"],
        ["Vorschriften", "DSGVO und KVKK"],
      ],
    },
  ],
  infoEyebrow: "Unternehmensangaben",
  infoTitle: "Offizielle Angaben",
  legalName: "Firmenname",
  tax: "Finanzamt / Steuernummer",
};

const FR: typeof TR = {
  title: "Entreprise",
  description: "À propos de Mechadux : nos principes de travail, notre approche de la sécurité des données et nos informations légales.",
  h1: "Documentation produit numérique pour les fabricants industriels",
  lead: "Mechadux transpose les notices d’instructions des fabricants de machines, d’équipements et de biens durables dans une structure numérique conforme, multilingue et pérenne.",
  aboutEyebrow: "À propos",
  aboutTitle: "Pourquoi Mechadux",
  storyPlaceholder:
    "[Histoire de l’entreprise : année de création, expérience industrielle et logicielle des fondateurs, besoin à l’origine de Mechadux. À compléter par l’entreprise.]",
  why: "Le règlement Machines (UE) 2023/1230 autorise la fourniture de la notice d’instructions sous forme numérique, mais exige qu’elle reste accessible pendant au moins 10 ans. Mechadux a été conçu pour que les fabricants puissent remplir cette obligation sans perdre le contrôle.",
  prEyebrow: "Principes de travail",
  prTitle: "Notre façon de travailler",
  principles: [
    {
      title: "Des résultats concrets",
      text: "Nous associons chaque mise en place à un objectif mesurable : respect d’une exigence réglementaire, nombre d’appels au service, durée du cycle de vente.",
    },
    {
      title: "Respect des documents techniques",
      text: "Votre notice est un document technique. Nous n’en réinterprétons pas le contenu ; nous le structurons, le traduisons et le publions avec votre approbation.",
    },
    {
      title: "Un accès à long terme",
      text: "Le règlement exige au moins 10 ans d’accès. Nous concevons notre infrastructure et nos contrats en fonction de cette durée.",
    },
  ],
  secEyebrow: "Sécurité des données",
  secTitle: "Vous gardez le contrôle : contenu, données et domaine",
  secLead: "Les trois sujets les plus souvent abordés lors des évaluations de sécurité de l’information et des achats.",
  security: [
    {
      title: "Verrou d’approbation client",
      text: "Aucune traduction, révision ou contenu de l’assistant de service n’est publié sans l’approbation de votre responsable technique. Chaque modification est enregistrée avec le nom de l’approbateur et la date.",
      spec: [
        ["Traductions", "Version approuvée en ligne"],
        ["Assistant de service", "Notice approuvée uniquement"],
        ["Modifications", "Journal des révisions et approbateur"],
      ],
    },
    {
      title: "Portabilité des données",
      text: "Les notices sont publiées sur votre propre sous-domaine (qr.votreentreprise.fr). Vous pouvez à tout moment récupérer l’ensemble du contenu multilingue sur votre propre serveur sous forme de paquet HTML statique et PDF.",
      spec: [
        ["Domaine", "qr.votreentreprise.fr"],
        ["Export", "HTML statique et PDF"],
        ["Dépendance", "Aucune ; les QR codes vous appartiennent"],
      ],
    },
    {
      title: "Hébergement dans l’UE et utilisation anonyme",
      text: "L’utilisateur final n’a jamais à fournir de nom, de numéro de téléphone ni à s’inscrire. La plateforme est hébergée dans des centres de données de l’Union européenne conformément au RGPD et à la KVKK.",
      spec: [
        ["Hébergement", "Centre de données UE"],
        ["Utilisateurs finaux", "Ni inscription ni formulaire"],
        ["Réglementation", "RGPD et KVKK"],
      ],
    },
  ],
  infoEyebrow: "Informations sur l’entreprise",
  infoTitle: "Informations légales",
  legalName: "Raison sociale",
  tax: "Centre des impôts / numéro fiscal",
};

const IT: typeof TR = {
  title: "Azienda",
  description: "Chi è Mechadux: i nostri principi di lavoro, il nostro approccio alla sicurezza dei dati e i dati societari.",
  h1: "Documentazione digitale di prodotto per i costruttori industriali",
  lead: "Mechadux trasferisce le istruzioni per l’uso dei costruttori di macchine, attrezzature e beni durevoli in una struttura digitale conforme, multilingue e duratura.",
  aboutEyebrow: "Chi siamo",
  aboutTitle: "Perché Mechadux",
  storyPlaceholder:
    "[Storia dell’azienda: anno di fondazione, esperienza industriale e software dei fondatori, esigenza da cui è nato Mechadux. Da completare a cura dell’azienda.]",
  why: "Il regolamento Macchine (UE) 2023/1230 consente di fornire le istruzioni per l’uso in formato digitale, ma richiede che restino accessibili per almeno 10 anni. Mechadux è stato sviluppato perché i fabbricanti possano adempiere a questo obbligo senza rinunciare al controllo.",
  prEyebrow: "Principi di lavoro",
  prTitle: "Come lavoriamo",
  principles: [
    {
      title: "Risultati concreti",
      text: "Colleghiamo ogni configurazione a un obiettivo misurabile: il rispetto di un requisito normativo, il numero di chiamate all’assistenza, la durata del ciclo di vendita.",
    },
    {
      title: "Rispetto per la documentazione tecnica",
      text: "Il vostro manuale è un documento tecnico. Non ne reinterpretiamo il contenuto: lo strutturiamo, lo traduciamo e lo pubblichiamo con la vostra approvazione.",
    },
    {
      title: "Accesso a lungo termine",
      text: "Il regolamento richiede almeno 10 anni di accesso. Progettiamo infrastruttura e contratti in funzione di questo periodo.",
    },
  ],
  secEyebrow: "Sicurezza dei dati",
  secTitle: "Il controllo resta a voi: contenuti, dati e dominio",
  secLead: "I tre temi sollevati più spesso nelle verifiche di sicurezza delle informazioni e negli acquisti aziendali.",
  security: [
    {
      title: "Blocco di approvazione del cliente",
      text: "Nessuna traduzione, revisione o contenuto dell’assistente all’assistenza viene pubblicato senza l’approvazione del vostro responsabile tecnico. Ogni modifica viene registrata con il nome di chi l’ha approvata e la data.",
      spec: [
        ["Traduzioni", "Online la versione approvata"],
        ["Assistente all’assistenza", "Solo dal manuale approvato"],
        ["Modifiche", "Registro revisioni e approvatore"],
      ],
    },
    {
      title: "Portabilità dei dati",
      text: "I manuali vengono pubblicati sul vostro sottodominio (qr.vostraazienda.it). In qualsiasi momento potete trasferire tutti i contenuti multilingue sul vostro server come pacchetto HTML statico e PDF.",
      spec: [
        ["Dominio", "qr.vostraazienda.it"],
        ["Esportazione", "HTML statico e PDF"],
        ["Vincoli", "Nessuno; i QR code restano vostri"],
      ],
    },
    {
      title: "Hosting nell’UE e utilizzo anonimo",
      text: "All’utente finale non vengono mai chiesti nome, numero di telefono o registrazione. La piattaforma è ospitata in data center dell’Unione europea in conformità al GDPR e alla KVKK.",
      spec: [
        ["Hosting", "Data center UE"],
        ["Utenti finali", "Nessuna registrazione o modulo"],
        ["Normative", "GDPR e KVKK"],
      ],
    },
  ],
  infoEyebrow: "Dati societari",
  infoTitle: "Informazioni ufficiali",
  legalName: "Ragione sociale",
  tax: "Ufficio delle imposte / codice fiscale",
};

const ES: typeof TR = {
  title: "Empresa",
  description: "Sobre Mechadux: nuestros principios de trabajo, nuestro enfoque de la seguridad de datos y los datos de la empresa.",
  h1: "Documentación digital de producto para fabricantes industriales",
  lead: "Mechadux traslada los manuales de instrucciones de los fabricantes de maquinaria, equipos y bienes duraderos a una estructura digital conforme, multilingüe y duradera.",
  aboutEyebrow: "Quiénes somos",
  aboutTitle: "Por qué Mechadux",
  storyPlaceholder:
    "[Historia de la empresa: año de fundación, experiencia industrial y de software de los fundadores y la necesidad de la que surgió Mechadux. A completar por la empresa.]",
  why: "El Reglamento de Máquinas (UE) 2023/1230 permite facilitar las instrucciones de uso en formato digital, pero exige que permanezcan accesibles durante al menos 10 años. Mechadux se desarrolló para que los fabricantes puedan cumplir esta obligación sin ceder el control.",
  prEyebrow: "Principios de trabajo",
  prTitle: "Cómo trabajamos",
  principles: [
    {
      title: "Resultados concretos",
      text: "Vinculamos cada puesta en marcha a un objetivo medible: el cumplimiento de un requisito normativo, el número de llamadas al servicio técnico, la duración del ciclo de venta.",
    },
    {
      title: "Respeto por la documentación técnica",
      text: "Su manual es un documento técnico. No reinterpretamos su contenido; lo estructuramos, lo traducimos y lo publicamos con su aprobación.",
    },
    {
      title: "Acceso a largo plazo",
      text: "El Reglamento exige al menos 10 años de acceso. Diseñamos nuestra infraestructura y nuestros contratos en función de ese plazo.",
    },
  ],
  secEyebrow: "Seguridad de datos",
  secTitle: "Usted mantiene el control: contenido, datos y dominio",
  secLead: "Los tres temas que surgen con más frecuencia en las revisiones de seguridad de la información y de compras.",
  security: [
    {
      title: "Bloqueo de aprobación del cliente",
      text: "Ninguna traducción, revisión ni contenido del asistente de servicio se publica sin la aprobación de su responsable técnico. Cada cambio queda registrado con el nombre de quien lo aprobó y la fecha.",
      spec: [
        ["Traducciones", "Versión aprobada publicada"],
        ["Asistente de servicio", "Solo desde el manual aprobado"],
        ["Cambios", "Registro de revisiones y aprobador"],
      ],
    },
    {
      title: "Portabilidad de datos",
      text: "Los manuales se publican en su propio subdominio (qr.suempresa.es). En cualquier momento puede llevar todo el contenido multilingüe a su propio servidor como paquete de HTML estático y PDF.",
      spec: [
        ["Dominio", "qr.suempresa.es"],
        ["Exportación", "HTML estático y PDF"],
        ["Dependencia", "Ninguna; los códigos QR son suyos"],
      ],
    },
    {
      title: "Alojamiento en la UE y uso anónimo",
      text: "Nunca se pide al usuario final su nombre, teléfono ni un registro. La plataforma se aloja en centros de datos de la Unión Europea conforme al RGPD y la KVKK.",
      spec: [
        ["Alojamiento", "Centro de datos en la UE"],
        ["Usuarios finales", "Sin registro ni formularios"],
        ["Normativa", "RGPD y KVKK"],
      ],
    },
  ],
  infoEyebrow: "Datos de la empresa",
  infoTitle: "Información oficial",
  legalName: "Razón social",
  tax: "Delegación de Hacienda / NIF",
};

const T: Record<Locale, typeof TR> = { tr: TR, en: EN, de: DE, fr: FR, it: IT, es: ES };

export const companyMetadata = (l: Locale): Metadata =>
  pageMetadata(l, "company", { title: T[l].title, description: T[l].description });

export function CompanyView({ locale: l }: { locale: Locale }) {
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

      <Section aria-labelledby="about">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="about" eyebrow={t.aboutEyebrow} title={t.aboutTitle} />
          </div>
          <div className="space-y-5 text-[17px] leading-relaxed text-fg-muted lg:col-span-8">
            <p className="rounded-md border border-dashed border-line bg-canvas p-5 text-[15px]">
              {t.storyPlaceholder}
            </p>
            <p>
              {t.why}
            </p>
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="principles">
        <SectionHeader id="principles" eyebrow={t.prEyebrow} title={t.prTitle} />
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {t.principles.map((p) => (
            <li key={p.title} className="border-t-2 border-fg pt-5">
              <h3 className="text-[20px]">{p.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-fg-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id={SECURITY_ANCHOR[l]} aria-labelledby="security">
        <SectionHeader
          id="security"
          eyebrow={t.secEyebrow}
          title={t.secTitle}
          lead={t.secLead}
        />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {t.security.map((s, i) => ({ ...s, Icon: SECURITY_ICONS[i] })).map((s) => (
            <li key={s.title} className="flex flex-col rounded-lg border border-line bg-surface">
              <div className="flex-1 p-7">
                <s.Icon className="size-6 text-accent" strokeWidth={1.5} />
                <h3 className="mt-5 text-[20px]">{s.title}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-fg-muted">{s.text}</p>
              </div>
              <dl className="border-t border-line">
                {s.spec.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-line px-7 py-3 text-[14px] last:border-b-0">
                    <dt className="text-fg-muted">{k}</dt>
                    <dd className="text-right font-medium text-fg">{v}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted" aria-labelledby="company-info">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="company-info" eyebrow={t.infoEyebrow} title={t.infoTitle} />
          </div>
          <dl className="divide-y divide-line rounded-lg border border-line bg-surface lg:col-span-8">
            {[
              [t.legalName, COMPANY.legalName],
              [UI[l].address, COMPANY.address],
              ["MERSİS", COMPANY.mersis],
              [t.tax, COMPANY.taxOffice],
              [UI[l].phone, COMPANY.phone],
              [UI[l].email, COMPANY.email],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-1 px-6 py-4 sm:grid-cols-3">
                <dt className="text-[14.5px] text-fg-muted">{k}</dt>
                <dd className="text-[15.5px] text-fg sm:col-span-2">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <CtaBand locale={l} />
    </>
  );
}
