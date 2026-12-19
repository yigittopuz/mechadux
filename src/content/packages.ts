/*
 * Paketler: tek seferlik kurulum + 12 aylık abonelik.
 * TODO: Fiyatlar netleşince `price` alanı eklenecek; şimdilik teklif üzerine.
 */

export type Package = {
  id: string;
  name: string;
  tag?: string;
  who: string;
  features: string[];
  featured?: boolean;
};

export const PACKAGES: Package[] = [
  {
    id: "3d-satis",
    name: "3D ve Satış Hızlandırıcı",
    who: "Pergola, mobilya, HORECA ve medikal cihaz satıcıları",
    features: [
      "1:1 WebAR ve WhatsApp paylaşım linki",
      "Ürün fotoğrafı veya CAD'den 3D model hazırlığı",
      "Bayiler için sonsuz raf görünümü",
      "Potansiyel müşteri bildirimi",
    ],
  },
  {
    id: "uyum-ai-starter",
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
  {
    id: "ai-servis-pro",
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
    featured: true,
  },
  {
    id: "tam-urun-merkezi",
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
];

export const getPackage = (id: string) => PACKAGES.find((p) => p.id === id);

/** Karşılaştırma tablosu: değerler PACKAGES sırasıyla (true / false / metin). */
export const COMPARISON: { group: string; rows: { label: string; values: (boolean | string)[] }[] }[] = [
  {
    group: "Dijital kılavuz",
    rows: [
      { label: "Kalıcı QR ve kendi alt alan adınız", values: [true, true, true, true] },
      { label: "Telefon diline göre otomatik açılan çok dilli kılavuz", values: [false, true, true, true] },
      { label: "Revizyon geçmişi ve çevrimdışı PDF", values: [false, true, true, true] },
      { label: "Baskıya hazır güvenlik föyü", values: [false, true, true, true] },
    ],
  },
  {
    group: "Servis asistanı",
    rows: [
      { label: "Kılavuz kaynaklı soru-cevap", values: [false, true, true, true] },
      { label: "Fotoğraftan arıza ve parça tanıma", values: [false, false, true, true] },
      { label: "Türkçe özetli servis aktarımı", values: [false, false, true, true] },
    ],
  },
  {
    group: "3D ve WebAR",
    rows: [
      { label: "1:1 WebAR ve paylaşım linki", values: [true, false, false, true] },
      { label: "3D parça seçici", values: [false, false, false, true] },
      { label: "Bayi ağı yönetimi", values: [false, false, false, true] },
    ],
  },
  {
    group: "Raporlama",
    rows: [
      { label: "Potansiyel müşteri bildirimi", values: [true, false, false, true] },
      { label: "Aylık arıza dağılım raporu", values: [false, false, true, true] },
      { label: "Yönetim özet karnesi", values: [false, false, true, true] },
    ],
  },
];
