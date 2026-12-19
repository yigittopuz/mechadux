import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mechadux",
    short_name: "Mechadux",
    description: "2023/1230/AB uyumlu dijital kılavuz, kaynaklı servis asistanı ve 3D/WebAR ürün sunumu.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#0C1A2E",
    lang: "tr",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
