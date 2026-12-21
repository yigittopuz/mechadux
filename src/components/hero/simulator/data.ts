/** Hero simülatörü demo verisi — K-420 Otomatik Paketleme Makinesi. */
import type { Locale } from "@/i18n/config";

export const PRODUCT = {
  short: "K-420",
  rev: "REV 2.4",
  url: "qr.mechadux.com/p/k-420-paketleme",
  serial: "SN 24-0117",
} as const;

export type GuideLang = "TR" | "EN" | "DE" | "FR" | "IT" | "ES" | "AR";

/** Sağdan sola yazılan kılavuz dilleri. */
export const RTL_LANGS: GuideLang[] = ["AR"];

export const LANGS: GuideLang[] = ["TR", "EN", "DE", "FR", "IT", "ES", "AR"];

/** Dillerin kendi dilindeki adı (dil seçicilerde). */
export const LANG_NATIVE: Record<GuideLang, string> = {
  TR: "Türkçe",
  EN: "English",
  DE: "Deutsch",
  FR: "Français",
  IT: "Italiano",
  ES: "Español",
  AR: "العربية",
};

// TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
/** Telefon dillerinin sitenin dilindeki adı (servis özeti, revizyon notları). */
export const LANG_NAME: Record<Locale, Record<GuideLang, string>> = {
  tr: { TR: "Türkçe", EN: "İngilizce", DE: "Almanca", FR: "Fransızca", IT: "İtalyanca", ES: "İspanyolca", AR: "Arapça" },
  en: { TR: "Turkish", EN: "English", DE: "German", FR: "French", IT: "Italian", ES: "Spanish", AR: "Arabic" },
  de: { TR: "Türkisch", EN: "Englisch", DE: "Deutsch", FR: "Französisch", IT: "Italienisch", ES: "Spanisch", AR: "Arabisch" },
  fr: { TR: "turc", EN: "anglais", DE: "allemand", FR: "français", IT: "italien", ES: "espagnol", AR: "arabe" },
  it: { TR: "turco", EN: "inglese", DE: "tedesco", FR: "francese", IT: "italiano", ES: "spagnolo", AR: "arabo" },
  es: { TR: "turco", EN: "inglés", DE: "alemán", FR: "francés", IT: "italiano", ES: "español", AR: "árabe" },
};

/** Tarayıcı dil listesinden desteklenen ilk telefon dilini bulur (ör. "de-AT" → "DE", "it-CH" → "IT", "es-MX" → "ES"). */
export function detectLang(languages: readonly string[]): GuideLang | null {
  for (const l of languages) {
    const code = l.slice(0, 2).toUpperCase() as GuideLang;
    if (LANGS.includes(code)) return code;
  }
  return null;
}

/** Telefon ekranındaki arayüz metinleri: seçilen telefon dilinde gösterilir. */
export type PhoneText = {
  product: string;
  passport: string;
  tabs: { guide: string; ai: string; "3d": string };
  tablist: string;
  manual: string;
  iso: string;
  scale: string;
  selected: string;
  tapPins: string;
  closeCard: string;
  /** 3D çizimi döndürme: kısa ipucu, ekran okuyucu etiketi, sıfırlama düğmesi */
  rotateHint: string;
  rotateLabel: string;
  resetView: string;
  spareRequest: string;
  spareDone: string;
  arHint: string;
  arCta: string;
  drawing: string;
};

