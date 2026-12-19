import type { Locale } from "@/i18n/config";

/*
 * Paketler: tek seferlik kurulum + 12 aylık abonelik.
 * Paket kimlikleri (id) iki dilde aynıdır; iletişim formundaki ön seçim bu kimliği kullanır.
 * TODO: Fiyatlar netleşince `price` alanı eklenecek; şimdilik teklif üzerine.
 */

type PackageText = { name: string; tag?: string; who: string; features: string[] };
export type Package = PackageText & { id: string; featured?: boolean };

const DATA: { id: string; featured?: boolean; tr: PackageText; en: PackageText }[] = [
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
    group: { tr: "Dijital kılavuz", en: "Digital instructions" },
    rows: [
      { label: { tr: "Kalıcı QR ve kendi alt alan adınız", en: "Permanent QR and your own subdomain" }, values: [true, true, true, true] },
      { label: { tr: "Telefon diline göre otomatik açılan çok dilli kılavuz", en: "Multilingual manual that opens in the phone's language" }, values: [false, true, true, true] },
      { label: { tr: "Revizyon geçmişi ve çevrimdışı PDF", en: "Revision history and offline PDF" }, values: [false, true, true, true] },
      { label: { tr: "Baskıya hazır güvenlik föyü", en: "Print-ready safety information sheet" }, values: [false, true, true, true] },
    ],
  },
  {
    group: { tr: "Servis asistanı", en: "Service assistant" },
    rows: [
      { label: { tr: "Kılavuz kaynaklı soru-cevap", en: "Q&A sourced from the manual" }, values: [false, true, true, true] },
      { label: { tr: "Fotoğraftan arıza ve parça tanıma", en: "Fault and part recognition from photos" }, values: [false, false, true, true] },
      { label: { tr: "Türkçe özetli servis aktarımı", en: "Service hand-off with a summary" }, values: [false, false, true, true] },
    ],
  },
  {
    group: { tr: "3D ve WebAR", en: "3D and WebAR" },
    rows: [
      { label: { tr: "1:1 WebAR ve paylaşım linki", en: "1:1 WebAR and shareable link" }, values: [true, false, false, true] },
      { label: { tr: "3D parça seçici", en: "3D part selector" }, values: [false, false, false, true] },
      { label: { tr: "Bayi ağı yönetimi", en: "Dealer network management" }, values: [false, false, false, true] },
    ],
  },
  {
    group: { tr: "Raporlama", en: "Reporting" },
    rows: [
      { label: { tr: "Potansiyel müşteri bildirimi", en: "Lead alerts" }, values: [true, false, false, true] },
      { label: { tr: "Aylık arıza dağılım raporu", en: "Monthly fault distribution report" }, values: [false, false, true, true] },
      { label: { tr: "Yönetim özet karnesi", en: "Executive summary scorecard" }, values: [false, false, true, true] },
    ],
  },
];

export function getComparison(locale: Locale): ComparisonGroup[] {
  return COMPARISON_DATA.map((g) => ({
    group: g.group[locale],
    rows: g.rows.map((r) => ({ label: r.label[locale], values: r.values })),
  }));
}
