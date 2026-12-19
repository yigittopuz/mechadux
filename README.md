# Mechadux — Kurumsal Web Sitesi

Makine ve ekipman üreticileri için 2023/1230/AB uyumlu dijital kullanım kılavuzu, kaynaklı servis asistanı ve 3D/WebAR ürün sunumu platformu Mechadux'un kurumsal web sitesi.

**Teknoloji:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, Framer Motion, lucide-react.

**Diller:** Türkçe (varsayılan, öneksiz) ve İngilizce (`/en`). Her sayfa diğer dildeki karşılığına bağlanır; hreflang ve site haritası buna göre üretilir.

## Başlarken

Gereksinim: Node.js 20.9 veya üzeri.

```bash
npm install
cp .env.example .env.local   # CONTACT_WEBHOOK_URL değerini doldurun
npm run dev                  # http://localhost:3000
```

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Üretim derlemesi (tüm sayfalar statik üretilir) |
| `npm run start` | Derlenmiş siteyi çalıştırır |
| `npm run lint` | ESLint |

## Sayfalar

| Türkçe | İngilizce | İçerik |
| --- | --- | --- |
| `/` | `/en` | Ana sayfa: giriş, ürün simülatörü, mevzuat özeti, çözümler, sektörler, süreç |
| `/cozumler` | `/en/solutions` | Dört modül: dijital kılavuz, servis asistanı, 3D parça seçici ve WebAR, saha analitiği |
| `/sektorler/[slug]` | `/en/industries/[slug]` | Sektör dizini ve 4 sektör sayfası |
| `/mevzuat-2027` | `/en/regulation-2027` | 2023/1230/AB rehberi, karşılaştırma tablosu, SSS |
| `/paketler` | `/en/packages` | Paketler, kapsam karşılaştırması, fiyatlandırma SSS |
| `/kurumsal`, `/cozum-ortakligi` | `/en/company`, `/en/partner-program` | Hakkımızda, veri güvenliği, şirket bilgileri; ortaklık programı |
| `/iletisim?paket=<id>` | `/en/contact?package=<id>` | Demo/teklif formu, paket ön seçimi |
| `/yasal/kvkk`, `/gizlilik`, `/cerez` | `/en/legal/data-protection`, `/privacy`, `/cookies` | Yasal metinler |

## İçerik nerede düzenlenir

Metinlerin çoğu bileşenlerden ayrı, veri dosyalarında tutulur. Her kayıt Türkçe (`tr`) ve İngilizce (`en`) sürümüyle birlikte yazılır:

| Dosya | İçerik |
| --- | --- |
| `src/lib/site.ts` | Şirket bilgileri (`COMPANY`), WhatsApp numarası, mevzuat tarihi |
| `src/content/solutions.ts` | Çözüm modülleri |
| `src/content/sectors.ts` | Sektör sayfaları ve örnek senaryolar |
| `src/content/packages.ts` | Paketler ve karşılaştırma tablosu |
| `src/content/regulation.ts` | Mevzuat özeti, karşılaştırma, SSS |
| `src/content/legal.ts` | KVKK, gizlilik ve çerez metinleri |
| `src/content/nav.ts` | Menü ve footer bağlantıları |
| `src/i18n/ui.ts` | Ortak arayüz metinleri (menü, butonlar, 404) |
| `src/views/*.tsx` | Sayfa görünümleri; sayfaya özel metinler dosyanın başındaki `T` sözlüğünde |

Tasarım kuralları ve kod haritası: [`CLAUDE.md`](CLAUDE.md).

## Yayın öncesi kontrol listesi

- [ ] `src/lib/site.ts` → `COMPANY` alanlarını doldurun (köşeli parantezli değerler yer tutucudur ve sitede öyle görünür).
- [ ] `src/lib/site.ts` → `WHATSAPP_NUMBER` gerçek iş hattı olmalı (ör. `905xxxxxxxxx`). Şu an tüm WhatsApp bağlantıları yer tutucu numaraya gider.
- [ ] `CONTACT_WEBHOOK_URL` ortam değişkenini barındırma ortamında tanımlayın; formu bir kez test edin.
- [ ] `src/content/legal.ts` → metinleri hukuk danışmanına inceletin, `[...]` alanlarını doldurun, ardından `LEGAL_DRAFT = false` yapın (taslak uyarısı kalkar, sayfalar site haritasına eklenir).
- [ ] `/kurumsal` ve `/en/company` → kuruluş hikâyesi, ekip ve referans alanlarını doldurun (`src/views/company.tsx`).
- [ ] Mevzuat özetini (`src/content/regulation.ts`) ve sektör notlarını bir CE danışmanına teyit ettirin.
- [ ] Sektör senaryoları, paket özellikleri, Çözüm Ortaklığı koşulları ve kurucu pilot programı metinlerini gerçek tekliflerinizle karşılaştırın.
- [ ] Gizlilik politikasındaki platform ifadelerini (anonim istatistik, AB barındırma, servis asistanı verisi) gerçek altyapıyla doğrulayın.
- [ ] Paket fiyatları netleşince `src/content/packages.ts`'e ekleyin. Uyum ve AI Starter paketinde "4 dil" yazıyor; sitenin geri kalanı 5 dili (TR, DE, EN, FR, AR) anlatıyor. Pakete dahil dil sayısını teklifinize göre netleştirin.
- [ ] Siteye analiz aracı, harici font, video ya da sohbet aracı eklerseniz alan adını `next.config.ts` içindeki içerik güvenlik politikasına (`CSP`) ekleyin; yoksa tarayıcı onu engeller. Çerez Politikası'nı da güncelleyin.
- [ ] Simülatördeki Almanca, Fransızca ve Arapça metinleri (`src/components/hero/simulator/data.ts` → `PHONE`, `GUIDE`, `AI_CHAT`, `PARTS` içindeki DE, FR, AR kayıtları) ana dili o dil olan teknik çevirmenlere kontrol ettirin.
- [ ] İngilizce metinleri ana dili İngilizce olan biri veya hedef pazardaki bir iş ortağı gözden geçirsin; özellikle mevzuat ve yasal sayfalar.
- [ ] İngilizce yasal metinler Türk hukukuna (KVKK) göre yazılmış taslakların çevirisidir. AB'deki ziyaretçiler için GDPR kapsamında ek bilgi gerekip gerekmediğini hukuk danışmanına sorun.

## Yayınlama

Vercel'e bağlamak en kısa yoldur: depoyu içe aktarın, `CONTACT_WEBHOOK_URL` ortam değişkenini ekleyin, `mechadux.com` alan adını bağlayın. Güvenlik başlıkları `next.config.ts` içinde tanımlıdır.

## Lisans

Tüm hakları saklıdır. Kaynak kodu inceleme amacıyla herkese açıktır; izin alınmadan kopyalanamaz veya yeniden kullanılamaz. Mechadux adı ve logosu marka varlığıdır.