// TODO: DE, FR, IT, ES ve AR arayüz metinleri yayın öncesi ana dil konuşurlarına kontrol ettirilmeli.
export const PHONE: Record<GuideLang, PhoneText> = {
  TR: {
    product: "K-420 Otomatik Paketleme Makinesi",
    passport: "DİJİTAL ÜRÜN PASAPORTU",
    tabs: { guide: "Kılavuz", ai: "AI Destek", "3d": "3D & AR" },
    tablist: "Ürün merkezi",
    manual: "Dil elle seçildi: Türkçe",
    iso: "İZOMETRİK",
    scale: "ÖLÇEK 1:20 · MM",
    selected: "PARÇA SEÇİLDİ",
    tapPins: "PİNLERE DOKUNUN",
    closeCard: "Parça kartını kapat",
    rotateHint: "SÜRÜKLEYİN VEYA ← → ↑ ↓",
    rotateLabel: "Çizimi döndür. Ok tuşlarıyla çevirin, Home ile sıfırlayın.",
    resetView: "Görünümü sıfırla",
    spareRequest: "Yedek Parça Talebi",
    spareDone: "Talep oluşturuldu · #SP-0931",
    arHint: "Gerçek cihazda kamera açılır, K-420 zemine 1:1 ölçekte yerleşir.",
    arCta: "Mekânında Gör (1:1 AR)",
    drawing: "K-420 Otomatik Paketleme Makinesi izometrik teknik çizimi",
  },
  DE: {
    product: "K-420 Automatische Verpackungsmaschine",
    passport: "DIGITALER PRODUKTPASS",
    tabs: { guide: "Anleitung", ai: "KI-Support", "3d": "3D & AR" },
    tablist: "Produktzentrale",
    manual: "Sprache manuell gewählt: Deutsch",
    iso: "ISOMETRIE",
    scale: "MASSSTAB 1:20 · MM",
    selected: "TEIL AUSGEWÄHLT",
    tapPins: "PINS ANTIPPEN",
    closeCard: "Teilekarte schließen",
    rotateHint: "ZIEHEN ODER ← → ↑ ↓",
    rotateLabel: "Zeichnung drehen. Mit den Pfeiltasten drehen, mit Pos1 zurücksetzen.",
    resetView: "Ansicht zurücksetzen",
    spareRequest: "Ersatzteil anfragen",
    spareDone: "Anfrage erstellt · #SP-0931",
    arHint: "Auf einem echten Gerät öffnet sich die Kamera und die K-420 steht im Maßstab 1:1 auf dem Boden.",
    arCta: "Im eigenen Raum ansehen (1:1 AR)",
    drawing: "Isometrische technische Zeichnung der K-420 Automatischen Verpackungsmaschine",
  },
  EN: {
    product: "K-420 Automatic Packaging Machine",
    passport: "DIGITAL PRODUCT PASSPORT",
    tabs: { guide: "Manual", ai: "AI Support", "3d": "3D & AR" },
    tablist: "Product hub",
    manual: "Language chosen manually: English",
    iso: "ISOMETRIC",
    scale: "SCALE 1:20 · MM",
    selected: "PART SELECTED",
    tapPins: "TAP THE PINS",
    closeCard: "Close part card",
    rotateHint: "DRAG OR ← → ↑ ↓",
    rotateLabel: "Rotate drawing. Use the arrow keys to turn it, Home to reset.",
    resetView: "Reset view",
    spareRequest: "Request Spare Part",
    spareDone: "Request created · #SP-0931",
    arHint: "On a real device the camera opens and the K-420 is placed on the floor at 1:1 scale.",
    arCta: "View in Your Space (1:1 AR)",
    drawing: "Isometric technical drawing of the K-420 Automatic Packaging Machine",
  },
  FR: {
    product: "Machine d’emballage automatique K-420",
    passport: "PASSEPORT NUMÉRIQUE PRODUIT",
    tabs: { guide: "Notice", ai: "Support IA", "3d": "3D & RA" },
    tablist: "Espace produit",
    manual: "Langue choisie manuellement : français",
    iso: "ISOMÉTRIE",
    scale: "ÉCHELLE 1:20 · MM",
    selected: "PIÈCE SÉLECTIONNÉE",
    tapPins: "TOUCHEZ LES REPÈRES",
    closeCard: "Fermer la fiche pièce",
    rotateHint: "FAITES GLISSER OU ← → ↑ ↓",
    rotateLabel: "Faire pivoter le dessin. Flèches pour tourner, Début pour réinitialiser.",
    resetView: "Réinitialiser la vue",
    spareRequest: "Demander une pièce",
    spareDone: "Demande créée · #SP-0931",
    arHint: "Sur un appareil réel, la caméra s’ouvre et la K-420 est posée au sol à l’échelle 1:1.",
    arCta: "Voir chez vous (RA 1:1)",
    drawing: "Dessin technique isométrique de la machine d’emballage automatique K-420",
  },
  IT: {
    product: "Confezionatrice automatica K-420",
    passport: "PASSAPORTO DIGITALE DEL PRODOTTO",
    tabs: { guide: "Manuale", ai: "Supporto IA", "3d": "3D & AR" },
    tablist: "Centro prodotto",
    manual: "Lingua scelta manualmente: italiano",
    iso: "ISOMETRIA",
    scale: "SCALA 1:20 · MM",
    selected: "COMPONENTE SELEZIONATO",
    tapPins: "TOCCA I PUNTI",
    closeCard: "Chiudi scheda componente",
    rotateHint: "TRASCINA O ← → ↑ ↓",
    rotateLabel: "Ruota il disegno. Usa le frecce per girarlo, Home per ripristinare.",
    resetView: "Ripristina vista",
    spareRequest: "Richiedi ricambio",
    spareDone: "Richiesta creata · #SP-0931",
    arHint: "Su un dispositivo reale si apre la fotocamera e la K-420 viene posizionata sul pavimento in scala 1:1.",
    arCta: "Vedila nel tuo spazio (AR 1:1)",
    drawing: "Disegno tecnico isometrico della confezionatrice automatica K-420",
  },
  ES: {
    product: "Máquina de embalaje automática K-420",
    passport: "PASAPORTE DIGITAL DE PRODUCTO",
    tabs: { guide: "Manual", ai: "Soporte IA", "3d": "3D y RA" },
    tablist: "Centro de producto",
    manual: "Idioma elegido manualmente: español",
    iso: "ISOMÉTRICO",
    scale: "ESCALA 1:20 · MM",
    selected: "PIEZA SELECCIONADA",
    tapPins: "TOQUE LOS PUNTOS",
    closeCard: "Cerrar ficha de pieza",
    rotateHint: "ARRASTRE O ← → ↑ ↓",
    rotateLabel: "Girar el dibujo. Use las flechas para rotarlo e Inicio para restablecer.",
    resetView: "Restablecer vista",
    spareRequest: "Solicitar repuesto",
    spareDone: "Solicitud creada · #SP-0931",
    arHint: "En un dispositivo real se abre la cámara y la K-420 se coloca en el suelo a escala 1:1.",
    arCta: "Ver en su espacio (RA 1:1)",
    drawing: "Dibujo técnico isométrico de la máquina de embalaje automática K-420",
  },
  AR: {
    product: "آلة التغليف الأوتوماتيكية K-420",
    passport: "جواز المنتج الرقمي",
    tabs: { guide: "الدليل", ai: "الدعم الذكي", "3d": "ثلاثي الأبعاد" },
    tablist: "مركز المنتج",
    manual: "تم اختيار اللغة يدويًا: العربية",
    iso: "منظور أيزومتري",
    scale: "المقياس 1:20 · مم",
    selected: "تم اختيار القطعة",
    tapPins: "المس النقاط",
    closeCard: "إغلاق بطاقة القطعة",
    rotateHint: "اسحب أو ← → ↑ ↓",
    rotateLabel: "تدوير الرسم. استخدم مفاتيح الأسهم للتدوير وHome لإعادة الضبط.",
    resetView: "إعادة ضبط العرض",
    spareRequest: "طلب قطعة غيار",
    spareDone: "تم إنشاء الطلب SP-0931",
    arHint: "على جهاز حقيقي تُفتح الكاميرا وتُوضع K-420 على الأرض بمقياس 1:1.",
    arCta: "شاهدها في مكانك بالواقع المعزز",
    drawing: "رسم فني أيزومتري لآلة التغليف الأوتوماتيكية K-420",
  },
};

