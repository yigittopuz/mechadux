import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { LOCALES, OG_LOCALE, path, type Locale, type RouteKey } from "./config";

/**
 * Paylaşım görseli. Sayfa düzeyindeki `openGraph` kök düzenin görselini ezdiği için
 * her sayfada açıkça verilir (dosyalar: src/app/opengraph-image.png, src/app/en/opengraph-image.png).
 */
const OG_IMAGE: Record<Locale, { url: string; width: number; height: number; alt: string }> = {
  tr: {
    url: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: "Mechadux — 2023/1230/AB uyumlu dijital kılavuz, teknik servis ve 3D ürün sunumu",
  },
  en: {
    url: "/en/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: "Mechadux — digital instructions, technical service and 3D product presentation ready for EU Regulation 2023/1230",
  },
};

const BASE: Record<Locale, { title: string; description: string }> = {
  tr: {
    title: "Mechadux — 2023/1230/AB Uyumlu Dijital Kılavuz ve Servis Platformu",
    description:
      "Makine ve ekipman üreticileri için kalıcı QR'lı çok dilli dijital kılavuz, kaynaklı servis asistanı ve 3D/WebAR ürün sunumu. 2023/1230/AB'ye hazır.",
  },
  en: {
    title: "Mechadux — Digital Instructions and Service for EU 2023/1230",
    description:
      "Multilingual digital instructions behind a permanent QR code, a source-cited service assistant and 3D/WebAR for machinery makers. Ready for EU Regulation 2023/1230.",
  },
};

/** Kök düzen meta verisi (her dilin kendi kök düzeni kullanır). */
export function rootMetadata(locale: Locale): Metadata {
  return {
    title: { default: BASE[locale].title, template: "%s | Mechadux" },
    description: BASE[locale].description,
    metadataBase: new URL(SITE_URL),
    openGraph: { type: "website", locale: OG_LOCALE[locale], siteName: "Mechadux", images: [OG_IMAGE[locale]] },
    twitter: { card: "summary_large_image", images: [OG_IMAGE[locale].url] },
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
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      siteName: "Mechadux",
      url: href(locale),
      images: [OG_IMAGE[locale]],
    },
    twitter: { card: "summary_large_image", images: [OG_IMAGE[locale].url] },
  };
}
