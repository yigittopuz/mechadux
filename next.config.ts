import type { NextConfig } from "next";

/*
 * İçerik güvenlik politikası (yalnızca üretimde; geliştirme sunucusu eval ve websocket kullanır).
 * Site üçüncü taraf betik, font veya görsel yüklemez. Next.js satır içi betikleri nonce olmadan
 * çalıştırdığı için script-src 'unsafe-inline' gerekir; nonce statik sayfaları dinamiğe çevirirdi.
 * Siteye analiz aracı veya harici bir kaynak eklenirse ilgili alan adı buraya eklenmelidir.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy", value: CSP }] : []),
        ],
      },
    ];
  },
  cacheComponents: true,
  // Her dilin kendi kök düzeni var; eşleşmeyen adresler için app/global-not-found.tsx
  experimental: { globalNotFound: true },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
