import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/providers/motion-provider";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { MobileCta } from "@/components/site/mobile-cta";
import { SITE_URL } from "@/lib/site";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Mechadux — 2023/1230/AB Uyumlu Dijital Kılavuz ve Servis Platformu",
    template: "%s | Mechadux",
  },
  description:
    "Makine ve ekipman üreticileri için kalıcı QR ile erişilen çok dilli dijital kılavuz, kaynaklı servis asistanı ve 3D/WebAR ürün sunumu. 2023/1230/AB Makine Yönetmeliği'ne hazır.",
  metadataBase: new URL(SITE_URL),
  openGraph: { type: "website", locale: "tr_TR", siteName: "Mechadux" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0C1A2E",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={fontVariables}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
        >
          İçeriğe geç
        </a>
        <MotionProvider>
          <Header />
          <main id="icerik" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileCta />
        </MotionProvider>
      </body>
    </html>
  );
}
