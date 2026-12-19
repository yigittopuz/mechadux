import { NextResponse, type NextRequest } from "next/server";
import type { Locale } from "@/i18n/config";
import { getLegalDoc } from "@/content/legal";
import { getSector } from "@/content/sectors";

/*
 * Bilinmeyen sektör ve yasal sayfa adreslerine gerçek 404 durum kodu.
 * Cache Components açıkken sayfa içindeki notFound() yanıt akışı başladıktan sonra çalışır;
 * kullanıcı 404 sayfasını görür ama durum kodu 200 kalır ("soft 404"). Proxy sayfa çizilmeden
 * önce çalıştığı için adresi eşleşmeyen bir yola yeniden yazar; o yol 404 ile döner.
 */

const ROUTES: { prefix: string; locale: Locale; exists: (l: Locale, slug: string) => boolean }[] = [
  { prefix: "/sektorler/", locale: "tr", exists: (l, s) => !!getSector(l, s) },
  { prefix: "/en/industries/", locale: "en", exists: (l, s) => !!getSector(l, s) },
  { prefix: "/yasal/", locale: "tr", exists: (l, s) => !!getLegalDoc(l, s) },
  { prefix: "/en/legal/", locale: "en", exists: (l, s) => !!getLegalDoc(l, s) },
];

/** Eşleşmeyen yollar: Türkçe için global 404, İngilizce için /en altındaki 404. */
const NOT_FOUND: Record<Locale, string> = { tr: "/__bulunamadi", en: "/en/__not-found" };

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const route = ROUTES.find((r) => pathname.startsWith(r.prefix));
  if (!route) return NextResponse.next();

  let slug = pathname.slice(route.prefix.length).replace(/\/$/, "");
  try {
    slug = decodeURIComponent(slug);
  } catch {
    // bozuk kodlama: bilinmeyen adres gibi davran
  }
  if (route.exists(route.locale, slug)) return NextResponse.next();

  return NextResponse.rewrite(new URL(NOT_FOUND[route.locale], request.url));
}

export const config = {
  matcher: ["/sektorler/:slug", "/yasal/:slug", "/en/industries/:slug", "/en/legal/:slug"],
};
