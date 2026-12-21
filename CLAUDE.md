# CLAUDE.md — Mechadux Tasarım ve Anti-AI-Slop Kuralları

## Kimlik ve Estetik
- Marka: Mechadux (mechadux.com | qr.mechadux.com)
- Konumlandırma: Bir "web ajansı" değil; B2B sanayi, 2027 AB Makine Emniyeti Yönetmeliği (2023/1230/AB) uyumu, kaynaklı AI teknik servis ve 3D/WebAR ürün pasaportu sunan ciddi bir endüstriyel teknoloji platformu.
- Tasarım Dili: Kurumsal sanayi (Festo/Siemens tarzı sakin, okunur, çok sayfalı kurumsal site). Startup/AI-landing görünümünden uzak durulur.
- Site yapısı: çok sayfalı, altı dilli (TR, EN, DE, FR, IT, ES). Türkçe önek almaz: `/`, `/cozumler`, `/sektorler` + `/sektorler/[slug]`, `/mevzuat-2027`, `/paketler`, `/kurumsal`, `/cozum-ortakligi`, `/iletisim`, `/yasal/[slug]`. Diğer diller kendi öneki ve yerelleştirilmiş yollarıyla: `/en/solutions`, `/de/loesungen`, `/fr/solutions`, `/it/soluzioni`, `/es/soluciones` … (tam liste `src/i18n/config.ts` → `ROUTES`).

## KATI ANTİ-AI-SLOP YASAKLARI (İhlal Edilemez)
1. Varsayılan Inter/Roboto/Arial fontları YASAK.
2. Mor, mavi-mor, pembe neon gradyanlar, arka planda parlayan bulanık glow küreleri (ambient blobs) ve abartılı glassmorphism YASAK.
3. Arayüzde tek bir emoji bile YASAK (yalnızca `lucide-react`, `strokeWidth={1.5}`).
4. Jenerik ortalanmış 3'lü ikon kutuları, kalın `box-shadow` gölgeleri ve aşırı yuvarlatılmış (`rounded-3xl`) çocuksu kartlar YASAK. Kartlar keskin veya hafif yuvarlatılmış (`rounded-md` / `rounded-lg`), 1px ince sınır çizgili olacak.
5. Stok fotoğraf veya el sıkışan yönetici görseli YASAK; tüm görseller interaktif arayüz simülasyonları, teknik CAD/SVG şemaları ve canlı veri kartları olacak.
6. "Geleceği şekillendiriyoruz / Devrim niteliğinde / Kusursuz deneyim" gibi boş AI pazarlama klişeleri YASAK. Yalnızca somut sayılar, mevzuat kodları ve gerçek saha senaryoları yazılacak.