export const GUIDE: Record<
  GuideLang,
  {
    title: string;
    detected: string;
    safetyHead: string;
    safety: string;
    toc: [string, string][];
    pdf: string;
    pdfMeta: string;
    pdfDone: string;
  }
> = {
  TR: {
    title: "K-420 Otomatik Paketleme Makinesi — Kullanım Kılavuzu",
    detected: "Telefon dili algılandı: Türkçe",
    safetyHead: "4.1 Güvenlik Talimatı",
    safety:
      "Bakım veya temizlik öncesinde ana şalteri 0 konumuna getirip kilitleyin (LOTO). Pnömatik hattaki artık basıncı V-3 tahliye vanasıyla boşaltın.",
    toc: [
      ["1  Genel Bilgiler", "3"],
      ["2  Kurulum ve Bağlantı", "6"],
      ["3  Çalıştırma", "9"],
      ["4  Bakım ve Güvenlik", "13"],
      ["5  Arıza Kodları", "18"],
    ],
    pdf: "Çevrimdışı PDF İndir",
    pdfMeta: "PDF · 68 SAYFA · 4,2 MB",
    pdfDone: "Cihaza kaydedildi",
  },
  DE: {
    title: "K-420 Automatische Verpackungsmaschine — Betriebs­anleitung",
    detected: "Telefonsprache erkannt: Deutsch",
    safetyHead: "4.1 Sicherheitshinweis",
    safety:
      "Vor Wartung oder Reinigung den Hauptschalter auf 0 stellen und sichern (LOTO). Restdruck der Pneumatikleitung über das Ablassventil V-3 entlüften.",
    toc: [
      ["1  Allgemeines", "3"],
      ["2  Aufstellung und Anschluss", "6"],
      ["3  Betrieb", "9"],
      ["4  Wartung und Sicherheit", "13"],
      ["5  Fehlercodes", "18"],
    ],
    pdf: "Offline-PDF herunterladen",
    pdfMeta: "PDF · 68 SEITEN · 4,2 MB",
    pdfDone: "Auf Gerät gespeichert",
  },
  EN: {
    title: "K-420 Automatic Packaging Machine — Operating Manual",
    detected: "Phone language detected: English",
    safetyHead: "4.1 Safety Instruction",
    safety:
      "Before maintenance or cleaning, set the main switch to 0 and lock it out (LOTO). Release residual pressure in the pneumatic line via drain valve V-3.",
    toc: [
      ["1  General Information", "3"],
      ["2  Installation", "6"],
      ["3  Operation", "9"],
      ["4  Maintenance and Safety", "13"],
      ["5  Fault Codes", "18"],
    ],
    pdf: "Download Offline PDF",
    pdfMeta: "PDF · 68 PAGES · 4.2 MB",
    pdfDone: "Saved to device",
  },
  FR: {
    title: "Machine d’emballage automatique K-420 — Notice d’utilisation",
    detected: "Langue du téléphone détectée : français",
    safetyHead: "4.1 Consigne de sécurité",
    safety:
      "Avant toute maintenance ou tout nettoyage, placez l’interrupteur principal sur 0 et consignez-le (LOTO). Purgez la pression résiduelle du circuit pneumatique par la vanne V-3.",
    toc: [
      ["1  Généralités", "3"],
      ["2  Installation", "6"],
      ["3  Utilisation", "9"],
      ["4  Maintenance et sécurité", "13"],
      ["5  Codes de défaut", "18"],
    ],
    pdf: "Télécharger le PDF hors ligne",
    pdfMeta: "PDF · 68 PAGES · 4,2 MO",
    pdfDone: "Enregistré sur l’appareil",
  },
  IT: {
    title: "Confezionatrice automatica K-420 — Manuale d’uso",
    detected: "Lingua del telefono rilevata: italiano",
    safetyHead: "4.1 Istruzione di sicurezza",
    safety:
      "Prima di manutenzione o pulizia, portare l’interruttore generale su 0 e bloccarlo (LOTO). Scaricare la pressione residua della linea pneumatica tramite la valvola di scarico V-3.",
    toc: [
      ["1  Informazioni generali", "3"],
      ["2  Installazione e collegamento", "6"],
      ["3  Funzionamento", "9"],
      ["4  Manutenzione e sicurezza", "13"],
      ["5  Codici di errore", "18"],
    ],
    pdf: "Scarica PDF offline",
    pdfMeta: "PDF · 68 PAGINE · 4,2 MB",
    pdfDone: "Salvato sul dispositivo",
  },
  ES: {
    title: "Máquina de embalaje automática K-420 — Manual de instrucciones",
    detected: "Idioma del teléfono detectado: español",
    safetyHead: "4.1 Instrucción de seguridad",
    safety:
      "Antes del mantenimiento o la limpieza, sitúe el interruptor principal en 0 y bloquéelo (LOTO). Libere la presión residual de la línea neumática mediante la válvula de purga V-3.",
    toc: [
      ["1  Información general", "3"],
      ["2  Instalación y conexión", "6"],
      ["3  Funcionamiento", "9"],
      ["4  Mantenimiento y seguridad", "13"],
      ["5  Códigos de fallo", "18"],
    ],
    pdf: "Descargar PDF sin conexión",
    pdfMeta: "PDF · 68 PÁGINAS · 4,2 MB",
    pdfDone: "Guardado en el dispositivo",
  },
  // TODO: Arapça metin, yayın öncesi ana dili Arapça olan bir teknik çevirmene kontrol ettirilmeli.
  AR: {
    title: "آلة التغليف الأوتوماتيكية K-420 — دليل التشغيل",
    detected: "تم اكتشاف لغة الهاتف: العربية",
    safetyHead: "4.1 تعليمات السلامة",
    safety:
      "قبل الصيانة أو التنظيف، اضبط المفتاح الرئيسي على الوضع 0 وقم بقفله (LOTO). قم بتفريغ الضغط المتبقي في الخط الهوائي عبر صمام التصريف V-3.",
    toc: [
      ["1  معلومات عامة", "3"],
      ["2  التركيب والتوصيل", "6"],
      ["3  التشغيل", "9"],
      ["4  الصيانة والسلامة", "13"],
      ["5  رموز الأعطال", "18"],
    ],
    pdf: "تنزيل PDF دون اتصال",
    pdfMeta: "68 صفحة · 4.2 ميجابايت",
    pdfDone: "تم الحفظ على الجهاز",
  },
};

