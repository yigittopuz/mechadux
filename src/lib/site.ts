import type { Locale } from "@/i18n/config";

/**
 * Site geneli sabitler.
 * TODO: WHATSAPP_NUMBER gerçek iş hattıyla değiştirilecek (ülke kodu dahil, + ve boşluk olmadan).
 */
export const WHATSAPP_NUMBER = "905000000000";

export const SITE_URL = "https://mechadux.com";

export const REGULATION = {
  code: { tr: "2023/1230/AB", en: "2023/1230/EU", de: "(EU) 2023/1230", fr: "(UE) 2023/1230", it: "(UE) 2023/1230", es: "(UE) 2023/1230" },
  effective: "2027-01-20T00:00:00+01:00",
  effectiveLabel: {
    tr: "20 Ocak 2027",
    en: "20 January 2027",
    de: "20. Januar 2027",
    fr: "20 janvier 2027",
    it: "20 gennaio 2027",
    es: "20 de enero de 2027",
  },
} as const satisfies Record<string, string | Record<Locale, string>>;

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message.replace(/\u00AD/g, ""))}`;
}

export const DEMO_MESSAGE: Record<Locale, string> = {
  tr: "Merhaba, Mechadux demosu istiyorum. Makinemizin kılavuzunu/ürün fotoğrafını göndereceğim.",
  en: "Hello, I would like a Mechadux demo. I will send our machine's manual/product photo.",
  de: "Guten Tag, ich möchte eine Mechadux-Demo. Ich sende die Betriebsanleitung bzw. ein Produktfoto unserer Maschine.",
  fr: "Bonjour, je souhaite une démo Mechadux. J'envoie la notice ou une photo produit de notre machine.",
  it: "Buongiorno, vorrei una demo di Mechadux. Invio il manuale o una foto del prodotto della nostra macchina.",
  es: "Hola, quisiera una demo de Mechadux. Enviaré el manual o una foto del producto de nuestra máquina.",
};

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
  hours: {
    tr: "Hafta içi 09:00–18:00 (TSİ)",
    en: "Weekdays 09:00–18:00 (UTC+3)",
    de: "Werktags 09:00–18:00 (UTC+3)",
    fr: "En semaine 09:00–18:00 (UTC+3)",
    it: "Giorni feriali 09:00–18:00 (UTC+3)",
    es: "Días laborables 09:00–18:00 (UTC+3)",
  },
} as const;

export const isPlaceholder = (v: string) => v.startsWith("[");
