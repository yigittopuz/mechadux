import { BookOpen, Box, ChartColumn, MessagesSquare, type LucideIcon } from "lucide-react";

export type Solution = {
  id: string;
  Icon: LucideIcon;
  name: string;
  summary: string;
  description: string;
  points: string[];
};

export const SOLUTIONS: Solution[] = [
  {
    id: "dijital-kilavuz",
    Icon: BookOpen,
    name: "Dijital Kullanım Kılavuzu",
    summary: "2023/1230/AB şartlarına göre yapılandırılmış, kalıcı QR ile erişilen çok dilli kılavuz.",
    description:
      "Kılavuzunuz, ürün üzerindeki tek bir QR kod ile telefon diline göre açılır. Adres sabittir; kurumsal siteniz yenilense de etiketteki kod çalışmaya devam eder.",
    points: [
      "Kendi alt alan adınızda kalıcı adres (qr.firmaniz.com)",
      "Telefon diline göre otomatik dil seçimi: TR, DE, EN, FR ve onaylı ek diller",
      "Revizyon geçmişi; sahada her zaman yürürlükteki sürüm görüntülenir",
      "İndirilebilir ve yazdırılabilir PDF, talep halinde basılı kopya akışı",
      "Baskıya hazır güvenlik bilgileri föyü",
    ],
  },
  {
    id: "servis-asistani",
    Icon: MessagesSquare,
    name: "Kaynaklı Servis Asistanı",
    summary: "Yalnızca onaylı kılavuzunuzdan, sayfa atfıyla yanıt veren yapay zekâ destekli servis asistanı.",
    description:
      "Operatörün sorusu kılavuzdaki ilgili bölüme dayanarak yanıtlanır ve kaynak sayfa gösterilir. Kılavuzda karşılığı olmayan sorular yanıtlanmaz; servis ekibinize Türkçe özetle aktarılır.",
    points: [
      "Her yanıtta kaynak sayfa ve bölüm numarası",
      "Kılavuz dışı yanıt üretmez; güvenlik uyarılarını öne çıkarır",
      "Çözülemeyen talepler Türkçe özetle servis ekibine iletilir",
      "Fotoğraftan arıza ve parça tanıma (AI Servis Pro)",
    ],
  },
  {
    id: "3d-webar",
    Icon: Box,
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
  {
    id: "saha-analitigi",
    Icon: ChartColumn,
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
];

export const solutionHref = (id: string) => `/cozumler#${id}`;
