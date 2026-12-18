export const LAYERS = [
  { no: "01", short: "Yasal Dijital Kılavuz" },
  { no: "02", short: "Kaynaklı AI Asistan" },
  { no: "03", short: "3D Arıza Seçici & WebAR" },
  { no: "04", short: "Müşteri Sinyali & ROI" },
] as const;

export const REVISIONS = [
  { rev: "REV 2.4", date: "12.11.2026", note: "E-14 tahliye adımı eklendi", current: true },
  { rev: "REV 2.3", date: "03.06.2026", note: "DE/FR çeviri onayı", current: false },
  { rev: "REV 2.2", date: "18.01.2026", note: "Servo bakım periyodu güncellendi", current: false },
] as const;

export const SIGNALS = [
  {
    kind: "lead" as const,
    time: "09:42",
    title: "Münih · Weber GmbH",
    text: "K-420 linkini açtı, 3 kez AR'da inceledi",
    tag: "SICAK MÜŞTERİ",
  },
  {
    kind: "report" as const,
    time: "AYLIK",
    title: "Ar-Ge Raporu",
    text: "Soruların %34'ü E-14 basınç sensörü üzerineydi",
    tag: "ÜRÜN GERİ BİLDİRİMİ",
  },
  {
    kind: "summary" as const,
    time: "ARALIK",
    title: "Yönetici Özeti",
    text: "Bu ay 72 yurt dışı sorusu AI ile çözüldü · Erişim %100",
    tag: "ROI",
  },
];
