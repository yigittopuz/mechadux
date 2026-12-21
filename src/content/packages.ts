import type { Locale } from "@/i18n/config";

/*
 * Paketler: tek seferlik kurulum + 12 aylık abonelik.
 * Paket kimlikleri (id) iki dilde aynıdır; iletişim formundaki ön seçim bu kimliği kullanır.
 * TODO: Fiyatlar netleşince `price` alanı eklenecek; şimdilik teklif üzerine.
 */

type PackageText = { name: string; tag?: string; who: string; features: string[] };
export type Package = PackageText & { id: string; featured?: boolean };

// TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
const DATA: ({ id: string; featured?: boolean } & Record<Locale, PackageText>)[] = [
  {
    id: "3d-satis",
    tr: {
      name: "3D ve Satış Hızlandırıcı",
      who: "Pergola, mobilya, HORECA ve medikal cihaz satıcıları",
      features: [
        "1:1 WebAR ve WhatsApp paylaşım linki",
        "Ürün fotoğrafı veya CAD'den 3D model hazırlığı",
        "Bayiler için sonsuz raf görünümü",
        "Potansiyel müşteri bildirimi",
      ],
    },
    en: {
      name: "3D Sales Accelerator",
      who: "Pergola, furniture, HORECA and medical device sellers",
      features: [
        "1:1 WebAR and shareable WhatsApp link",
        "3D model preparation from product photos or CAD",
        "Endless-aisle view for dealers",
        "Lead alerts",
      ],
    },
    de: {
      name: "3D-Vertriebsbeschleuniger",
      who: "Anbieter von Pergolen, Möbeln, HORECA-Aus­stattung und Medizin­produkten",
      features: [
        "WebAR im Maßstab 1:1 und teilbarer WhatsApp-Link",
        "3D-Modell aus Produktfotos oder CAD-Daten",
        "Endless-Aisle-Ansicht für Händler",
        "Benachrichtigung bei Interessenten",
      ],
    },
    fr: {
      name: "Accélérateur de ventes 3D",
      who: "Vendeurs de pergolas, de mobilier, d’équipements CHR et de dispositifs médicaux",
      features: [
        "WebAR à l’échelle 1:1 et lien de partage WhatsApp",
        "Modèle 3D réalisé à partir de photos produit ou de fichiers CAO",
        "Vue « rayon infini » pour les revendeurs",
        "Alertes prospects",
      ],
    },
    it: {
      name: "Acceleratore vendite 3D",
      who: "Venditori di pergole, arredamento, attrezzature HORECA e dispositivi medici",
      features: [
        "WebAR in scala 1:1 e link di condivisione WhatsApp",
        "Modello 3D da foto di prodotto o file CAD",
        "Vista «scaffale infinito» per i rivenditori",
        "Notifiche sui potenziali clienti",
      ],
    },
    es: {
      name: "Acelerador de ventas 3D",
      who: "Vendedores de pérgolas, mobiliario, equipamiento HORECA y productos sanitarios",
      features: [
        "WebAR a escala 1:1 y enlace para compartir por WhatsApp",
        "Modelo 3D a partir de fotos del producto o archivos CAD",
        "Vista de «estantería infinita» para distribuidores",
        "Avisos de clientes potenciales",
      ],
    },
  },
  {
    id: "uyum-ai-starter",
    tr: {
      name: "Uyum ve AI Starter",
      tag: "2023/1230 odaklı",
      who: "AB'ye ihracat yapan makine üreticileri için başlangıç",
      features: [
        "Kalıcı QR ve 2023/1230 uyumlu dijital kılavuz",
        "4 dil, telefon diline göre otomatik açılış",
        "Revizyon geçmişi ve çevrimdışı PDF",
        "Baskıya hazır güvenlik föyü",
        "Kılavuz kaynaklı soru-cevap",
      ],
    },
    en: {
      name: "Compliance & AI Starter",
      tag: "Focused on 2023/1230",
      who: "Entry package for machinery manufacturers exporting to the EU",
      features: [
        "Permanent QR and digital instructions aligned with 2023/1230",
        "4 languages, opened automatically in the phone's language",
        "Revision history and offline PDF",
        "Print-ready safety information sheet",
        "Q&A sourced from the manual",
      ],
    },
    de: {
      name: "Compliance & AI Starter",
      tag: "Ausgerichtet auf 2023/1230",
      who: "Einstiegspaket für Maschinenhersteller mit Export in die EU",
      features: [
        "Dauerhafter QR-Code und digitale Betriebs­anleitung gemäß 2023/1230",
        "4 Sprachen, automatisch in der Sprache des Smartphones geöffnet",
        "Revisionsverlauf und Offline-PDF",
        "Druckfertiges Sicherheitsinformationsblatt",
        "Fragen und Antworten auf Grundlage der Anleitung",
      ],
    },
    fr: {
      name: "Compliance & AI Starter",
      tag: "Axé sur le 2023/1230",
      who: "Offre d’entrée pour les constructeurs de machines qui exportent vers l’UE",
      features: [
        "QR code permanent et notice d’instructions numérique conforme au 2023/1230",
        "4 langues, ouverture automatique dans la langue du téléphone",
        "Historique des révisions et PDF hors ligne",
        "Fiche d’informations de sécurité prête à imprimer",
        "Questions-réponses fondées sur la notice",
      ],
    },
    it: {
      name: "Compliance & AI Starter",
      tag: "Focalizzato sul 2023/1230",
      who: "Pacchetto di ingresso per costruttori di macchine che esportano nell’UE",
      features: [
        "QR code permanente e istruzioni per l’uso digitali conformi al 2023/1230",
        "4 lingue, apertura automatica nella lingua del telefono",
        "Cronologia delle revisioni e PDF offline",
        "Scheda informativa sulla sicurezza pronta per la stampa",
        "Domande e risposte basate sul manuale",
      ],
    },
    es: {
      name: "Compliance & AI Starter",
      tag: "Centrado en el 2023/1230",
      who: "Paquete de entrada para fabricantes de maquinaria que exportan a la UE",
      features: [
        "Código QR permanente e instrucciones digitales conformes al 2023/1230",
        "4 idiomas, apertura automática en el idioma del teléfono",
        "Historial de revisiones y PDF sin conexión",
        "Hoja de información de seguridad lista para imprimir",
        "Preguntas y respuestas basadas en el manual",
      ],
    },
  },
  {
    id: "ai-servis-pro",
    featured: true,
    tr: {
      name: "AI Servis Pro",
      tag: "Önerilen",
      who: "Yurt dışı servis yükünü azaltmak isteyen üreticiler",
      features: [
        "Uyum ve AI Starter kapsamının tamamı",
        "Fotoğraftan arıza ve parça tanıma",
        "Türkçe özetli WhatsApp servis aktarımı",
        "Aylık arıza dağılım raporu",
        "Yönetim özet karnesi",
      ],
    },
    en: {
      name: "AI Service Pro",
      tag: "Recommended",
      who: "Manufacturers who want to reduce their overseas service load",
      features: [
        "Everything in Compliance & AI Starter",
        "Fault and part recognition from photos",
        "Service hand-off via WhatsApp with a summary",
        "Monthly fault distribution report",
        "Executive summary scorecard",
      ],
    },
    de: {
      name: "AI Service Pro",
      tag: "Empfohlen",
      who: "Hersteller, die ihren Serviceaufwand im Ausland senken wollen",
      features: [
        "Gesamter Umfang von Compliance & AI Starter",
        "Fehler- und Teileerkennung per Foto",
        "Serviceübergabe per WhatsApp mit Zusammenfassung",
        "Monatlicher Bericht zur Fehlerverteilung",
        "Management-Kennzahlenübersicht",
      ],
    },
    fr: {
      name: "AI Service Pro",
      tag: "Recommandé",
      who: "Constructeurs qui veulent réduire leur charge de SAV à l’étranger",
      features: [
        "Tout le périmètre de Compliance & AI Starter",
        "Reconnaissance des pannes et des pièces à partir de photos",
        "Transfert au SAV via WhatsApp avec résumé",
        "Rapport mensuel de répartition des pannes",
        "Tableau de bord de synthèse pour la direction",
      ],
    },
    it: {
      name: "AI Service Pro",
      tag: "Consigliato",
      who: "Costruttori che vogliono ridurre il carico di assistenza all’estero",
      features: [
        "Tutto quanto incluso in Compliance & AI Starter",
        "Riconoscimento di guasti e ricambi da foto",
        "Inoltro all’assistenza via WhatsApp con riepilogo",
        "Report mensile sulla distribuzione dei guasti",
        "Scheda di sintesi per la direzione",
      ],
    },
    es: {
      name: "AI Service Pro",
      tag: "Recomendado",
      who: "Fabricantes que quieren reducir su carga de servicio técnico en el extranjero",
      features: [
        "Todo lo incluido en Compliance & AI Starter",
        "Reconocimiento de averías y piezas a partir de fotos",
        "Traspaso al servicio técnico por WhatsApp con resumen",
        "Informe mensual de distribución de averías",
        "Cuadro de mando resumido para la dirección",
      ],
    },
  },
  {
    id: "tam-urun-merkezi",
    tr: {
      name: "Tam Ürün Merkezi",
      tag: "Kurumsal",
      who: "Çok ürün ailesi ve bayi ağı olan firmalar",
      features: [
        "AI Servis Pro kapsamının tamamı",
        "3D parça seçici ve WebAR",
        "Çoklu ürün ailesi ve bayi ağı yönetimi",
        "Tüm bayilerde potansiyel müşteri bildirimi",
        "Öncelikli kurulum ve ekip eğitimi",
      ],
    },
    en: {
      name: "Complete Product Hub",
      tag: "Enterprise",
      who: "Companies with several product families and a dealer network",
      features: [
        "Everything in AI Service Pro",
        "3D part selector and WebAR",
        "Multiple product families and dealer network management",
        "Lead alerts across all dealers",
        "Priority onboarding and team training",
      ],
    },
    de: {
      name: "Complete Product Hub",
      tag: "Enterprise",
      who: "Unternehmen mit mehreren Produktfamilien und einem Händlernetz",
      features: [
        "Gesamter Umfang von AI Service Pro",
        "3D-Teileauswahl und WebAR",
        "Verwaltung mehrerer Produktfamilien und des Händlernetzes",
        "Interessenten-Benachrichtigung für alle Händler",
        "Bevorzugte Einrichtung und Teamschulung",
      ],
    },
    fr: {
      name: "Complete Product Hub",
      tag: "Entreprise",
      who: "Entreprises disposant de plusieurs familles de produits et d’un réseau de revendeurs",
      features: [
        "Tout le périmètre d’AI Service Pro",
        "Sélecteur de pièces 3D et WebAR",
        "Gestion de plusieurs familles de produits et du réseau de revendeurs",
        "Alertes prospects pour tous les revendeurs",
        "Mise en service prioritaire et formation des équipes",
      ],
    },
    it: {
      name: "Complete Product Hub",
      tag: "Enterprise",
      who: "Aziende con più famiglie di prodotti e una rete di rivenditori",
      features: [
        "Tutto quanto incluso in AI Service Pro",
        "Selettore ricambi 3D e WebAR",
        "Gestione di più famiglie di prodotti e della rete di rivenditori",
        "Notifiche sui potenziali clienti per tutti i rivenditori",
        "Attivazione prioritaria e formazione del team",
      ],
    },
    es: {
      name: "Complete Product Hub",
      tag: "Empresa",
      who: "Empresas con varias familias de productos y una red de distribuidores",
      features: [
        "Todo lo incluido en AI Service Pro",
        "Selector de piezas 3D y WebAR",
        "Gestión de varias familias de productos y de la red de distribuidores",
        "Avisos de clientes potenciales en todos los distribuidores",
        "Puesta en marcha prioritaria y formación del equipo",
      ],
    },
  },
];

