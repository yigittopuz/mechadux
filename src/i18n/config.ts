/**
 * Dil yapılandırması. Türkçe varsayılan dildir ve önek almaz; İngilizce /en altındadır.
 * Rota yolları dile göre farklıdır (ör. /cozumler ↔ /en/solutions).
 */
export const LOCALES = ["tr", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "tr";

export const ROUTES = {
  home: { tr: "/", en: "/en" },
  solutions: { tr: "/cozumler", en: "/en/solutions" },
  industries: { tr: "/sektorler", en: "/en/industries" },
  regulation: { tr: "/mevzuat-2027", en: "/en/regulation-2027" },
  packages: { tr: "/paketler", en: "/en/packages" },
  company: { tr: "/kurumsal", en: "/en/company" },
  partners: { tr: "/cozum-ortakligi", en: "/en/partner-program" },
  contact: { tr: "/iletisim", en: "/en/contact" },
  legal: { tr: "/yasal", en: "/en/legal" },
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
export const PACKAGE_PARAM: Record<Locale, string> = { tr: "paket", en: "package" };

export const HTML_LANG: Record<Locale, string> = { tr: "tr", en: "en" };
export const OG_LOCALE: Record<Locale, string> = { tr: "tr_TR", en: "en_US" };
