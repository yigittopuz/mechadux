# Mechadux — Kurumsal Web Sitesi

Makine ve ekipman üreticileri için 2023/1230/AB uyumlu dijital kullanım kılavuzu, kaynaklı servis asistanı ve 3D/WebAR ürün sunumu platformu Mechadux'un kurumsal web sitesi.

**Teknoloji:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, Framer Motion, lucide-react.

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

| Yol | İçerik |
| --- | --- |
| `/` | Ana sayfa: giriş, ürün simülatörü, mevzuat özeti, çözümler, sektörler, süreç |
| `/cozumler` | Dört modül: dijital kılavuz, servis asistanı, 3D parça seçici ve WebAR, saha analitiği |
| `/sektorler`, `/sektorler/[slug]` | Sektör dizini ve 4 sektör sayfası |
| `/mevzuat-2027` | 2023/1230/AB rehberi, karşılaştırma tablosu, SSS |
| `/paketler` | Paketler, kapsam karşılaştırması, fiyatlandırma SSS |
| `/kurumsal`, `/cozum-ortakligi` | Hakkımızda, veri güvenliği, şirket bilgileri; ortaklık programı |
| `/iletisim` | Demo/teklif formu (`?paket=<id>` ile paket ön seçimi) |
| `/yasal/kvkk`, `/yasal/gizlilik`, `/yasal/cerez` | Yasal metinler |

## İçerik nerede düzenlenir

Metinlerin çoğu bileşenlerden ayrı, veri dosyalarında tutulur:

| Dosya | İçerik |
| --- | --- |
| `src/lib/site.ts` | Şirket bilgileri (`COMPANY`), WhatsApp numarası, mevzuat tarihi |
| `src/content/solutions.ts` | Çözüm modülleri |
| `src/content/sectors.ts` | Sektör sayfaları ve örnek senaryolar |
| `src/content/packages.ts` | Paketler ve karşılaştırma tablosu |
| `src/content/regulation.ts` | Mevzuat özeti, karşılaştırma, SSS |
| `src/content/legal.ts` | KVKK, gizlilik ve çerez metinleri |
| `src/content/nav.ts` | Menü ve footer bağlantıları |

Tasarım kuralları ve kod haritası: [`CLAUDE.md`](CLAUDE.md).

## Yayın öncesi kontrol listesi

- [ ] `src/lib/site.ts` → `COMPANY` alanlarını doldurun (köşeli parantezli değerler yer tutucudur ve sitede öyle görünür).
- [ ] `src/lib/site.ts` → `WHATSAPP_NUMBER` gerçek iş hattı olmalı (ör. `905xxxxxxxxx`). Şu an tüm WhatsApp bağlantıları yer tutucu numaraya gider.
- [ ] `CONTACT_WEBHOOK_URL` ortam değişkenini barındırma ortamında tanımlayın; formu bir kez test edin.
- [ ] `src/content/legal.ts` → metinleri hukuk danışmanına inceletin, `[...]` alanlarını doldurun, ardından `LEGAL_DRAFT = false` yapın (taslak uyarısı kalkar, sayfalar site haritasına eklenir).
- [ ] `/kurumsal` → kuruluş hikâyesi alanını doldurun (`src/app/kurumsal/page.tsx`).
- [ ] Mevzuat özetini (`src/content/regulation.ts`) ve sektör notlarını bir CE danışmanına teyit ettirin.
- [ ] Sektör senaryoları, paket özellikleri, Çözüm Ortaklığı koşulları ve kurucu pilot programı metinlerini gerçek tekliflerinizle karşılaştırın.
- [ ] Gizlilik politikasındaki platform ifadelerini (anonim istatistik, AB barındırma, servis asistanı verisi) gerçek altyapıyla doğrulayın.
- [ ] Paket fiyatları netleşince `src/content/packages.ts`'e ekleyin.

## Yayınlama

Vercel'e bağlamak en kısa yoldur: depoyu içe aktarın, `CONTACT_WEBHOOK_URL` ortam değişkenini ekleyin, `mechadux.com` alan adını bağlayın. Güvenlik başlıkları `next.config.ts` içinde tanımlıdır.

## Lisans

Tüm hakları saklıdır. Kaynak kodu inceleme amacıyla herkese açıktır; izin alınmadan kopyalanamaz veya yeniden kullanılamaz. Mechadux adı ve logosu marka varlığıdır.
