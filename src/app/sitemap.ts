import type { MetadataRoute } from "next";
import { LEGAL_DOCS, LEGAL_DRAFT, translateLegalSlug } from "@/content/legal";
import { getSectors, translateSectorSlug } from "@/content/sectors";
import { LOCALES, path, type Locale, type RouteKey } from "@/i18n/config";
import { SITE_URL } from "@/lib/site";

type Entry = { key: RouteKey; sub?: Partial<Record<Locale, string>> };

/** Türkçe slug'ın her dildeki karşılığı. */
const subs = (translate: (slug: string, from: Locale, to: Locale) => string | undefined, slug: string) =>
  Object.fromEntries(LOCALES.map((l) => [l, l === "tr" ? slug : translate(slug, "tr", l)])) as Partial<Record<Locale, string>>;

/** Her sayfa tüm dillerdeki karşılığıyla (hreflang) birlikte listelenir. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Entry[] = [
    { key: "home" },
    { key: "solutions" },
    { key: "industries" },
    ...getSectors("tr").map((s) => ({
      key: "industries" as const,
      sub: subs(translateSectorSlug, s.slug),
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
          sub: subs(translateLegalSlug, d.slug),
        }))),
  ];

  const url = (e: Entry, l: Locale) => `${SITE_URL}${path(e.key, l, e.sub?.[l])}`.replace(/\/$/, "");
  return entries.flatMap((e) => {
    const languages = Object.fromEntries(LOCALES.map((l) => [l, url(e, l)]));
    return LOCALES.map((l) => ({ url: url(e, l), alternates: { languages } }));
  });
}
