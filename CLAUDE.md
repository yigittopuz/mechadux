# CLAUDE.md — Mechadux Tasarım ve Anti-AI-Slop Kuralları

## Kimlik ve Estetik
- Marka: Mechadux (mechadux.com | qr.mechadux.com)
- Konumlandırma: Bir "web ajansı" değil; B2B sanayi, 2027 AB Makine Emniyeti Yönetmeliği (2023/1230/AB) uyumu, kaynaklı AI teknik servis ve 3D/WebAR ürün pasaportu sunan ciddi bir endüstriyel teknoloji platformu.
- Tasarım Dili: "Industrial Precision" (İsviçre mühendislik kataloğu + Hadrian + Linear + Vercel).

## KATI ANTİ-AI-SLOP YASAKLARI (İhlal Edilemez)
1. Varsayılan Inter/Roboto/Arial fontları YASAK.
2. Mor, mavi-mor, pembe neon gradyanlar, arka planda parlayan bulanık glow küreleri (ambient blobs) ve abartılı glassmorphism YASAK.
3. Arayüzde tek bir emoji bile YASAK (yalnızca `lucide-react`, `strokeWidth={1.5}`).
4. Jenerik ortalanmış 3'lü ikon kutuları, kalın `box-shadow` gölgeleri ve aşırı yuvarlatılmış (`rounded-3xl`) çocuksu kartlar YASAK. Kartlar keskin veya hafif yuvarlatılmış (`rounded-md` / `rounded-lg`), 1px ince sınır çizgili olacak.
5. Stok fotoğraf veya el sıkışan yönetici görseli YASAK; tüm görseller interaktif arayüz simülasyonları, teknik CAD/SVG şemaları ve canlı veri kartları olacak.
6. "Geleceği şekillendiriyoruz / Devrim niteliğinde / Kusursuz deneyim" gibi boş AI pazarlama klişeleri YASAK. Yalnızca somut sayılar, mevzuat kodları ve gerçek saha senaryoları yazılacak.

## Renk Sistemi (60-30-10 Disiplini)
- Ana Zemin (Light): #F7F8FA | Kart Yüzeyi: #FFFFFF | İnce Sınır: #E2E6EC
- Teknik Kontrast Bölümleri (Dark): #0B111B | Kart: #121A26 | Sınır: rgba(255,255,255,0.09)
- Ana Metin: #0F172A | İkincil Metin: #475569
- Birincil Vurgu (Logo Mavisi): #2563D9 (hover: #1F4FB0) — yalnızca birincil CTA ve kritik rozetler. Logo gradyanının başlangıcı #2F6FE0 açık zeminde AA kontrastı tutmadığı için bir ton koyusu.
- Koyu zeminde vurgu (metin/çizgi): #6B95E0 (`accent-bright`)
- Turuncu (#EA580C) artık kullanılmıyor.
- Yasal Uyum / Başarı: #10B981 | Güvenlik Kalkanı Uyarısı: #DC2626

## Marka Logosu
- Dosyalar: `public/brand/mechadux-logo-on-light.svg`, `mechadux-logo-on-dark.svg`, `mechadux-mark.svg`; favicon `src/app/icon.svg`.
- Bileşen: `src/components/site/logo.tsx` (`<Logo tone="light|dark" />`, `<LogoMark />`). Path verisi `logo-paths.ts` — elle düzenleme.
- Amblem gradyanı (yatay): #2F6FE0 → #5A88D8 → #97AAC8. Yalnızca logoda kullanılır; arayüz gradyanı DEĞİLDİR.
- Harf rengi: koyu zeminde #A9B4C2 (orijinal), açık zeminde #0F172A.
- Logo yeniden boyanmaz, gerilmez, gölge/efekt almaz.

## Tipografi
- Başlıklar: Space Grotesk (font-semibold/bold, tracking: -0.03em, leading: 1.08)
- Gövde: Plus Jakarta Sans (15px-16px, leading-relaxed)
- Teknik Etiket / Mevzuat / Hata Kodu / URL: JetBrains Mono (11px-13px, uppercase, tracking: 0.06em)

## Animasyon ve Performans
- Yalnızca GPU dostu `transform` ve `opacity` kullan.
- Zıplayan/yaylanan efektler yerine tok ve hızlı mühendislik eğrisi (`ease: [0.22, 1, 0.36, 1]`) kullan.
- Sayfa genelinde Lenis smooth scroll aktif olsun; `prefers-reduced-motion` desteklensin.

## Kod Haritası (altyapı)
- Tasarım tokenları: `src/app/globals.css` (`@theme` bloğu — Tailwind v4, ayrı `tailwind.config` yok).
  Sınıf örnekleri: `bg-canvas`, `bg-surface`, `border-line`, `bg-ink`, `bg-ink-card`, `border-ink-line`,
  `text-fg`, `text-fg-muted`, `bg-accent`, `hover:bg-accent-hover`, `text-accent-bright`, `text-ok`, `text-danger`,
  `font-display`, `font-sans`, `font-mono`, `.label-mono`, `.h-display`.
- Fontlar: `src/app/fonts.ts` (next/font/google, self-host).
- Hareket sabitleri: `src/lib/motion.ts` (`EASE`, `DUR`, varsayılan transition).
- Smooth scroll: `src/components/providers/lenis-provider.tsx`.
- Swiss grid yardımcıları: `src/components/grid/` (`GridSection`, `CornerMarks`, `GridDivider`).

## Next.js sürüm notları
@AGENTS.md
