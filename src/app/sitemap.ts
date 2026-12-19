import type { MetadataRoute } from "next";
import { LEGAL_DOCS, LEGAL_DRAFT } from "@/content/legal";
import { SECTORS } from "@/content/sectors";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/cozumler",
    "/sektorler",
    ...SECTORS.map((s) => `/sektorler/${s.slug}`),
    "/mevzuat-2027",
    "/paketler",
    "/kurumsal",
    "/cozum-ortakligi",
    "/iletisim",
    // Yasal metinler taslak olduğu sürece dizine eklenmez
    ...(LEGAL_DRAFT ? [] : Object.keys(LEGAL_DOCS).map((k) => `/yasal/${k}`)),
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}
