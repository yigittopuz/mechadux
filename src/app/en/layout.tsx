import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { rootMetadata } from "@/i18n/metadata";

export const metadata: Metadata = rootMetadata("en");

export const viewport: Viewport = { themeColor: "#0C1A2E", viewportFit: "cover" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