## Renk Sistemi
- Zemin: beyaz (#FFFFFF) ve açık gri bölümler (#F4F6F9) dönüşümlü | İnce sınır: #DDE3EA
- Kurumsal lacivert (footer, mevzuat bandı, CTA bandı, üst bilgi şeridi): #0C1A2E | Kart: #13243C
- Ana Metin: #0F172A | İkincil Metin: #475569
- Birincil Vurgu (Logo Mavisi): #2563D9 (hover: #1F4FB0) — birincil CTA, bağlantılar, bölüm üst başlıkları. Koyu zeminde: #6B95E0 (`accent-bright`).
- Başarı: #10B981 | Uyarı: #DC2626 (yalnızca anlamlı durumlar)

## Marka Logosu
- Dosyalar: `public/brand/mechadux-logo-on-light.svg`, `mechadux-logo-on-dark.svg`, `mechadux-mark.svg`; favicon `src/app/icon.svg`.
- Bileşen: `src/components/site/logo.tsx` (`<Logo tone="light|dark" />`, `<LogoMark />`). Path verisi `logo-paths.ts` — elle düzenleme.
- Amblem gradyanı (yatay): #2F6FE0 → #5A88D8 → #97AAC8. Yalnızca logoda kullanılır; arayüz gradyanı DEĞİLDİR.
- Harf rengi: koyu zeminde #A9B4C2 (orijinal), açık zeminde #0F172A.
- Logo yeniden boyanmaz, gerilmez, gölge/efekt almaz.

## Tipografi
- Tek aile: IBM Plex Sans (başlıklar 600, tracking -0.018em, leading 1.15; gövde 16px, leading 1.6).
- IBM Plex Mono yalnızca parça numarası, saat, kod gibi teknik değerlerde; büyük harfli mono etiketler bölüm başlığı olarak KULLANILMAZ.
- Bölüm üst başlığı: `.eyebrow` (14px, 600, vurgu rengi, normal harf). "01/02" numaralandırması, köşe işaretleri, ızgara çerçeveleri kullanılmaz.

## Animasyon ve Performans
- Hareket azdır ve işlevseldir (menü, sekme, mobil iletişim çubuğu). Kaydırmayla beliren bölüm animasyonları kullanılmaz.
- Yalnızca `transform` ve `opacity`; eğri `[0.22, 1, 0.36, 1]`; `prefers-reduced-motion` desteklenir.
- Sayfalar varsayılan olarak server component; istemci JS'i yalnızca etkileşimli parçalarda (header, simülatör, form).

## Çok dillilik (TR / EN / DE / FR / IT / ES)
- Her metin altı dilde yazılır; yeni bir metin yalnızca tek dile eklenmez. DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek (TODO notları).
- Dil yapılandırması ve yollar: `src/i18n/config.ts` (`ROUTES`, `path(key, locale, sub, hash)`). Bağlantılarda sabit yol yazılmaz, `path()` kullanılır.
- Ortak arayüz metinleri: `src/i18n/ui.ts`. Sayfaya özel metinler görünüm dosyasının başındaki `T` sözlüğündedir (her dil için bir anahtar).
- Dil menüsü: `src/components/site/header.tsx` (`LangMenu` üst şeritte, `LangGrid` mobil menüde); dil adları `LOCALE_NAME`.
- Meta veri, canonical ve hreflang: `src/i18n/metadata.ts` (`pageMetadata`). Dil geçişi: `src/i18n/switch.ts`.
- Her dilin kendi kök düzeni var: `src/app/(tr)/layout.tsx`, `src/app/{en,de,fr,it,es}/layout.tsx` (hepsi `SiteShell` kullanır). Eşleşmeyen adresler: `src/app/global-not-found.tsx` ve her dilin `[...missing]` + `not-found.tsx`'i.
- Bilinmeyen sektör/yasal slug'larına gerçek 404: `src/proxy.ts` (yeni dil eklenirse `matcher` listesi de güncellenir).
- Sayfa içeriği `src/views/*.tsx` görünümlerindedir; `src/app/**/page.tsx` dosyaları yalnızca görünümü dil parametresiyle çağırır.

## Kod Haritası
- Tasarım tokenları: `src/app/globals.css` (`@theme` — Tailwind v4, ayrı config yok). Fontlar: `src/app/fonts.ts`.
- Ortak kabuk: `src/components/site/site-shell.tsx` (`<html lang>`, Header, Footer, MobileCta).
- Düzen bileşenleri: `src/components/layout/` (`Container`, `Section`, `SectionHeader`, `PageHeader`, `Breadcrumb`, `CtaBand`, `Faq`).
- İçerik verisi: `src/content/` (`solutions`, `sectors`, `packages`, `regulation`, `legal`, `nav`); her kayıt her dil için bir alan taşır. Metin değişiklikleri buradan yapılır.
- Şirket bilgileri ve WhatsApp numarası: `src/lib/site.ts` (`COMPANY`, `WHATSAPP_NUMBER`). Köşeli parantezli değerler yer tutucudur.
- İletişim formu: `src/lib/contact-action.ts` — `CONTACT_WEBHOOK_URL` ortam değişkenine JSON gönderir (gönderimde `locale` alanı bulunur).
- Ürün simülatörü: `src/components/hero/simulator/`. Metinler `data.ts`'de: telefon dışı metinler site dilinde (`SIM[locale]`); telefon ekranının içi seçilen telefon dilinde (`PHONE`, `GUIDE`, `AI_CHAT`, `PARTS`, hepsi `Record<GuideLang>`: TR, EN, DE, FR, IT, ES, AR).
- Telefon, seçili site dilinde açılır (`DEFAULT_LANG[locale]`); ziyaretçi telefondan başka dil seçebilir. AR yalnızca telefon dilidir ve sağdan soladır (`RTL_LANGS`). Yeni bir telefon metni yedi dilin hepsine eklenir.

## Next.js sürüm notları
@AGENTS.md
