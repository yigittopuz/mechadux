import type { MetadataRoute } from "next";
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
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}
