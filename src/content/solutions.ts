import { BookOpen, Box, ChartColumn, MessagesSquare, type LucideIcon } from "lucide-react";
import { path, type Locale } from "@/i18n/config";

export type SolutionKey = "guide" | "assistant" | "3d" | "analytics";

type SolutionText = { id: string; name: string; summary: string; description: string; points: string[] };

export type Solution = SolutionText & { key: SolutionKey; Icon: LucideIcon };

const DATA: { key: SolutionKey; Icon: LucideIcon; tr: SolutionText; en: SolutionText }[] = [
  {
    key: "guide",
    Icon: BookOpen,
    tr: {
      id: "dijital-kilavuz",
      name: "Dijital Kullanım Kılavuzu",
      summary: "2023/1230/AB şartlarına göre yapılandırılmış, kalıcı QR ile erişilen çok dilli kılavuz.",
      description:
        "Kılavuzunuz, ürün üzerindeki tek bir QR kod ile telefon diline göre açılır. Adres sabittir; kurumsal siteniz yenilense de etiketteki kod çalışmaya devam eder.",
      points: [
        "Kendi alt alan adınızda kalıcı adres (qr.firmaniz.com)",
        "Telefon diline göre otomatik dil seçimi: TR, DE, EN, FR, AR ve onaylı ek diller",
        "Arapça gibi sağdan sola yazılan dillerde aynalanmış sayfa düzeni",
        "Revizyon geçmişi; sahada her zaman yürürlükteki sürüm görüntülenir",
        "İndirilebilir ve yazdırılabilir PDF, talep halinde basılı kopya akışı",
        "Baskıya hazır güvenlik bilgileri föyü",
      ],
    },
    en: {
      id: "digital-manual",
      name: "Digital Instructions for Use",
      summary: "A multilingual manual structured around the 2023/1230/EU requirements and accessed through a permanent QR code.",
      description:
        "Your manual opens in the phone's language from a single QR code on the product. The address never changes; even if your corporate website is rebuilt, the code on the label keeps working.",
      points: [
        "Permanent address on your own subdomain (qr.yourcompany.com)",
        "Automatic language selection: TR, DE, EN, FR, AR and additional approved languages",
        "Mirrored page layout for right-to-left languages such as Arabic",
        "Revision history; the field always sees the version in force",
        "Downloadable and printable PDF, with a paper-copy request flow",
        "Print-ready safety information sheet",
      ],
    },
  },
  {
    key: "assistant",
    Icon: MessagesSquare,
    tr: {
      id: "servis-asistani",
      name: "Kaynaklı Servis Asistanı",
      summary: "Yalnızca onaylı kılavuzunuzdan, sayfa atfıyla yanıt veren yapay zekâ destekli servis asistanı.",
      description:
        "Operatörün sorusu kılavuzdaki ilgili bölüme dayanarak yanıtlanır ve kaynak sayfa gösterilir. Kılavuzda karşılığı olmayan sorular yanıtlanmaz; servis ekibinize Türkçe özetle aktarılır.",
      points: [
        "Her yanıtta kaynak sayfa ve bölüm numarası",
        "Operatör kendi dilinde sorar, yanıt aynı dilde gelir: TR, DE, EN, FR, AR",
        "Kılavuz dışı yanıt üretmez; güvenlik uyarılarını öne çıkarır",
        "Çözülemeyen talepler Türkçe özetle servis ekibine iletilir",
        "Fotoğraftan arıza ve parça tanıma (AI Servis Pro)",
      ],
    },
    en: {
      id: "service-assistant",
      name: "Source-Cited Service Assistant",
      summary: "An AI-supported service assistant that answers only from your approved manual, citing the page.",
      description:
        "The operator's question is answered from the relevant section of the manual, and the source page is shown. Questions with no answer in the manual are not answered; they are forwarded to your service team with a summary.",
      points: [
        "Source page and section number with every answer",
        "Operators ask in their own language and get the answer in it: TR, DE, EN, FR, AR",
        "No answers outside the manual; safety warnings are highlighted",
        "Unresolved requests are forwarded to your service team with a summary",
        "Fault and part recognition from photos (AI Service Pro)",
      ],
    },
  },
  {
    key: "3d",
    Icon: Box,
    tr: {
      id: "3d-webar",
      name: "3D Parça Seçici ve WebAR",
      summary: "3D model üzerinde parçaya dokunarak doğru parça numarası; uygulama gerektirmeyen 1:1 artırılmış gerçeklik.",
      description:
        "Teknisyen 3D modelde ilgili parçaya dokunur, parça numarası ve stok bilgisiyle talep açar. Satış tarafında müşteri ürünü kendi mekânında gerçek ölçüsünde görür.",
      points: [
        "Parça numarası, stok durumu ve talep akışı",
        "Tarayıcıda çalışan 1:1 WebAR; uygulama indirilmez",
        "CAD dosyası veya ürün fotoğraflarından model hazırlığı",
        "Bayiler için paylaşılabilir ürün linki",
      ],
    },
    en: {
      id: "3d-webar",
      name: "3D Part Selector and WebAR",
      summary: "Tap a part on the 3D model to get the correct part number; 1:1 augmented reality with no app required.",
      description:
        "The technician taps the part on the 3D model and opens a request with the part number and stock status. On the sales side, the customer sees the product at true scale in their own space.",
      points: [
        "Part number, stock status and request flow",
        "1:1 WebAR in the browser; nothing to install",
        "Models prepared from CAD files or product photos",
        "Shareable product links for dealers",
      ],
    },
  },
  {
    key: "analytics",
    Icon: ChartColumn,
    tr: {
      id: "saha-analitigi",
      name: "Saha Analitiği ve Raporlama",
      summary: "Hangi ürün, hangi ülkede, hangi bölüm için açılıyor: anonim kullanım verisiyle ürün ve servis kararları.",
      description:
        "Son kullanıcıdan kişisel veri istenmez. Toplanan anonim kullanım verisi, Ar-Ge ve servis planlaması için aylık rapora dönüştürülür.",
      points: [
        "Ülke, dil ve bölüm bazında kullanım dağılımı",
        "Aylık arıza ve soru dağılımı raporu",
        "AR'da ürünü inceleyen potansiyel müşteri bildirimi",
        "Yönetim için özet karne",
      ],
    },
    en: {
      id: "field-analytics",
      name: "Field Analytics and Reporting",
      summary: "Which product is opened, in which country, for which section: product and service decisions from anonymous usage data.",
      description:
        "No personal data is requested from end users. Anonymous usage data is turned into a monthly report for R&D and service planning.",
      points: [
        "Usage by country, language and manual section",
        "Monthly fault and question distribution report",
        "Lead alerts when a prospect views the product in AR",
        "Executive summary scorecard",
      ],
    },
  },
];

export function getSolutions(locale: Locale): Solution[] {
  return DATA.map((d) => ({ key: d.key, Icon: d.Icon, ...d[locale] }));
}

export function getSolution(locale: Locale, key: SolutionKey): Solution {
  return getSolutions(locale).find((s) => s.key === key)!;
}

export const solutionHref = (locale: Locale, s: Solution) => path("solutions", locale, undefined, s.id);
