/**
 * Dil yapılandırması. Türkçe varsayılan dildir ve önek almaz; diğer diller kendi önekleri altındadır
 * (/en, /de, /fr, /it, /es). Rota yolları dile göre farklıdır (ör. /cozumler ↔ /en/solutions ↔ /de/loesungen).
 */
export const LOCALES = ["tr", "en", "de", "fr", "it", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "tr";

/** Dil menüsünde her dil kendi adıyla görünür. */
export const LOCALE_NAME: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
  es: "Español",
};

export const ROUTES = {
  home: { tr: "/", en: "/en", de: "/de", fr: "/fr", it: "/it", es: "/es" },
  solutions: { tr: "/cozumler", en: "/en/solutions", de: "/de/loesungen", fr: "/fr/solutions", it: "/it/soluzioni", es: "/es/soluciones" },
  industries: { tr: "/sektorler", en: "/en/industries", de: "/de/branchen", fr: "/fr/secteurs", it: "/it/settori", es: "/es/sectores" },
  regulation: {
    tr: "/mevzuat-2027",
    en: "/en/regulation-2027",
    de: "/de/verordnung-2027",
    fr: "/fr/reglement-2027",
    it: "/it/regolamento-2027",
    es: "/es/reglamento-2027",
  },
  packages: { tr: "/paketler", en: "/en/packages", de: "/de/pakete", fr: "/fr/offres", it: "/it/pacchetti", es: "/es/paquetes" },
  company: { tr: "/kurumsal", en: "/en/company", de: "/de/unternehmen", fr: "/fr/entreprise", it: "/it/azienda", es: "/es/empresa" },
  partners: {
    tr: "/cozum-ortakligi",
    en: "/en/partner-program",
    de: "/de/partnerprogramm",
    fr: "/fr/programme-partenaires",
    it: "/it/programma-partner",
    es: "/es/programa-de-socios",
  },
  contact: { tr: "/iletisim", en: "/en/contact", de: "/de/kontakt", fr: "/fr/contact", it: "/it/contatti", es: "/es/contacto" },
  legal: { tr: "/yasal", en: "/en/legal", de: "/de/rechtliches", fr: "/fr/juridique", it: "/it/legale", es: "/es/legal" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof ROUTES;

/** Sayfa yolu; `sub` alt yol (ör. sektör slug'ı), `hash` sayfa içi çapa. */
export function path(key: RouteKey, locale: Locale, sub?: string, hash?: string): string {
  let p: string = ROUTES[key][locale];
  if (sub) p = `${p}/${sub}`;
  if (hash) p = `${p}#${hash}`;
  return p;
}

/** Sorgu parametresi adı: iletişim formunda paket ön seçimi. */
export const PACKAGE_PARAM: Record<Locale, string> = {
  tr: "paket",
  en: "package",
  de: "paket",
  fr: "offre",
  it: "pacchetto",
  es: "paquete",
};

export const HTML_LANG: Record<Locale, string> = { tr: "tr", en: "en", de: "de", fr: "fr", it: "it", es: "es" };
export const OG_LOCALE: Record<Locale, string> = {
  tr: "tr_TR",
  en: "en_US",
  de: "de_DE",
  fr: "fr_FR",
  it: "it_IT",
  es: "es_ES",
};

/** Formdan gelen dil değerini doğrular. */
export const isLocale = (v: unknown): v is Locale => typeof v === "string" && (LOCALES as readonly string[]).includes(v);