/** Servis asistanı sohbeti: operatör kendi dilinde sorar, yanıt aynı dilde ve kılavuz kaynaklı gelir. */
export type Chat = {
  question: string;
  intro: string;
  steps: string[];
  source: string;
  shield: string;
  /** Sohbet ekranındaki ürün içi etiketler (yanıt diliyle aynı) */
  searching: string;
  head: string;
  shieldLabel: string;
  handoff: string;
  handoffDone: string;
};

// TODO: DE, FR, IT, ES ve AR sohbet metinleri yayın öncesi ana dil konuşurlarına kontrol ettirilmeli.
export const AI_CHAT: Record<GuideLang, Chat> = {
  TR: {
    question: "E-14 pnömatik basınç sensörü hatası alıyorum",
    intro: "E-14, PS-01 basınç sensöründen 4,5 bar altı sinyal geldiğini gösterir. Sırasıyla:",
    steps: [
      "Ana şalteri 0 konumuna alın, hava girişini V-1 vanasıyla kapatın.",
      "Manometrede hat basıncının 0 bar olduğunu doğrulayın (tahliye: V-3).",
      "PS-01 konnektörünü kontrol edin; gevşekse yeniden oturtun.",
      "Havayı açıp basıncı 6,0 ± 0,5 bar'a ayarlayın. Hata sürerse sensörü değiştirin (P/N 420-PS-01).",
    ],
    source: "Sayfa 14 — Bölüm 4.2",
    shield: "Hava hattı basıncını sıfırlamadan sensöre müdahale etmeyin.",
    searching: "KILAVUZDA ARANIYOR · 68 SAYFA",
    head: "MECHADUX AI · K-420 KILAVUZU",
    shieldLabel: "GÜVENLİK KALKANI",
    handoff: "Özetle Servise Aktar",
    handoffDone: "Servise iletildi · Talep #SR-2417 · Özet + Sayfa 14 kaynağı eklendi",
  },
  DE: {
    question: "Ich bekomme den Fehler E-14 am pneumatischen Drucksensor",
    intro: "E-14 bedeutet, dass der Drucksensor PS-01 ein Signal unter 4,5 bar meldet. Der Reihe nach:",
    steps: [
      "Hauptschalter auf 0 stellen und die Luftzufuhr mit Ventil V-1 schließen.",
      "Am Manometer prüfen, dass der Leitungsdruck 0 bar beträgt (Entlüftung: V-3).",
      "Stecker von PS-01 prüfen; bei Lockerung neu aufstecken.",
      "Luft öffnen und Druck auf 6,0 ± 0,5 bar einstellen. Besteht der Fehler weiter, Sensor tauschen (P/N 420-PS-01).",
    ],
    source: "Seite 14 — Abschnitt 4.2",
    shield: "Nicht am Sensor arbeiten, bevor der Druck in der Luftleitung abgelassen ist.",
    searching: "ANLEITUNG WIRD DURCHSUCHT · 68 SEITEN",
    head: "MECHADUX AI · K-420 ANLEITUNG",
    shieldLabel: "SICHERHEITSHINWEIS",
    handoff: "Mit Zusammenfassung an Service",
    handoffDone: "An Service gesendet · Ticket #SR-2417 · Zusammenfassung + Quelle Seite 14 angehängt",
  },
  EN: {
    question: "I'm getting an E-14 pneumatic pressure sensor fault",
    intro: "E-14 means pressure sensor PS-01 is reporting a signal below 4.5 bar. In order:",
    steps: [
      "Set the main switch to 0 and close the air supply with valve V-1.",
      "Confirm on the gauge that line pressure is 0 bar (drain: V-3).",
      "Check the PS-01 connector; reseat it if loose.",
      "Open the air and set pressure to 6.0 ± 0.5 bar. If the fault persists, replace the sensor (P/N 420-PS-01).",
    ],
    source: "Page 14 — Section 4.2",
    shield: "Do not work on the sensor before releasing air line pressure.",
    searching: "SEARCHING THE MANUAL · 68 PAGES",
    head: "MECHADUX AI · K-420 MANUAL",
    shieldLabel: "SAFETY SHIELD",
    handoff: "Forward to Service with Summary",
    handoffDone: "Sent to service · Ticket #SR-2417 · Summary + Page 14 source attached",
  },
  FR: {
    question: "J’ai le défaut E-14 du capteur de pression pneumatique",
    intro: "E-14 signifie que le capteur de pression PS-01 transmet un signal inférieur à 4,5 bar. Dans l’ordre :",
    steps: [
      "Placez l’interrupteur principal sur 0 et fermez l’arrivée d’air avec la vanne V-1.",
      "Vérifiez sur le manomètre que la pression de ligne est de 0 bar (purge : V-3).",
      "Contrôlez le connecteur de PS-01 ; rebranchez-le s’il est desserré.",
      "Rouvrez l’air et réglez la pression à 6,0 ± 0,5 bar. Si le défaut persiste, remplacez le capteur (P/N 420-PS-01).",
    ],
    source: "Page 14 — Section 4.2",
    shield: "N’intervenez pas sur le capteur avant d’avoir purgé la pression de la ligne d’air.",
    searching: "RECHERCHE DANS LA NOTICE · 68 PAGES",
    head: "MECHADUX AI · NOTICE K-420",
    shieldLabel: "BOUCLIER SÉCURITÉ",
    handoff: "Transmettre au SAV avec résumé",
    handoffDone: "Transmis au SAV · Demande #SR-2417 · Résumé + source page 14 jointe",
  },
  IT: {
    question: "Ho un errore E-14 del sensore di pressione pneumatica",
    intro: "E-14 indica che il sensore di pressione PS-01 invia un segnale inferiore a 4,5 bar. Nell’ordine:",
    steps: [
      "Portare l’interruttore generale su 0 e chiudere l’alimentazione dell’aria con la valvola V-1.",
      "Verificare sul manometro che la pressione di linea sia 0 bar (scarico: V-3).",
      "Controllare il connettore di PS-01; se allentato, reinserirlo.",
      "Riaprire l’aria e regolare la pressione a 6,0 ± 0,5 bar. Se l’errore persiste, sostituire il sensore (P/N 420-PS-01).",
    ],
    source: "Pagina 14 — Sezione 4.2",
    shield: "Non intervenire sul sensore prima di aver scaricato la pressione della linea dell’aria.",
    searching: "RICERCA NEL MANUALE · 68 PAGINE",
    head: "MECHADUX AI · MANUALE K-420",
    shieldLabel: "AVVISO DI SICUREZZA",
    handoff: "Inoltra all’assistenza con riepilogo",
    handoffDone: "Inviato all’assistenza · Ticket #SR-2417 · Riepilogo + fonte pagina 14 allegati",
  },
  ES: {
    question: "Me aparece el fallo E-14 del sensor de presión neumática",
    intro: "E-14 significa que el sensor de presión PS-01 envía una señal inferior a 4,5 bar. En este orden:",
    steps: [
      "Sitúe el interruptor principal en 0 y cierre la entrada de aire con la válvula V-1.",
      "Compruebe en el manómetro que la presión de línea es de 0 bar (purga: V-3).",
      "Revise el conector de PS-01; si está flojo, vuelva a conectarlo.",
      "Abra el aire y ajuste la presión a 6,0 ± 0,5 bar. Si el fallo persiste, sustituya el sensor (P/N 420-PS-01).",
    ],
    source: "Página 14 — Sección 4.2",
    shield: "No manipule el sensor antes de liberar la presión de la línea de aire.",
    searching: "BUSCANDO EN EL MANUAL · 68 PÁGINAS",
    head: "MECHADUX AI · MANUAL K-420",
    shieldLabel: "AVISO DE SEGURIDAD",
    handoff: "Enviar al servicio técnico con resumen",
    handoffDone: "Enviado al servicio técnico · Ticket #SR-2417 · Resumen + fuente página 14 adjuntos",
  },
  AR: {
    question: "يظهر لدي خطأ E-14 في حساس الضغط الهوائي",
    intro: "يعني الخطأ E-14 أن حساس الضغط PS-01 يرسل إشارة أقل من 4.5 بار. اتبع الخطوات بالترتيب:",
    steps: [
      "اضبط المفتاح الرئيسي على الوضع 0 وأغلق مدخل الهواء بالصمام V-1.",
      "تأكد من المانومتر أن ضغط الخط 0 بار (التصريف: V-3).",
      "افحص موصل الحساس PS-01، وإذا كان مرتخيًا فأعد تركيبه.",
      "افتح الهواء واضبط الضغط على 6.0 ± 0.5 بار. إذا استمر الخطأ فاستبدل الحساس (P/N 420-PS-01).",
    ],
    source: "الصفحة 14 — القسم 4.2",
    shield: "لا تعمل على الحساس قبل تفريغ ضغط خط الهواء.",
    searching: "جارٍ البحث في الدليل · 68 صفحة",
    head: "MECHADUX AI · دليل K-420",
    shieldLabel: "درع السلامة",
    handoff: "إرسال إلى الصيانة مع ملخص",
    handoffDone: "تم الإرسال إلى الصيانة · الطلب SR-2417 · أُرفق الملخص ومصدر الصفحة 14",
  },
};

