/** Hero simülatörü demo verisi — K-420 Otomatik Paketleme Makinesi. */

export const PRODUCT = {
  name: "K-420 Otomatik Paketleme Makinesi",
  short: "K-420",
  rev: "REV 2.4",
  url: "qr.mechadux.com/p/k-420-paketleme",
  serial: "SN 24-0117",
} as const;

export type GuideLang = "TR" | "DE" | "EN" | "FR";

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
};

export const AI_CHAT = {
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
  handoff: "Türkçe Özetle Servise Aktar",
  handoffChannel: "WhatsApp",
  handoffDone: "Servise iletildi · Talep #SR-2417 · Türkçe özet + Sayfa 14 kaynağı eklendi",
} as const;

export type PartId = "sensor" | "panel" | "servo";

export const PARTS: Record<
  PartId,
  {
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
  }
> = {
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
