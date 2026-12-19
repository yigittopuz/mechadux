import { Armchair, Factory, Stethoscope, Tent, type LucideIcon } from "lucide-react";
import { path, type Locale } from "@/i18n/config";
import type { SolutionKey } from "./solutions";

type SectorText = {
  slug: string;
  name: string;
  summary: string;
  title: string;
  intro: string;
  challenges: string[];
  outcomes: { title: string; text: string }[];
  scenario: { place: string; steps: [string, string][] };
  note?: string;
  whatsapp: string;
};

export type Sector = SectorText & {
  key: string;
  Icon: LucideIcon;
  packages: string[];
  solutions: SolutionKey[];
};

const DATA: {
  key: string;
  Icon: LucideIcon;
  packages: string[];
  solutions: SolutionKey[];
  tr: SectorText;
  en: SectorText;
}[] = [
  {
    key: "machinery",
    Icon: Factory,
    packages: ["uyum-ai-starter", "ai-servis-pro"],
    solutions: ["guide", "assistant", "3d"],
    tr: {
      slug: "makine-ekipman",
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
      whatsapp: "Merhaba, ihracatçı makine üreticisiyiz. 2023/1230 uyumu için Mechadux demosu istiyoruz.",
    },
    en: {
      slug: "machinery-equipment",
      name: "Machinery and Equipment Manufacturers",
      summary: "2023/1230/EU compliance and lower overseas service load for manufacturers exporting to the EU.",
      title: "Permanent digital instructions and service support for manufacturers selling machinery in the EU",
      intro:
        "The EU Machinery Regulation 2023/1230 applies from 20 January 2027. Publish your manual in line with its digital instruction requirements, and let recurring service questions from abroad be resolved on site.",
      challenges: [
        "Digital instructions must remain accessible at the same address for at least 10 years.",
        "Operators abroad cannot find the manual in their language; simple faults turn into service calls.",
        "Revisions do not reach the field; nobody knows which version is in use.",
      ],
      outcomes: [
        { title: "Regulatory compliance", text: "Digital instructions, 10-year access and paper-copy requests are covered through a single QR code." },
        { title: "Fewer service calls", text: "Recurring questions are resolved on site with answers sourced from the manual." },
        { title: "Organised technical file", text: "Revision history and language versions are kept ready to add to the technical file." },
        { title: "Correct spare parts", text: "Technicians tap the part on the 3D model and request it with the correct part number." },
      ],
      scenario: {
        place: "Lyon, France — packaging line",
        steps: [
          ["02:14", "During the night shift, the K-420 line stopped with fault code E-14."],
          ["02:15", "The operator scanned the QR code on the machine; the manual opened in French."],
          ["02:17", "The service assistant gave a four-step check based on section 4.2 of the manual."],
          ["02:26", "The connector was reseated and the line restarted. No service call was opened."],
        ],
      },
      whatsapp: "Hello, we are a machinery manufacturer exporting to the EU. We would like a Mechadux demo for 2023/1230 compliance.",
    },
  },
  {
    key: "pergola",
    Icon: Tent,
    packages: ["3d-satis"],
    solutions: ["3d", "analytics", "guide"],
    tr: {
      slug: "pergola-dis-mekan",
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
      whatsapp: "Merhaba, pergola/dış mekân ürünlerimiz için 1:1 WebAR ve Mechadux demosu istiyoruz.",
    },
    en: {
      slug: "pergolas-outdoor",
      name: "Pergolas and Outdoor Systems",
      summary: "Customers see the product at true scale in their own space, with installation guides and dealer sales support.",
      title: "Reduce pre-sale hesitation for pergolas and outdoor systems",
      intro:
        "The most common customer question is whether the product will fit. Let them place it on their terrace at 1:1 scale from a single link, and provide installation and maintenance information through the same QR code.",
      challenges: [
        "Doubts about size and appearance lengthen the sales cycle.",
        "Dealer showrooms cannot display every model and colour option.",
        "Installation and maintenance information stays on paper and never reaches the end user.",
      ],
      outcomes: [
        { title: "1:1 WebAR", text: "From a link received on WhatsApp, the customer places the product in their own space at true scale." },
        { title: "Endless aisle", text: "Dealers show models that are not in the showroom on a tablet or on the customer's phone." },
        { title: "Lead alerts", text: "When a customer opens the link and views the product in AR, the sales team is notified." },
        { title: "Installation guide", text: "Installation and maintenance steps are available in several languages through the QR code on the product." },
      ],
      scenario: {
        place: "Izmir, Türkiye — dealer sales meeting",
        steps: [
          ["14:02", "The dealer sent a link to a 4 × 3 m bioclimatic pergola via WhatsApp."],
          ["14:09", "The customer opened the AR view on their terrace and placed the product at 1:1 scale."],
          ["14:11", "After the third view, a lead alert was sent to the dealer."],
          ["14:20", "The dealer called the customer; a site survey was booked for the same day."],
        ],
      },
      whatsapp: "Hello, we would like a 1:1 WebAR and Mechadux demo for our pergola/outdoor products.",
    },
  },
  {
    key: "horeca",
    Icon: Armchair,
    packages: ["3d-satis", "uyum-ai-starter"],
    solutions: ["3d", "guide", "assistant"],
    tr: {
      slug: "mobilya-horeca",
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
      note: "Endüstriyel mutfak ekipmanlarının bir kısmı makine mevzuatı kapsamındadır; ürününüzün kapsamını CE danışmanınızla teyit edin.",
      whatsapp: "Merhaba, mobilya/HORECA ürünlerimiz için Mechadux demosu istiyoruz.",
    },
    en: {
      slug: "furniture-horeca",
      name: "Furniture and HORECA Equipment",
      summary: "Product presentation for project sales; multilingual manuals and service support for commercial kitchen equipment.",
      title: "One product page from presentation to service for furniture and HORECA equipment",
      intro:
        "In hotel, restaurant and café projects, decision-makers want to see the product in place, and staff want to use the equipment safely in their own language. Bring both together on the same product page.",
      challenges: [
        "Samples and showroom visits slow down project sales.",
        "Staff turnover in commercial kitchens is high; operating errors turn into faults.",
        "Keeping manual language versions up to date for export is difficult.",
      ],
      outcomes: [
        { title: "Project presentation", text: "Architects and owners evaluate products in the space at 1:1 scale." },
        { title: "Staff training", text: "Operating and cleaning steps open in the staff member's language via the QR code on the unit." },
        { title: "Source-cited answers", text: "Fault codes and maintenance questions are answered from the relevant manual section." },
        { title: "Regulatory readiness", text: "Digital instruction requirements are met for equipment within the scope of the Machinery Regulation." },
      ],
      scenario: {
        place: "Antalya, Türkiye — hotel kitchen",
        steps: [
          ["06:40", "During breakfast preparation, the combi oven showed a fault code."],
          ["06:41", "The shift chef scanned the QR code on the unit; the manual opened in Russian."],
          ["06:43", "The service assistant described the water filter check based on the relevant manual section."],
          ["06:50", "The oven was back in operation; no service call was needed."],
        ],
      },
      note: "Some commercial kitchen equipment falls within the scope of the machinery legislation; confirm your product's scope with your CE consultant.",
      whatsapp: "Hello, we would like a Mechadux demo for our furniture/HORECA products.",
    },
  },
  {
    key: "medical",
    Icon: Stethoscope,
    packages: ["uyum-ai-starter", "tam-urun-merkezi"],
    solutions: ["guide", "assistant", "3d"],
    tr: {
      slug: "medikal-cihaz",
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
      note: "Tıbbi cihazlarda elektronik kullanım talimatı (eIFU) kuralları (AB) 2017/745 ve (AB) 2021/2226 kapsamında cihaz türüne göre belirlenir. Kapsam değerlendirmesi üreticinin sorumluluğundadır.",
      whatsapp: "Merhaba, medikal cihazlarımız için Mechadux demosu istiyoruz.",
    },
    en: {
      slug: "medical-devices",
      name: "Medical Device Manufacturers",
      summary: "Multilingual instructions, maintenance information and product presentation for healthcare professionals and biomedical technicians.",
      title: "Controlled, multilingual access to operating and maintenance information for medical devices",
      intro:
        "Biomedical teams need fast, accurate access to device information. Publish your approved content under revision control, and on the sales side show the device at 1:1 scale in a hospital setting.",
      challenges: [
        "Language versions for users in different countries must be kept current and controlled.",
        "Biomedical technicians need fast access to maintenance information on site.",
        "Buyers want to assess device placement and dimensions during procurement.",
      ],
      outcomes: [
        { title: "Approved content", text: "No translation or answer is published until your responsible engineer approves it." },
        { title: "Revision control", text: "The version in force and the change history are recorded." },
        { title: "Maintenance support", text: "Technicians' questions are answered only from approved documentation, with the source cited." },
        { title: "Sales presentation", text: "The device is shown at 1:1 scale in a hospital or clinic setting." },
      ],
      scenario: {
        place: "Düsseldorf, Germany — hospital biomedical unit",
        steps: [
          ["10:05", "Before scheduled maintenance, the technician scanned the QR code on the device."],
          ["10:06", "The maintenance section opened in German, showing the revision in force."],
          ["10:09", "A question about the calibration interval was answered from the relevant manual section."],
          ["10:30", "Maintenance was completed; a spare part request was opened with the correct part number."],
        ],
      },
      note: "For medical devices, the rules on electronic instructions for use (eIFU) are set by Regulations (EU) 2017/745 and (EU) 2021/2226 according to the device type. Scope assessment is the manufacturer's responsibility.",
      whatsapp: "Hello, we would like a Mechadux demo for our medical devices.",
    },
  },
];

export function getSectors(locale: Locale): Sector[] {
  return DATA.map((d) => ({ key: d.key, Icon: d.Icon, packages: d.packages, solutions: d.solutions, ...d[locale] }));
}

export function getSector(locale: Locale, slug: string): Sector | undefined {
  return getSectors(locale).find((s) => s.slug === slug);
}

/** Bir dildeki sektör slug'ının diğer dildeki karşılığı (dil geçişi için). */
export function translateSectorSlug(slug: string, from: Locale, to: Locale): string | undefined {
  return DATA.find((d) => d[from].slug === slug)?.[to].slug;
}

export const sectorHref = (locale: Locale, s: Sector) => path("industries", locale, s.slug);