/** Sitenin dilinde servis ekibine giden özet (sohbet başka bir dildeyse gösterilir). */
// TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
export const HANDOFF_SUMMARY: Record<Locale, { title: string; text: (lang: GuideLang) => string }> = {
  tr: {
    title: "Servis ekibinize giden özet",
    text: (lang) =>
      `${LANG_NAME.tr[lang]} soru · K-420 · E-14 basınç sensörü hatası. Kılavuz §4.2'deki 4 adım önerildi; sorun sürerse PS-01 sensörü (P/N 420-PS-01) değişimi gerekebilir.`,
  },
  en: {
    title: "Summary sent to your service team",
    text: (lang) =>
      `Question in ${LANG_NAME.en[lang]} · K-420 · E-14 pressure sensor fault. The 4 steps in manual §4.2 were suggested; if the fault persists, sensor PS-01 (P/N 420-PS-01) may need replacing.`,
  },
  de: {
    title: "Zusammenfassung an Ihr Serviceteam",
    text: (lang) =>
      `Frage auf ${LANG_NAME.de[lang]} · K-420 · Fehler E-14 am Drucksensor. Die 4 Schritte aus Anleitung §4.2 wurden vorgeschlagen; besteht der Fehler weiter, muss ggf. der Sensor PS-01 (P/N 420-PS-01) getauscht werden.`,
  },
  fr: {
    title: "Résumé transmis à votre équipe SAV",
    text: (lang) =>
      `Question en ${LANG_NAME.fr[lang]} · K-420 · défaut E-14 du capteur de pression. Les 4 étapes de la notice §4.2 ont été proposées ; si le défaut persiste, le capteur PS-01 (P/N 420-PS-01) devra peut-être être remplacé.`,
  },
  it: {
    title: "Riepilogo inviato al vostro team di assistenza",
    text: (lang) =>
      `Domanda in ${LANG_NAME.it[lang]} · K-420 · errore E-14 del sensore di pressione. Sono stati proposti i 4 passaggi del manuale §4.2; se l’errore persiste, potrebbe essere necessario sostituire il sensore PS-01 (P/N 420-PS-01).`,
  },
  es: {
    title: "Resumen enviado a su equipo de servicio técnico",
    text: (lang) =>
      `Pregunta en ${LANG_NAME.es[lang]} · K-420 · fallo E-14 del sensor de presión. Se propusieron los 4 pasos del manual §4.2; si el fallo persiste, puede ser necesario sustituir el sensor PS-01 (P/N 420-PS-01).`,
  },
};

