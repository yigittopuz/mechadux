import { NextResponse, type NextRequest } from "next/server";
import { LOCALES, ROUTES, type Locale } from "@/i18n/config";
import { getLegalDoc } from "@/content/legal";
import { getSector } from "@/content/sectors";

/*
 * Bilinmeyen sektör ve yasal sayfa adreslerine gerçek 404 durum kodu.
 * Cache Components açıkken sayfa içindeki notFound() yanıt akışı başladıktan sonra çalışır;
 * kullanıcı 404 sayfasını görür ama durum kodu 200 kalır ("soft 404"). Proxy sayfa çizilmeden
 * önce çalıştığı için adresi eşleşmeyen bir yola yeniden yazar; o yol 404 ile döner.
 */

const CHECKS: { prefix: string; locale: Locale; exists: (l: Locale, slug: string) => boolean }[] = LOCALES.flatMap((l) => [
  { prefix: `${ROUTES.industries[l]}/`, locale: l, exists: (lc: Locale, s: string) => !!getSector(lc, s) },
  { prefix: `${ROUTES.legal[l]}/`, locale: l, exists: (lc: Locale, s: string) => !!getLegalDoc(lc, s) },
]);

/** Eşleşmeyen yollar: Türkçe için global 404, diğer diller için kendi önekleri altındaki 404. */
const notFoundPath = (l: Locale) => (l === "tr" ? "/__bulunamadi" : `${ROUTES.home[l]}/__not-found`);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const route = CHECKS.find((r) => pathname.startsWith(r.prefix));
  if (!route) return NextResponse.next();

  let slug = pathname.slice(route.prefix.length).replace(/\/$/, "");
  try {
    slug = decodeURIComponent(slug);
  } catch {
    // bozuk kodlama: bilinmeyen adres gibi davran
  }
  if (route.exists(route.locale, slug)) return NextResponse.next();

  return NextResponse.rewrite(new URL(notFoundPath(route.locale), request.url));
}

// Eşleştirici derleme anında okunur; sabit dizi olmalı (ROUTES ile aynı tutulur).
export const config = {
  matcher: [
    "/sektorler/:slug",
    "/yasal/:slug",
    "/en/industries/:slug",
    "/en/legal/:slug",
    "/de/branchen/:slug",
    "/de/rechtliches/:slug",
    "/fr/secteurs/:slug",
    "/fr/juridique/:slug",
    "/it/settori/:slug",
    "/it/legale/:slug",
    "/es/sectores/:slug",
    "/es/legal/:slug",
  ],
};
