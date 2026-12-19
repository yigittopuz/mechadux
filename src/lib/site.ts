/**
 * Site geneli sabitler.
 * TODO: WHATSAPP_NUMBER gerçek iş hattıyla değiştirilecek (ülke kodu dahil, + ve boşluk olmadan).
 */
export const WHATSAPP_NUMBER = "905000000000";

export const SITE_URL = "https://mechadux.com";

export const REGULATION = {
  code: "2023/1230/AB",
  effective: "2027-01-20T00:00:00+01:00",
  effectiveLabel: "20 Ocak 2027",
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEMO_MESSAGE =
  "Merhaba, Mechadux demosu istiyorum. Makinemizin kılavuzunu/ürün fotoğrafını göndereceğim.";

/**
 * Şirket bilgileri.
 * TODO: Köşeli parantezli tüm alanlar gerçek bilgilerle değiştirilecek.
 * Köşeli parantezle başlayan değerler arayüzde link olmadan, yer tutucu olarak gösterilir.
 */
export const COMPANY = {
  brand: "Mechadux",
  legalName: "[Ticari Ünvan]",
  address: "[Açık adres], [İlçe] / [İl], Türkiye",
  phone: "[+90 000 000 00 00]",
  email: "[e-posta adresi]",
  mersis: "[MERSİS No]",
  taxOffice: "[Vergi Dairesi / Vergi No]",
  hours: "Hafta içi 09:00–18:00 (TSİ)",
} as const;

export const isPlaceholder = (v: string) => v.startsWith("[");
