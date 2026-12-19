import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";

// IBM Plex: mühendislik/kurumsal karakterli, sakin bir grotesk. latin-ext Türkçe için zorunlu.

export const fontSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  variable: "--font-plex-sans",
  display: "swap",
});

export const fontMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

// Yalnızca Arapça kılavuz örneğinde (lang="ar") kullanılır; ön yükleme yok, dosya yalnızca gerektiğinde iner.
export const fontArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});

export const fontVariables = [fontSans.variable, fontMono.variable, fontArabic.variable].join(" ");
