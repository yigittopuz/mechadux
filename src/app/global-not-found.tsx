import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { SITE_URL } from "@/lib/site";
import { NotFoundView } from "@/views/status";

export const viewport: Viewport = { themeColor: "#0C1A2E", viewportFit: "cover" };

export const metadata: Metadata = { title: "404 | Mechadux", robots: { index: false }, metadataBase: new URL(SITE_URL) };

/** Hiçbir rotaya uymayan adresler: varsayılan dil (Türkçe) kabuğuyla 404. */
export default function GlobalNotFound() {
  return (
    <SiteShell locale="tr">
      <NotFoundView locale="tr" />
    </SiteShell>
  );
}