/** Sitenin dilindeki varsayılan telefon/kılavuz dili (telefon sitenin dilinde açılır). */
export const DEFAULT_LANG: Record<Locale, GuideLang> = { tr: "TR", en: "EN", de: "DE", fr: "FR", it: "IT", es: "ES" };

export type PartId = "sensor" | "panel" | "servo";

type Part = {
  id: PartId;
  no: string;
  name: string;
  chip: string;
  pn: string;
  spec: string;
  fault: string;
  faultText: string;
  ref: string;
  stock: string;
  stockOk: boolean;
};

const PARTS_TR: Record<PartId, Part> = {
  sensor: {
    id: "sensor",
    no: "01",
    name: "Basınç Sensörü",
    chip: "Sensör",
    pn: "420-PS-01",
    spec: "0–10 bar · nominal 6,0 bar · M12",
    fault: "E-14",
    faultText: "Basınç sinyali düşük / yok",
    ref: "Sayfa 14 · §4.2",
    stock: "Stokta · 2 iş günü",
    stockOk: true,
  },
  panel: {
    id: "panel",
    no: "02",
    name: "Kontrol Paneli",
    chip: "Panel",
    pn: "420-HMI-07",
    spec: '7" dokunmatik HMI · PROFINET',
    fault: "E-02",
    faultText: "PLC haberleşme zaman aşımı",
    ref: "Sayfa 9 · §3.1",
    stock: "Stokta · 3 iş günü",
    stockOk: true,
  },
  servo: {
    id: "servo",
    no: "03",
    name: "Ana Servo Motor",
    chip: "Servo",
    pn: "420-SRV-750",
    spec: "750 W · 3000 dev/dk · 2,39 Nm",
    fault: "E-21",
    faultText: "Aşırı akım / sürücü alarmı",
    ref: "Sayfa 22 · §5.4",
    stock: "Tedarik · 5 iş günü",
    stockOk: false,
  },
};

