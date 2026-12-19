import type { ReactNode } from "react";
import { fontVariables } from "@/app/fonts";
import "@/app/globals.css";
import { MotionProvider } from "@/components/providers/motion-provider";
import { HTML_LANG, type Locale } from "@/i18n/config";
import { UI } from "@/i18n/ui";
import { Footer } from "./footer";
import { Header } from "./header";
import { MobileCta } from "./mobile-cta";

/** Her dilin kök düzeni bu kabuğu kullanır: <html lang>, header, footer, mobil iletişim çubuğu. */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={HTML_LANG[locale]} className={fontVariables} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
        >
          {UI[locale].skip}
        </a>
        <MotionProvider>
          <Header locale={locale} />
          <main id="icerik" className="flex-1">
            {children}
          </main>
          <Footer locale={locale} />
          <MobileCta locale={locale} />
        </MotionProvider>
      </body>
    </html>
  );
}
