import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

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

export const fontVariables = [fontSans.variable, fontMono.variable].join(" ");