const PARTS_EN: Record<PartId, Part> = {
  sensor: {
    ...PARTS_TR.sensor,
    name: "Pressure Sensor",
    chip: "Sensor",
    spec: "0–10 bar · nominal 6.0 bar · M12",
    faultText: "Pressure signal low / missing",
    ref: "Page 14 · §4.2",
    stock: "In stock · 2 business days",
  },
  panel: {
    ...PARTS_TR.panel,
    name: "Control Panel",
    chip: "Panel",
    spec: '7" touch HMI · PROFINET',
    faultText: "PLC communication timeout",
    ref: "Page 9 · §3.1",
    stock: "In stock · 3 business days",
  },
  servo: {
    ...PARTS_TR.servo,
    name: "Main Servo Motor",
    chip: "Servo",
    spec: "750 W · 3000 rpm · 2.39 Nm",
    faultText: "Overcurrent / drive alarm",
    ref: "Page 22 · §5.4",
    stock: "Supplier · 5 business days",
  },
};

const PARTS_DE: Record<PartId, Part> = {
  sensor: {
    ...PARTS_TR.sensor,
    name: "Drucksensor",
    chip: "Sensor",
    faultText: "Drucksignal niedrig / fehlt",
    ref: "Seite 14 · §4.2",
    stock: "Auf Lager · 2 Werktage",
  },
  panel: {
    ...PARTS_TR.panel,
    name: "Bedienpanel",
    chip: "Panel",
    spec: '7" Touch-HMI · PROFINET',
    faultText: "Zeitüberschreitung SPS-Kommunikation",
    ref: "Seite 9 · §3.1",
    stock: "Auf Lager · 3 Werktage",
  },
  servo: {
    ...PARTS_TR.servo,
    name: "Hauptservomotor",
    chip: "Servo",
    spec: "750 W · 3000 U/min · 2,39 Nm",
    faultText: "Überstrom / Antriebsalarm",
    ref: "Seite 22 · §5.4",
    stock: "Lieferant · 5 Werktage",
  },
};

const PARTS_FR: Record<PartId, Part> = {
  sensor: {
    ...PARTS_TR.sensor,
    name: "Capteur de pression",
    chip: "Capteur",
    faultText: "Signal de pression faible / absent",
    ref: "Page 14 · §4.2",
    stock: "En stock · 2 jours ouvrés",
  },
  panel: {
    ...PARTS_TR.panel,
    name: "Pupitre de commande",
    chip: "Pupitre",
    spec: '7" IHM tactile · PROFINET',
    faultText: "Délai de communication API dépassé",
    ref: "Page 9 · §3.1",
    stock: "En stock · 3 jours ouvrés",
  },
  servo: {
    ...PARTS_TR.servo,
    name: "Servomoteur principal",
    chip: "Servo",
    spec: "750 W · 3000 tr/min · 2,39 Nm",
    faultText: "Surintensité / alarme variateur",
    ref: "Page 22 · §5.4",
    stock: "Fournisseur · 5 jours ouvrés",
  },
};

