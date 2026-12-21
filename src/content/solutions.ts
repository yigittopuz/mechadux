import { BookOpen, Box, ChartColumn, MessagesSquare, type LucideIcon } from "lucide-react";
import { path, type Locale } from "@/i18n/config";

export type SolutionKey = "guide" | "assistant" | "3d" | "analytics";

type SolutionText = { id: string; name: string; summary: string; description: string; points: string[] };

export type Solution = SolutionText & { key: SolutionKey; Icon: LucideIcon };

// TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
const DATA: ({ key: SolutionKey; Icon: LucideIcon } & Record<Locale, SolutionText>)[] = [
  {
    key: "guide",
    Icon: BookOpen,
    tr: {
      id: "dijital-kilavuz",
      name: "Dijital Kullanım Kılavuzu",
      summary: "2023/1230/AB şartlarına göre yapılandırılmış, kalıcı QR ile erişilen çok dilli kılavuz.",
      description:
        "Kılavuzunuz, ürün üzerindeki tek bir QR kod ile telefon diline göre açılır. Adres sabittir; kurumsal siteniz yenilense de etiketteki kod çalışmaya devam eder.",
      points: [
        "Kendi alt alan adınızda kalıcı adres (qr.firmaniz.com)",
        "Telefon diline göre otomatik dil seçimi: TR, DE, EN, FR, IT, ES, AR ve onaylı ek diller",
        "Arapça gibi sağdan sola yazılan dillerde aynalanmış sayfa düzeni",
        "Revizyon geçmişi; sahada her zaman yürürlükteki sürüm görüntülenir",
        "İndirilebilir ve yazdırılabilir PDF, talep halinde basılı kopya akışı",
        "Baskıya hazır güvenlik bilgileri föyü",
      ],
    },
    en: {
      id: "digital-manual",
      name: "Digital Instructions for Use",
      summary: "A multilingual manual structured around the 2023/1230/EU requirements and accessed through a permanent QR code.",
      description:
        "Your manual opens in the phone's language from a single QR code on the product. The address never changes; even if your corporate website is rebuilt, the code on the label keeps working.",
      points: [
        "Permanent address on your own subdomain (qr.yourcompany.com)",
        "Automatic language selection: TR, DE, EN, FR, IT, ES, AR and additional approved languages",
        "Mirrored page layout for right-to-left languages such as Arabic",
        "Revision history; the field always sees the version in force",
        "Downloadable and printable PDF, with a paper-copy request flow",
        "Print-ready safety information sheet",
      ],
    },
    de: {
      id: "digitale-betriebsanleitung",
      name: "Digitale Betriebs­anleitung",
      summary: "Eine mehrsprachige Anleitung, strukturiert nach den Anforderungen der Verordnung (EU) 2023/1230 und über einen dauerhaften QR-Code abrufbar.",
      description:
        "Ihre Anleitung öffnet sich über einen einzigen QR-Code am Produkt in der Sprache des Smartphones. Die Adresse bleibt unverändert; auch nach einem Relaunch Ihrer Unternehmenswebsite funktioniert der Code auf dem Etikett weiter.",
      points: [
        "Dauerhafte Adresse auf Ihrer eigenen Subdomain (qr.ihrefirma.de)",
        "Automatische Sprachwahl: TR, DE, EN, FR, IT, ES, AR und weitere freigegebene Sprachen",
        "Gespiegeltes Seitenlayout für rechtsläufige Sprachen wie Arabisch",
        "Revisionsverlauf; im Feld ist stets die gültige Fassung sichtbar",
        "Herunterladbares und druckbares PDF, mit Ablauf für Papierfassungen auf Anfrage",
        "Druckfertiges Sicherheitsinformationsblatt",
      ],
    },
    fr: {
      id: "notice-numerique",
      name: "Notice d’instructions numérique",
      summary: "Une notice multilingue structurée selon les exigences du règlement (UE) 2023/1230 et accessible par un QR code permanent.",
      description:
        "Votre notice s’ouvre dans la langue du téléphone à partir d’un seul QR code apposé sur le produit. L’adresse ne change pas ; même après la refonte de votre site d’entreprise, le code de l’étiquette continue de fonctionner.",
      points: [
        "Adresse permanente sur votre propre sous-domaine (qr.votreentreprise.fr)",
        "Sélection automatique de la langue : TR, DE, EN, FR, IT, ES, AR et autres langues validées",
        "Mise en page en miroir pour les langues s’écrivant de droite à gauche, comme l’arabe",
        "Historique des révisions ; le terrain voit toujours la version en vigueur",
        "PDF téléchargeable et imprimable, avec procédure de demande de version papier",
        "Fiche d’informations de sécurité prête à imprimer",
      ],
    },
    it: {
      id: "istruzioni-digitali",
      name: "Istruzioni per l’uso digitali",
      summary: "Un manuale multilingue strutturato secondo i requisiti del regolamento (UE) 2023/1230 e accessibile tramite un QR code permanente.",
      description:
        "Il manuale si apre nella lingua del telefono da un unico QR code sul prodotto. L’indirizzo non cambia; anche se il sito aziendale viene rifatto, il codice sull’etichetta continua a funzionare.",
      points: [
        "Indirizzo permanente sul vostro sottodominio (qr.vostraazienda.it)",
        "Selezione automatica della lingua: TR, DE, EN, FR, IT, ES, AR e altre lingue approvate",
        "Impaginazione speculare per le lingue scritte da destra a sinistra, come l’arabo",
        "Cronologia delle revisioni; in campo è sempre visibile la versione in vigore",
        "PDF scaricabile e stampabile, con gestione delle richieste di copia cartacea",
        "Scheda informativa sulla sicurezza pronta per la stampa",
      ],
    },
    es: {
      id: "instrucciones-digitales",
      name: "Instrucciones digitales",
      summary: "Un manual multilingüe estructurado según los requisitos del Reglamento (UE) 2023/1230 y accesible mediante un código QR permanente.",
      description:
        "Su manual se abre en el idioma del teléfono desde un único código QR en el producto. La dirección no cambia; aunque renueve su web corporativa, el código de la etiqueta sigue funcionando.",
      points: [
        "Dirección permanente en su propio subdominio (qr.suempresa.es)",
        "Selección automática de idioma: TR, DE, EN, FR, IT, ES, AR y otros idiomas aprobados",
        "Maquetación en espejo para idiomas que se escriben de derecha a izquierda, como el árabe",
        "Historial de revisiones; en planta siempre se ve la versión vigente",
        "PDF descargable e imprimible, con flujo de solicitud de copia en papel",
        "Hoja de información de seguridad lista para imprimir",
      ],
    },
  },
  {
    key: "assistant",
    Icon: MessagesSquare,
    tr: {
      id: "servis-asistani",
      name: "Kaynaklı Servis Asistanı",
      summary: "Yalnızca onaylı kılavuzunuzdan, sayfa atfıyla yanıt veren yapay zekâ destekli servis asistanı.",
      description:
        "Operatörün sorusu kılavuzdaki ilgili bölüme dayanarak yanıtlanır ve kaynak sayfa gösterilir. Kılavuzda karşılığı olmayan sorular yanıtlanmaz; servis ekibinize Türkçe özetle aktarılır.",
      points: [
        "Her yanıtta kaynak sayfa ve bölüm numarası",
        "Operatör kendi dilinde sorar, yanıt aynı dilde gelir: TR, DE, EN, FR, IT, ES, AR",
        "Kılavuz dışı yanıt üretmez; güvenlik uyarılarını öne çıkarır",
        "Çözülemeyen talepler Türkçe özetle servis ekibine iletilir",
        "Fotoğraftan arıza ve parça tanıma (AI Servis Pro)",
      ],
    },
    en: {
      id: "service-assistant",
      name: "Source-Cited Service Assistant",
      summary: "An AI-supported service assistant that answers only from your approved manual, citing the page.",
      description:
        "The operator's question is answered from the relevant section of the manual, and the source page is shown. Questions with no answer in the manual are not answered; they are forwarded to your service team with a summary.",
      points: [
        "Source page and section number with every answer",
        "Operators ask in their own language and get the answer in it: TR, DE, EN, FR, IT, ES, AR",
        "No answers outside the manual; safety warnings are highlighted",
        "Unresolved requests are forwarded to your service team with a summary",
        "Fault and part recognition from photos (AI Service Pro)",
      ],
    },
    de: {
      id: "serviceassistent",
      name: "Service­assistent mit Quellenangabe",
      summary: "Ein KI-gestützter Service­assistent, der ausschließlich auf Grundlage Ihrer freigegebenen Anleitung antwortet und die Seite angibt.",
      description:
        "Die Frage des Bedieners wird anhand des betreffenden Abschnitts der Anleitung beantwortet, die Quellseite wird angezeigt. Fragen, zu denen die Anleitung keine Antwort enthält, werden nicht beantwortet, sondern mit einer Zusammenfassung an Ihr Serviceteam weitergeleitet.",
      points: [
        "Quellseite und Abschnittsnummer zu jeder Antwort",
        "Bediener fragen in ihrer Sprache und erhalten die Antwort in derselben Sprache: TR, DE, EN, FR, IT, ES, AR",
        "Keine Antworten außerhalb der Anleitung; Sicherheitshinweise werden hervorgehoben",
        "Ungelöste Anfragen gehen mit einer Zusammenfassung an Ihr Serviceteam",
        "Fehler- und Teileerkennung per Foto (AI Service Pro)",
      ],
    },
    fr: {
      id: "assistant-sav",
      name: "Assistant SAV avec sources",
      summary: "Un assistant SAV fondé sur l’IA qui répond uniquement à partir de votre notice validée, en citant la page.",
      description:
        "La question de l’opérateur reçoit une réponse fondée sur la section concernée de la notice, et la page source est affichée. Les questions sans réponse dans la notice ne sont pas traitées ; elles sont transmises à votre SAV avec un résumé.",
      points: [
        "Page source et numéro de section pour chaque réponse",
        "L’opérateur pose sa question dans sa langue et reçoit la réponse dans cette même langue : TR, DE, EN, FR, IT, ES, AR",
        "Aucune réponse hors de la notice ; les avertissements de sécurité sont mis en évidence",
        "Les demandes non résolues sont transmises à votre SAV avec un résumé",
        "Reconnaissance des pannes et des pièces à partir de photos (AI Service Pro)",
      ],
    },
    it: {
      id: "assistente-assistenza",
      name: "Assistente di servizio con fonti",
      summary: "Un assistente di servizio basato sull’IA che risponde solo a partire dal vostro manuale approvato, citando la pagina.",
      description:
        "La domanda dell’operatore riceve una risposta basata sulla sezione pertinente del manuale, con l’indicazione della pagina di origine. Le domande che non trovano risposta nel manuale non vengono evase, ma inoltrate al vostro servizio assistenza con un riepilogo.",
      points: [
        "Pagina di origine e numero di sezione per ogni risposta",
        "L’operatore chiede nella propria lingua e riceve la risposta nella stessa lingua: TR, DE, EN, FR, IT, ES, AR",
        "Nessuna risposta al di fuori del manuale; le avvertenze di sicurezza sono messe in evidenza",
        "Le richieste non risolte vengono inoltrate al vostro servizio assistenza con un riepilogo",
        "Riconoscimento di guasti e ricambi da foto (AI Service Pro)",
      ],
    },
    es: {
      id: "asistente-servicio",
      name: "Asistente de servicio con fuentes",
      summary: "Un asistente de servicio técnico basado en IA que responde solo a partir de su manual aprobado, citando la página.",
      description:
        "La pregunta del operario se responde a partir de la sección correspondiente del manual y se muestra la página de origen. Las preguntas sin respuesta en el manual no se contestan; se trasladan a su servicio técnico con un resumen.",
      points: [
        "Página de origen y número de sección en cada respuesta",
        "El operario pregunta en su idioma y recibe la respuesta en ese mismo idioma: TR, DE, EN, FR, IT, ES, AR",
        "Sin respuestas ajenas al manual; las advertencias de seguridad se destacan",
        "Las solicitudes no resueltas se trasladan a su servicio técnico con un resumen",
        "Reconocimiento de averías y piezas a partir de fotos (AI Service Pro)",
      ],
    },
  },
  {
    key: "3d",
    Icon: Box,
    tr: {
      id: "3d-webar",
      name: "3D Parça Seçici ve WebAR",
      summary: "3D model üzerinde parçaya dokunarak doğru parça numarası; uygulama gerektirmeyen 1:1 artırılmış gerçeklik.",
      description:
        "Teknisyen 3D modelde ilgili parçaya dokunur, parça numarası ve stok bilgisiyle talep açar. Satış tarafında müşteri ürünü kendi mekânında gerçek ölçüsünde görür.",
      points: [
        "Parça numarası, stok durumu ve talep akışı",
        "Tarayıcıda çalışan 1:1 WebAR; uygulama indirilmez",
        "CAD dosyası veya ürün fotoğraflarından model hazırlığı",
        "Bayiler için paylaşılabilir ürün linki",
      ],
    },
    en: {
      id: "3d-webar",
      name: "3D Part Selector and WebAR",
      summary: "Tap a part on the 3D model to get the correct part number; 1:1 augmented reality with no app required.",
      description:
        "The technician taps the part on the 3D model and opens a request with the part number and stock status. On the sales side, the customer sees the product at true scale in their own space.",
      points: [
        "Part number, stock status and request flow",
        "1:1 WebAR in the browser; nothing to install",
        "Models prepared from CAD files or product photos",
        "Shareable product links for dealers",
      ],
    },
    de: {
      id: "3d-webar",
      name: "3D-Teileauswahl und WebAR",
      summary: "Teil am 3D-Modell antippen und die richtige Teilenummer erhalten; Augmented Reality im Maßstab 1:1 ohne App.",
      description:
        "Der Techniker tippt am 3D-Modell auf das betreffende Teil und eröffnet eine Anfrage mit Teilenummer und Lagerbestand. Im Vertrieb sieht der Kunde das Produkt in Originalgröße in seiner eigenen Umgebung.",
      points: [
        "Teilenummer, Lagerbestand und Anfrageablauf",
        "WebAR im Maßstab 1:1 im Browser; keine Installation nötig",
        "Modelle aus CAD-Dateien oder Produktfotos",
        "Teilbare Produktlinks für Händler",
      ],
    },
    fr: {
      id: "3d-webar",
      name: "Sélecteur de pièces 3D et WebAR",
      summary: "Touchez une pièce sur le modèle 3D pour obtenir la bonne référence ; réalité augmentée à l’échelle 1:1, sans application.",
      description:
        "Le technicien touche la pièce concernée sur le modèle 3D et ouvre une demande avec la référence et l’état du stock. Côté vente, le client voit le produit en taille réelle dans son propre espace.",
      points: [
        "Référence de pièce, état du stock et procédure de demande",
        "WebAR à l’échelle 1:1 dans le navigateur ; rien à installer",
        "Modèles réalisés à partir de fichiers CAO ou de photos produit",
        "Liens produit partageables pour les revendeurs",
      ],
    },
    it: {
      id: "3d-webar",
      name: "Selettore ricambi 3D e WebAR",
      summary: "Toccate un componente sul modello 3D per ottenere il codice ricambio corretto; realtà aumentata in scala 1:1 senza app.",
      description:
        "Il tecnico tocca il componente sul modello 3D e apre una richiesta con codice ricambio e disponibilità a magazzino. Sul fronte vendite, il cliente vede il prodotto a grandezza reale nel proprio ambiente.",
      points: [
        "Codice ricambio, disponibilità a magazzino e flusso di richiesta",
        "WebAR in scala 1:1 nel browser; nulla da installare",
        "Modelli realizzati da file CAD o foto di prodotto",
        "Link di prodotto condivisibili per i rivenditori",
      ],
    },
    es: {
      id: "3d-webar",
      name: "Selector de piezas 3D y WebAR",
      summary: "Toque una pieza en el modelo 3D para obtener la referencia correcta; realidad aumentada a escala 1:1 sin aplicación.",
      description:
        "El técnico toca la pieza en el modelo 3D y abre una solicitud con la referencia y el estado del stock. En ventas, el cliente ve el producto a tamaño real en su propio espacio.",
      points: [
        "Referencia de pieza, estado del stock y flujo de solicitud",
        "WebAR a escala 1:1 en el navegador; sin instalaciones",
        "Modelos a partir de archivos CAD o fotos del producto",
        "Enlaces de producto para compartir con distribuidores",
      ],
    },
  },
  {
    key: "analytics",
    Icon: ChartColumn,
    tr: {
      id: "saha-analitigi",
      name: "Saha Analitiği ve Raporlama",
      summary: "Hangi ürün, hangi ülkede, hangi bölüm için açılıyor: anonim kullanım verisiyle ürün ve servis kararları.",
      description:
        "Son kullanıcıdan kişisel veri istenmez. Toplanan anonim kullanım verisi, Ar-Ge ve servis planlaması için aylık rapora dönüştürülür.",
      points: [
        "Ülke, dil ve bölüm bazında kullanım dağılımı",
        "Aylık arıza ve soru dağılımı raporu",
        "AR'da ürünü inceleyen potansiyel müşteri bildirimi",
        "Yönetim için özet karne",
      ],
    },
    en: {
      id: "field-analytics",
      name: "Field Analytics and Reporting",
      summary: "Which product is opened, in which country, for which section: product and service decisions from anonymous usage data.",
      description:
        "No personal data is requested from end users. Anonymous usage data is turned into a monthly report for R&D and service planning.",
      points: [
        "Usage by country, language and manual section",
        "Monthly fault and question distribution report",
        "Lead alerts when a prospect views the product in AR",
        "Executive summary scorecard",
      ],
    },
    de: {
      id: "feldanalyse",
      name: "Feldanalyse und Berichte",
      summary: "Welches Produkt in welchem Land für welchen Abschnitt aufgerufen wird: Produkt- und Serviceentscheidungen auf Basis anonymer Nutzungsdaten.",
      description:
        "Von Endnutzern werden keine personenbezogenen Daten abgefragt. Die anonymen Nutzungsdaten fließen in einen monatlichen Bericht für Entwicklung und Serviceplanung.",
      points: [
        "Nutzung nach Land, Sprache und Abschnitt der Anleitung",
        "Monatlicher Bericht zur Fehler- und Fragenverteilung",
        "Benachrichtigung, wenn ein Interessent das Produkt in AR ansieht",
        "Management-Kennzahlenübersicht",
      ],
    },
    fr: {
      id: "analyse-terrain",
      name: "Analyse terrain et reporting",
      summary: "Quel produit est consulté, dans quel pays, pour quelle section : des décisions produit et SAV fondées sur des données d’utilisation anonymes.",
      description:
        "Aucune donnée personnelle n’est demandée aux utilisateurs finaux. Les données d’utilisation anonymes alimentent un rapport mensuel pour la R&D et la planification du SAV.",
      points: [
        "Utilisation par pays, langue et section de la notice",
        "Rapport mensuel de répartition des pannes et des questions",
        "Alerte lorsqu’un prospect consulte le produit en réalité augmentée",
        "Tableau de bord de synthèse pour la direction",
      ],
    },
    it: {
      id: "analisi-sul-campo",
      name: "Analisi sul campo e reportistica",
      summary: "Quale prodotto viene consultato, in quale paese, per quale sezione: decisioni su prodotto e assistenza basate su dati di utilizzo anonimi.",
      description:
        "Agli utenti finali non vengono richiesti dati personali. I dati di utilizzo anonimi confluiscono in un report mensile per R&S e pianificazione dell’assistenza.",
      points: [
        "Utilizzo per paese, lingua e sezione del manuale",
        "Report mensile sulla distribuzione di guasti e domande",
        "Notifica quando un potenziale cliente visualizza il prodotto in AR",
        "Scheda di sintesi per la direzione",
      ],
    },
    es: {
      id: "analitica-de-campo",
      name: "Analítica de campo e informes",
      summary: "Qué producto se consulta, en qué país y para qué sección: decisiones de producto y servicio basadas en datos de uso anónimos.",
      description:
        "No se solicitan datos personales a los usuarios finales. Los datos de uso anónimos se convierten en un informe mensual para I+D y la planificación del servicio técnico.",
      points: [
        "Uso por país, idioma y sección del manual",
        "Informe mensual de distribución de averías y consultas",
        "Aviso cuando un cliente potencial ve el producto en RA",
        "Cuadro de mando resumido para la dirección",
      ],
    },
  },
];

export function getSolutions(locale: Locale): Solution[] {
  return DATA.map((d) => ({ key: d.key, Icon: d.Icon, ...d[locale] }));
}

export function getSolution(locale: Locale, key: SolutionKey): Solution {
  return getSolutions(locale).find((s) => s.key === key)!;
}

export const solutionHref = (locale: Locale, s: Solution) => path("solutions", locale, undefined, s.id);
