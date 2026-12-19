import { Armchair, Factory, Stethoscope, Tent, type LucideIcon } from "lucide-react";

export type Sector = {
  slug: string;
  Icon: LucideIcon;
  name: string;
  summary: string;
  title: string;
  intro: string;
  challenges: string[];
  outcomes: { title: string; text: string }[];
  scenario: { place: string; steps: [string, string][] };
  packages: string[];
  solutions: string[];
  note?: string;
  whatsapp: string;
};

export const SECTORS: Sector[] = [
  {
    slug: "makine-ekipman",
    Icon: Factory,
    name: "Makine ve Ekipman Üreticileri",
    summary: "AB'ye ihracat yapan üreticiler için 2023/1230/AB uyumu ve yurt dışı servis yükünün azaltılması.",
    title: "AB pazarına makine satan üreticiler için kalıcı dijital kılavuz ve servis desteği",
    intro:
      "2023/1230/AB Makine Yönetmeliği 20 Ocak 2027'de uygulanmaya başlıyor. Kılavuzunuzu yönetmeliğin dijital talimat şartlarına göre yayınlarken, yurt dışından gelen tekrar eden servis sorularını sahada çözülür hale getirin.",
    challenges: [
      "Dijital talimatın en az 10 yıl, aynı adreste erişilebilir kalması gerekiyor.",
      "Yurt dışındaki operatör kılavuzu kendi dilinde bulamıyor; basit arızalar servis çağrısına dönüşüyor.",
      "Revizyonlar sahaya ulaşmıyor; hangi sürümün kullanıldığı bilinmiyor.",
    ],
    outcomes: [
      { title: "Mevzuat uyumu", text: "Dijital talimat, 10 yıl erişim ve basılı kopya talebi tek QR üzerinden karşılanır." },
      { title: "Daha az servis çağrısı", text: "Tekrar eden sorular kılavuz kaynaklı yanıtlarla sahada çözülür." },
      { title: "Teknik dosya düzeni", text: "Revizyon geçmişi ve dil sürümleri teknik dosyaya eklenebilir halde tutulur." },
      { title: "Doğru yedek parça", text: "Teknisyen 3D modelde parçaya dokunarak doğru parça numarasıyla talep açar." },
    ],
    scenario: {
      place: "Lyon, Fransa — paketleme hattı",
      steps: [
        ["02:14", "Gece vardiyasında K-420 hattı E-14 hata koduyla durdu."],
        ["02:15", "Operatör makinedeki QR kodu okuttu; kılavuz Fransızca açıldı."],
        ["02:17", "Servis asistanı, kılavuzun 4.2 bölümüne dayanarak 4 adımlık kontrolü verdi."],
        ["02:26", "Konnektör yeniden takıldı, hat çalışmaya devam etti. Servis çağrısı açılmadı."],
      ],
    },
    packages: ["uyum-ai-starter", "ai-servis-pro"],
    solutions: ["dijital-kilavuz", "servis-asistani", "3d-webar"],
    whatsapp: "Merhaba, ihracatçı makine üreticisiyiz. 2023/1230 uyumu için Mechadux demosu istiyoruz.",
  },
  {
    slug: "pergola-dis-mekan",
    Icon: Tent,
    name: "Pergola ve Dış Mekân Sistemleri",
    summary: "Müşterinin ürünü kendi mekânında gerçek ölçüsünde görmesi, montaj kılavuzu ve bayi satış desteği.",
    title: "Pergola ve dış mekân sistemlerinde satış öncesi tereddüdü azaltın",
    intro:
      "Müşterinin en sık sorusu, ürünün mekâna sığıp sığmayacağıdır. Tek bir linkle ürünü terasında 1:1 ölçüde görmesini sağlayın; montaj ve bakım bilgilerini de aynı QR üzerinden sunun.",
    challenges: [
      "Ölçü ve görünüm konusundaki tereddüt satış sürecini uzatıyor.",
      "Bayilerin showroomunda tüm modeller ve renk seçenekleri bulunmuyor.",
      "Montaj ve bakım bilgileri kâğıt üzerinde kalıyor, son kullanıcıya ulaşmıyor.",
    ],
    outcomes: [
      { title: "1:1 WebAR", text: "Müşteri WhatsApp'tan gelen linkle ürünü kendi mekânına gerçek ölçüsünde yerleştirir." },
      { title: "Sonsuz raf", text: "Bayi, showroomda olmayan modeli tablette veya müşterinin telefonunda gösterir." },
      { title: "Potansiyel müşteri bildirimi", text: "Linki açıp ürünü AR'da inceleyen müşteri satış ekibine bildirilir." },
      { title: "Montaj kılavuzu", text: "Montaj ve bakım adımları ürün üzerindeki QR ile çok dilli olarak sunulur." },
    ],
    scenario: {
      place: "İzmir — bayi satış görüşmesi",
      steps: [
        ["14:02", "Bayi, 4 × 3 m bioklimatik pergola linkini WhatsApp'tan gönderdi."],
        ["14:09", "Müşteri terasında AR görünümünü açtı ve ürünü 1:1 yerleştirdi."],
        ["14:11", "Üçüncü incelemeden sonra bayiye potansiyel müşteri bildirimi iletildi."],
        ["14:20", "Bayi müşteriyi aradı; keşif randevusu aynı gün için alındı."],
      ],
    },
    packages: ["3d-satis"],
    solutions: ["3d-webar", "saha-analitigi", "dijital-kilavuz"],
    whatsapp: "Merhaba, pergola/dış mekân ürünlerimiz için 1:1 WebAR ve Mechadux demosu istiyoruz.",
  },
  {
    slug: "mobilya-horeca",
    Icon: Armchair,
    name: "Mobilya ve HORECA Ekipmanları",
    summary: "Proje satışında ürün sunumu; endüstriyel mutfak ekipmanlarında çok dilli kılavuz ve servis desteği.",
    title: "Mobilya ve HORECA ekipmanlarında sunumdan servise tek ürün sayfası",
    intro:
      "Otel, restoran ve kafe projelerinde karar vericiler ürünü yerinde görmek ister; işletme personeli ise ekipmanı kendi dilinde güvenle kullanmak ister. İkisini aynı ürün sayfasında birleştirin.",
    challenges: [
      "Proje satışında numune ve showroom ziyareti süreci uzatıyor.",
      "Endüstriyel mutfak ekipmanlarında personel değişkenliği yüksek; kullanım hataları arızaya dönüşüyor.",
      "İhracatta kılavuzların dil sürümlerini güncel tutmak zor.",
    ],
    outcomes: [
      { title: "Proje sunumu", text: "Mimar ve işletme sahibi ürünleri mekânda 1:1 ölçüde değerlendirir." },
      { title: "Personel eğitimi", text: "Kullanım ve temizlik adımları cihaz üzerindeki QR ile personelin dilinde açılır." },
      { title: "Kaynaklı yanıt", text: "Hata kodları ve bakım soruları kılavuz bölümüne dayanarak yanıtlanır." },
      { title: "Mevzuat hazırlığı", text: "Makine yönetmeliği kapsamındaki ekipmanlar için dijital talimat şartları karşılanır." },
    ],
    scenario: {
      place: "Antalya — otel mutfağı",
      steps: [
        ["06:40", "Kahvaltı hazırlığında kombi fırın bir hata kodu verdi."],
        ["06:41", "Vardiya şefi cihazdaki QR kodu okuttu; kılavuz Rusça açıldı."],
        ["06:43", "Servis asistanı, kılavuzun ilgili bölümüne dayanarak su filtresi kontrolünü tarif etti."],
        ["06:50", "Fırın yeniden devreye alındı; teknik servis çağrısına gerek kalmadı."],
      ],
    },
    packages: ["3d-satis", "uyum-ai-starter"],
    solutions: ["3d-webar", "dijital-kilavuz", "servis-asistani"],
    note: "Endüstriyel mutfak ekipmanlarının bir kısmı makine mevzuatı kapsamındadır; ürününüzün kapsamını CE danışmanınızla teyit edin.",
    whatsapp: "Merhaba, mobilya/HORECA ürünlerimiz için Mechadux demosu istiyoruz.",
  },
  {
    slug: "medikal-cihaz",
    Icon: Stethoscope,
    name: "Medikal Cihaz Üreticileri",
    summary: "Sağlık profesyonelleri ve biyomedikal teknisyenler için çok dilli kılavuz, bakım bilgisi ve ürün sunumu.",
    title: "Medikal cihazlarda kullanım ve bakım bilgisine kontrollü, çok dilli erişim",
    intro:
      "Biyomedikal ekipler cihaz bilgisine hızlı ve doğru erişmek ister. Onaylı içeriğinizi revizyon kontrolüyle yayınlayın; satış tarafında cihazı hastane ortamında 1:1 ölçüde gösterin.",
    challenges: [
      "Farklı ülkelerdeki kullanıcılar için dil sürümlerini güncel ve kontrollü tutmak gerekiyor.",
      "Biyomedikal teknisyenler bakım bilgisine sahada, hızlı erişmek istiyor.",
      "Satın alma sürecinde cihazın yerleşimi ve ölçüleri önceden değerlendirilmek isteniyor.",
    ],
    outcomes: [
      { title: "Onaylı içerik", text: "Hiçbir çeviri veya yanıt, teknik sorumlunuz onaylamadan yayına alınmaz." },
      { title: "Revizyon kontrolü", text: "Yürürlükteki sürüm ve değişiklik geçmişi kayıt altında tutulur." },
      { title: "Bakım desteği", text: "Teknisyen sorularına yalnızca onaylı dokümandan, kaynak gösterilerek yanıt verilir." },
      { title: "Satış sunumu", text: "Cihaz, hastane veya klinik ortamında 1:1 ölçüde gösterilir." },
    ],
    scenario: {
      place: "Düsseldorf — hastane biyomedikal birimi",
      steps: [
        ["10:05", "Teknisyen periyodik bakım öncesi cihaz üzerindeki QR kodu okuttu."],
        ["10:06", "Bakım bölümü Almanca açıldı; yürürlükteki revizyon gösterildi."],
        ["10:09", "Kalibrasyon aralığı sorusu, kılavuzun ilgili bölümüne dayanarak yanıtlandı."],
        ["10:30", "Bakım tamamlandı; yedek parça talebi doğru parça numarasıyla açıldı."],
      ],
    },
    packages: ["uyum-ai-starter", "tam-urun-merkezi"],
    solutions: ["dijital-kilavuz", "servis-asistani", "3d-webar"],
    note: "Tıbbi cihazlarda elektronik kullanım talimatı (eIFU) kuralları (AB) 2017/745 ve (AB) 2021/2226 kapsamında cihaz türüne göre belirlenir. Kapsam değerlendirmesi üreticinin sorumluluğundadır.",
    whatsapp: "Merhaba, medikal cihazlarımız için Mechadux demosu istiyoruz.",
  },
];

export const sectorHref = (slug: string) => `/sektorler/${slug}`;
export const getSector = (slug: string) => SECTORS.find((s) => s.slug === slug);
