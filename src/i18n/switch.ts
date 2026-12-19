import { translateLegalSlug } from "@/content/legal";
import { translateSectorSlug } from "@/content/sectors";
import { ROUTES, type Locale, type RouteKey } from "./config";

/** Geçerli yolun diğer dildeki karşılığı (dil geçiş bağlantısı için). Bilinmeyen yolda o dilin ana sayfası. */
export function switchLocalePath(pathname: string, from: Locale, to: Locale): string {
  const keys = (Object.keys(ROUTES) as RouteKey[]).filter((k) => k !== "home");
  for (const key of keys) {
    const base: string = ROUTES[key][from];
    if (pathname !== base && !pathname.startsWith(`${base}/`)) continue;
    const target: string = ROUTES[key][to];
    const sub = pathname.slice(base.length + 1);
    if (!sub) return target;
    const translated =
      key === "industries"
        ? translateSectorSlug(sub, from, to)
        : key === "legal"
          ? translateLegalSlug(sub, from, to)
          : undefined;
    return translated ? `${target}/${translated}` : target;
  }
  return ROUTES.home[to];
}