const PARTS_IT: Record<PartId, Part> = {
  sensor: {
    ...PARTS_TR.sensor,
    name: "Sensore di pressione",
    chip: "Sensore",
    spec: "0–10 bar · nominale 6,0 bar · M12",
    faultText: "Segnale di pressione basso / assente",
    ref: "Pagina 14 · §4.2",
    stock: "Disponibile · 2 giorni lavorativi",
  },
  panel: {
    ...PARTS_TR.panel,
    name: "Pannello di controllo",
    chip: "Pannello",
    spec: 'HMI touch 7" · PROFINET',
    faultText: "Timeout comunicazione PLC",
    ref: "Pagina 9 · §3.1",
    stock: "Disponibile · 3 giorni lavorativi",
  },
  servo: {
    ...PARTS_TR.servo,
    name: "Servomotore principale",
    chip: "Servo",
    spec: "750 W · 3000 giri/min · 2,39 Nm",
    faultText: "Sovracorrente / allarme azionamento",
    ref: "Pagina 22 · §5.4",
    stock: "Fornitore · 5 giorni lavorativi",
  },
};

const PARTS_ES: Record<PartId, Part> = {
  sensor: {
    ...PARTS_TR.sensor,
    name: "Sensor de presión",
    chip: "Sensor",
    spec: "0–10 bar · nominal 6,0 bar · M12",
    faultText: "Señal de presión baja / ausente",
    ref: "Página 14 · §4.2",
    stock: "En stock · 2 días hábiles",
  },
  panel: {
    ...PARTS_TR.panel,
    name: "Panel de control",
    chip: "Panel",
    spec: 'HMI táctil de 7" · PROFINET',
    faultText: "Tiempo de espera de comunicación PLC agotado",
    ref: "Página 9 · §3.1",
    stock: "En stock · 3 días hábiles",
  },
  servo: {
    ...PARTS_TR.servo,
    name: "Servomotor principal",
    chip: "Servo",
    spec: "750 W · 3000 rpm · 2,39 Nm",
    faultText: "Sobrecorriente / alarma del variador",
    ref: "Página 22 · §5.4",
    stock: "Proveedor · 5 días hábiles",
  },
};

const PARTS_AR: Record<PartId, Part> = {
  sensor: {
    ...PARTS_TR.sensor,
    name: "حساس الضغط",
    chip: "الحساس",
    spec: "0–10 بار · القيمة الاسمية 6.0 بار · M12",
    faultText: "إشارة الضغط منخفضة / مفقودة",
    ref: "الصفحة 14 · القسم 4.2",
    stock: "متوفر · يوما عمل",
  },
  panel: {
    ...PARTS_TR.panel,
    name: "لوحة التحكم",
    chip: "اللوحة",
    spec: 'شاشة لمس HMI مقاس 7" · PROFINET',
    faultText: "انتهاء مهلة اتصال PLC",
    ref: "الصفحة 9 · القسم 3.1",
    stock: "متوفر · 3 أيام عمل",
  },
  servo: {
    ...PARTS_TR.servo,
    name: "محرك السيرفو الرئيسي",
    chip: "السيرفو",
    spec: "750 واط · 3000 دورة/دقيقة · 2.39 نيوتن·متر",
    faultText: "تيار زائد / إنذار وحدة التشغيل",
    ref: "الصفحة 22 · القسم 5.4",
    stock: "من المورّد · 5 أيام عمل",
  },
};

export const PARTS: Record<GuideLang, Record<PartId, Part>> = {
  TR: PARTS_TR,
  EN: PARTS_EN,
  DE: PARTS_DE,
  FR: PARTS_FR,
  IT: PARTS_IT,
  ES: PARTS_ES,
  AR: PARTS_AR,
};

/** Simülatörün telefon dışındaki metinleri: sitenin dilinde gösterilir. */
export const SIM = {
  tr: {
    label: "MAKİNE ETİKETİ",
    scanned: "TARANDI",
    caption: "Örnek ürün sayfası — dili değiştirip sekmelere dokunarak inceleyin",
    phoneLang: "Telefon dili",
    replay: "Simülasyonu yeniden oynat",
  },
  en: {
    label: "MACHINE LABEL",
    scanned: "SCANNED",
    caption: "Sample product page — switch the language and tap the tabs to explore",
    phoneLang: "Phone language",
    replay: "Replay simulation",
  },
  // TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
  de: {
    label: "MASCHINENSCHILD",
    scanned: "GESCANNT",
    caption: "Beispiel-Produktseite — Sprache wechseln und Reiter antippen",
    phoneLang: "Telefonsprache",
    replay: "Simulation erneut abspielen",
  },
  fr: {
    label: "PLAQUE MACHINE",
    scanned: "SCANNÉ",
    caption: "Exemple de page produit — changez de langue et touchez les onglets pour l’explorer",
    phoneLang: "Langue du téléphone",
    replay: "Rejouer la simulation",
  },
  it: {
    label: "TARGHETTA MACCHINA",
    scanned: "SCANSIONATO",
    caption: "Pagina prodotto di esempio — cambiate lingua e toccate le schede per esplorarla",
    phoneLang: "Lingua del telefono",
    replay: "Riproducete di nuovo la simulazione",
  },
  es: {
    label: "PLACA DE LA MÁQUINA",
    scanned: "ESCANEADO",
    caption: "Página de producto de ejemplo — cambie el idioma y toque las pestañas para explorarla",
    phoneLang: "Idioma del teléfono",
    replay: "Repetir la simulación",
  },
} as const satisfies Record<Locale, unknown>;
