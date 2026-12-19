import type { MetadataRoute } from "next";
import { LEGAL_DOCS, LEGAL_DRAFT, translateLegalSlug } from "@/content/legal";
import { getSectors, translateSectorSlug } from "@/content/sectors";
import { LOCALES, path, type Locale, type RouteKey } from "@/i18n/config";
import { SITE_URL } from "@/lib/site";

type Entry = { key: RouteKey; sub?: Record<Locale, string | undefined> };

/** Her sayfa iki dildeki karşılığıyla (hreflang) birlikte listelenir. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Entry[] = [
    { key: "home" },
    { key: "solutions" },
    { key: "industries" },
    ...getSectors("tr").map((s) => ({
      key: "industries" as const,
      sub: { tr: s.slug, en: translateSectorSlug(s.slug, "tr", "en") },
    })),
    { key: "regulation" },
    { key: "packages" },
    { key: "company" },
    { key: "partners" },
    { key: "contact" },
    // Yasal metinler taslak olduğu sürece dizine eklenmez
    ...(LEGAL_DRAFT
      ? []
      : LEGAL_DOCS.tr.map((d) => ({
          key: "legal" as const,
          sub: { tr: d.slug, en: translateLegalSlug(d.slug, "tr", "en") },
        }))),
  ];

  const url = (e: Entry, l: Locale) => `${SITE_URL}${path(e.key, l, e.sub?.[l])}`.replace(/\/$/, "");
  return entries.flatMap((e) => {
    const languages = Object.fromEntries(LOCALES.map((l) => [l, url(e, l)]));
    return LOCALES.map((l) => ({ url: url(e, l), alternates: { languages } }));
  });
}
