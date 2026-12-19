/** Hero simülatörü demo verisi — K-420 Otomatik Paketleme Makinesi. */
import type { Locale } from "@/i18n/config";

export const PRODUCT = {
  name: { tr: "K-420 Otomatik Paketleme Makinesi", en: "K-420 Automatic Packaging Machine" },
  short: "K-420",
  rev: "REV 2.4",
  url: "qr.mechadux.com/p/k-420-paketleme",
  serial: "SN 24-0117",
} as const;

export type GuideLang = "TR" | "DE" | "EN" | "FR" | "AR";

/** Sağdan sola yazılan kılavuz dilleri. */
export const RTL_LANGS: GuideLang[] = ["AR"];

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
    title: "K-420 Automatische Verpackungsmaschine — Betriebsanleitung",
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

// TODO: DE, FR ve AR sohbet metinleri yayın öncesi ana dil konuşurlarına kontrol ettirilmeli.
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
    handoffDone: "تم الإرسال إلى الصيانة · الطلب #SR-2417 · أُرفق الملخص ومصدر الصفحة 14",
  },
};

/** Sitenin dilinde servis ekibine giden özet (sohbet başka bir dildeyse gösterilir). */
export const HANDOFF_SUMMARY: Record<Locale, { title: string; text: (lang: GuideLang) => string }> = {
  tr: {
    title: "Servis ekibinize giden özet",
    text: (lang) =>
      `${{ TR: "Türkçe", DE: "Almanca", EN: "İngilizce", FR: "Fransızca", AR: "Arapça" }[lang]} soru · K-420 · E-14 basınç sensörü hatası. Kılavuz §4.2'deki 4 adım önerildi; sorun sürerse PS-01 sensörü (P/N 420-PS-01) değişimi gerekebilir.`,
  },
  en: {
    title: "Summary sent to your service team",
    text: (lang) =>
      `Question in ${{ TR: "Turkish", DE: "German", EN: "English", FR: "French", AR: "Arabic" }[lang]} · K-420 · E-14 pressure sensor fault. The 4 steps in manual §4.2 were suggested; if the fault persists, sensor PS-01 (P/N 420-PS-01) may need replacing.`,
  },
};

/** Sitenin dilindeki varsayılan telefon/kılavuz dili. */
export const DEFAULT_LANG: Record<Locale, GuideLang> = { tr: "TR", en: "EN" };

export type PartId = "sensor" | "panel" | "servo";

type Part = {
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

export const PARTS: Record<Locale, Record<PartId, Part>> = { tr: PARTS_TR, en: PARTS_EN };

/** Simülatör arayüz metinleri. */
export const SIM = {
  tr: {
    tabs: { guide: "Kılavuz", ai: "AI Destek", "3d": "3D & AR" },
    tablist: "Ürün merkezi",
    label: "MAKİNE ETİKETİ",
    scanned: "TARANDI",
    passport: "DİJİTAL ÜRÜN PASAPORTU",
    caption: "Örnek ürün sayfası — sekmelere dokunarak inceleyin",
    phoneLang: "Telefon dili",
    replay: "Simülasyonu yeniden oynat",
    iso: "İZOMETRİK",
    scale: "ÖLÇEK 1:20 · MM",
    selected: "PARÇA SEÇİLDİ",
    tapPins: "PİNLERE DOKUNUN",
    closeCard: "Parça kartını kapat",
    spareRequest: "Yedek Parça Talebi",
    arHint: "Gerçek cihazda kamera açılır, K-420 zemine 1:1 ölçekte yerleşir.",
    arCta: "Mekânında Gör (1:1 AR)",
    drawing: "K-420 Otomatik Paketleme Makinesi izometrik teknik çizimi",
  },
  en: {
    tabs: { guide: "Manual", ai: "AI Support", "3d": "3D & AR" },
    tablist: "Product hub",
    label: "MACHINE LABEL",
    scanned: "SCANNED",
    passport: "DIGITAL PRODUCT PASSPORT",
    caption: "Sample product page — tap the tabs to explore",
    phoneLang: "Phone language",
    replay: "Replay simulation",
    iso: "ISOMETRIC",
    scale: "SCALE 1:20 · MM",
    selected: "PART SELECTED",
    tapPins: "TAP THE PINS",
    closeCard: "Close part card",
    spareRequest: "Request Spare Part",
    arHint: "On a real device the camera opens and the K-420 is placed on the floor at 1:1 scale.",
    arCta: "View in Your Space (1:1 AR)",
    drawing: "Isometric technical drawing of the K-420 Automatic Packaging Machine",
  },
} as const satisfies Record<Locale, unknown>;
