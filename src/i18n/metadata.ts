import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { LOCALES, OG_LOCALE, path, type Locale, type RouteKey } from "./config";

const BASE: Record<Locale, { title: string; description: string }> = {
  tr: {
    title: "Mechadux — 2023/1230/AB Uyumlu Dijital Kılavuz ve Servis Platformu",
    description:
      "Makine ve ekipman üreticileri için kalıcı QR ile erişilen çok dilli dijital kılavuz, kaynaklı servis asistanı ve 3D/WebAR ürün sunumu. 2023/1230/AB Makine Yönetmeliği'ne hazır.",
  },
  en: {
    title: "Mechadux — Digital Instructions and Service Platform for EU Regulation 2023/1230",
    description:
      "Multilingual digital instructions accessed via a permanent QR code, a source-cited service assistant and 3D/WebAR product presentation for machinery and equipment manufacturers. Ready for the EU Machinery Regulation 2023/1230.",
  },
};

/** Kök düzen meta verisi (her dilin kendi kök düzeni kullanır). */
export function rootMetadata(locale: Locale): Metadata {
  return {
    title: { default: BASE[locale].title, template: "%s | Mechadux" },
    description: BASE[locale].description,
    metadataBase: new URL(SITE_URL),
    openGraph: { type: "website", locale: OG_LOCALE[locale], siteName: "Mechadux" },
    twitter: { card: "summary_large_image" },
  };
}

/**
 * Sayfa meta verisi: başlık, açıklama, canonical ve hreflang alternatifleri.
 * `sub` alt yol; dile göre farklıysa her dil için ayrı verilir (ör. sektör slug'ı).
 */
export function pageMetadata(
  locale: Locale,
  key: RouteKey,
  opts: { title?: string; description?: string; sub?: Partial<Record<Locale, string>>; noindex?: boolean } = {},
): Metadata {
  const href = (l: Locale) => path(key, l, opts.sub?.[l]);
  const languages: Record<string, string> = {};
  for (const l of LOCALES) if (!opts.sub || opts.sub[l]) languages[l] = href(l);
  languages["x-default"] = languages.tr ?? href("tr");
  return {
    ...(opts.title ? { title: opts.title } : {}),
    ...(opts.description ? { description: opts.description } : {}),
    alternates: { canonical: href(locale), languages },
    ...(opts.noindex ? { robots: { index: false } } : {}),
    openGraph: { type: "website", locale: OG_LOCALE[locale], siteName: "Mechadux", url: href(locale) },
  };
}
