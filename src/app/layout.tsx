import type { Metadata, Viewport } from "next";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { MotionProvider } from "@/components/providers/motion-provider";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mechadux — 2023/1230/AB Uyumlu Dijital Ürün Pasaportu",
  description:
    "Tek kalıcı QR kod: 20 Ocak 2027 Makine Emniyeti Yönetmeliği uyumlu çok dilli kılavuz, sayfa kaynaklı AI teknik servis ve 1:1 WebAR.",
  metadataBase: new URL("https://mechadux.com"),
};

export const viewport: Viewport = {
  themeColor: "#0B111B",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={fontVariables}>
      <body className="min-h-dvh">
        <MotionProvider>
          <LenisProvider>{children}</LenisProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