export function getPackages(locale: Locale): Package[] {
  return DATA.map((d) => ({ id: d.id, featured: d.featured, ...d[locale] }));
}

export const getPackage = (locale: Locale, id: string) => getPackages(locale).find((p) => p.id === id);

type ComparisonGroup = { group: string; rows: { label: string; values: (boolean | string)[] }[] };

/** Karşılaştırma tablosu: değerler paket sırasıyla (true / false / metin). */
const COMPARISON_DATA: { group: Record<Locale, string>; rows: { label: Record<Locale, string>; values: boolean[] }[] }[] = [
  {
    group: { tr: "Dijital kılavuz", en: "Digital instructions", de: "Digitale Betriebs­anleitung", fr: "Notice numérique", it: "Istruzioni digitali", es: "Instrucciones digitales" },
    rows: [
      {
        label: {
          tr: "Kalıcı QR ve kendi alt alan adınız",
          en: "Permanent QR and your own subdomain",
          de: "Dauerhafter QR-Code und eigene Subdomain",
          fr: "QR code permanent et sous-domaine à votre nom",
          it: "QR code permanente e sottodominio proprio",
          es: "QR permanente y subdominio propio",
        },
        values: [true, true, true, true],
      },
      {
        label: {
          tr: "Telefon diline göre otomatik açılan çok dilli kılavuz",
          en: "Multilingual manual that opens in the phone's language",
          de: "Mehrsprachige Anleitung, die sich in der Sprache des Smartphones öffnet",
          fr: "Notice multilingue qui s’ouvre dans la langue du téléphone",
          it: "Manuale multilingue che si apre nella lingua del telefono",
          es: "Manual multilingüe que se abre en el idioma del teléfono",
        },
        values: [false, true, true, true],
      },
      {
        label: {
          tr: "Revizyon geçmişi ve çevrimdışı PDF",
          en: "Revision history and offline PDF",
          de: "Revisionsverlauf und Offline-PDF",
          fr: "Historique des révisions et PDF hors ligne",
          it: "Cronologia delle revisioni e PDF offline",
          es: "Historial de revisiones y PDF sin conexión",
        },
        values: [false, true, true, true],
      },
      {
        label: {
          tr: "Baskıya hazır güvenlik föyü",
          en: "Print-ready safety information sheet",
          de: "Druckfertiges Sicherheitsinformationsblatt",
          fr: "Fiche d’informations de sécurité prête à imprimer",
          it: "Scheda informativa sulla sicurezza pronta per la stampa",
          es: "Hoja de información de seguridad lista para imprimir",
        },
        values: [false, true, true, true],
      },
    ],
  },
  {
    group: { tr: "Servis asistanı", en: "Service assistant", de: "Service­assistent", fr: "Assistant SAV", it: "Assistente di servizio", es: "Asistente de servicio técnico" },
    rows: [
      {
        label: {
          tr: "Kılavuz kaynaklı soru-cevap",
          en: "Q&A sourced from the manual",
          de: "Fragen und Antworten auf Grundlage der Anleitung",
          fr: "Questions-réponses fondées sur la notice",
          it: "Domande e risposte basate sul manuale",
          es: "Preguntas y respuestas basadas en el manual",
        },
        values: [false, true, true, true],
      },
      {
        label: {
          tr: "Fotoğraftan arıza ve parça tanıma",
          en: "Fault and part recognition from photos",
          de: "Fehler- und Teileerkennung per Foto",
          fr: "Reconnaissance des pannes et des pièces à partir de photos",
          it: "Riconoscimento di guasti e ricambi da foto",
          es: "Reconocimiento de averías y piezas a partir de fotos",
        },
        values: [false, false, true, true],
      },
      {
        label: {
          tr: "Türkçe özetli servis aktarımı",
          en: "Service hand-off with a summary",
          de: "Serviceübergabe mit Zusammenfassung",
          fr: "Transfert au SAV avec résumé",
          it: "Inoltro all’assistenza con riepilogo",
          es: "Traspaso al servicio técnico con resumen",
        },
        values: [false, false, true, true],
      },
    ],
  },
  {
    group: { tr: "3D ve WebAR", en: "3D and WebAR", de: "3D und WebAR", fr: "3D et WebAR", it: "3D e WebAR", es: "3D y WebAR" },
    rows: [
      {
        label: {
          tr: "1:1 WebAR ve paylaşım linki",
          en: "1:1 WebAR and shareable link",
          de: "WebAR im Maßstab 1:1 und teilbarer Link",
          fr: "WebAR à l’échelle 1:1 et lien de partage",
          it: "WebAR in scala 1:1 e link di condivisione",
          es: "WebAR a escala 1:1 y enlace para compartir",
        },
        values: [true, false, false, true],
      },
      {
        label: { tr: "3D parça seçici", en: "3D part selector", de: "3D-Teileauswahl", fr: "Sélecteur de pièces 3D", it: "Selettore ricambi 3D", es: "Selector de piezas 3D" },
        values: [false, false, false, true],
      },
      {
        label: {
          tr: "Bayi ağı yönetimi",
          en: "Dealer network management",
          de: "Verwaltung des Händlernetzes",
          fr: "Gestion du réseau de revendeurs",
          it: "Gestione della rete di rivenditori",
          es: "Gestión de la red de distribuidores",
        },
        values: [false, false, false, true],
      },
    ],
  },
  {
    group: { tr: "Raporlama", en: "Reporting", de: "Berichte", fr: "Reporting", it: "Reportistica", es: "Informes" },
    rows: [
      {
        label: {
          tr: "Potansiyel müşteri bildirimi",
          en: "Lead alerts",
          de: "Benachrichtigung bei Interessenten",
          fr: "Alertes prospects",
          it: "Notifiche sui potenziali clienti",
          es: "Avisos de clientes potenciales",
        },
        values: [true, false, false, true],
      },
      {
        label: {
          tr: "Aylık arıza dağılım raporu",
          en: "Monthly fault distribution report",
          de: "Monatlicher Bericht zur Fehlerverteilung",
          fr: "Rapport mensuel de répartition des pannes",
          it: "Report mensile sulla distribuzione dei guasti",
          es: "Informe mensual de distribución de averías",
        },
        values: [false, false, true, true],
      },
      {
        label: {
          tr: "Yönetim özet karnesi",
          en: "Executive summary scorecard",
          de: "Management-Kennzahlenübersicht",
          fr: "Tableau de bord de synthèse pour la direction",
          it: "Scheda di sintesi per la direzione",
          es: "Cuadro de mando resumido para la dirección",
        },
        values: [false, false, true, true],
      },
    ],
  },
];

export function getComparison(locale: Locale): ComparisonGroup[] {
  return COMPARISON_DATA.map((g) => ({
    group: g.group[locale],
    rows: g.rows.map((r) => ({ label: r.label[locale], values: r.values })),
  }));
}
