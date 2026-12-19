import { COMPANY } from "@/lib/site";

/*
 * Yasal metin TASLAKLARI.
 * Bu sitenin gerçek veri akışına göre yazılmıştır: iletişim formu, WhatsApp bağlantıları, barındırma kayıtları.
 * Site kendi çerezini kullanmaz; analiz/izleme aracı yoktur; fontlar sunucudan (self-host) yüklenir.
 * TODO: Yayın öncesi hukuk danışmanınca gözden geçirilmeli. Köşeli parantezli alanlar doldurulmalı.
 * Gözden geçirme tamamlanınca LEGAL_DRAFT = false yapın (sayfalardaki "taslak" uyarısı kalkar).
 * Siteye analiz aracı (ör. Google Analytics) eklenirse Çerez Politikası ve çerez onay mekanizması güncellenmelidir.
 */
export const LEGAL_DRAFT = true;
export const LEGAL_UPDATED = "[gg.aa.yyyy]";

export type LegalBlock = { h: string; p?: string[]; list?: string[] };
export type LegalDoc = { title: string; description: string; blocks: LegalBlock[] };

const C = COMPANY;

export const LEGAL_DOCS: Record<"kvkk" | "gizlilik" | "cerez", LegalDoc> = {
  kvkk: {
    title: "KVKK Aydınlatma Metni",
    description: "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında iletişim formu ve iletişim kanallarına ilişkin aydınlatma metni.",
    blocks: [
      {
        h: "1. Veri sorumlusu",
        p: [
          `6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla ${C.legalName} ("Mechadux") tarafından aşağıda açıklanan kapsamda işlenmektedir.`,
          `Adres: ${C.address} · MERSİS: ${C.mersis} · E-posta: ${C.email}`,
        ],
      },
      {
        h: "2. İşlenen kişisel veriler",
        p: ["mechadux.com üzerindeki iletişim formunu doldurmanız halinde aşağıdaki veriler işlenir:"],
        list: [
          "Kimlik ve iletişim: ad soyad, kurumsal e-posta adresi, telefon numarası (isteğe bağlı)",
          "Mesleki bilgi: firma adı, sektör, ilgilendiğiniz paket",
          "Talep içeriği: mesaj alanına yazdığınız bilgiler",
          "İşlem güvenliği: siteye erişim sırasında barındırma sağlayıcısının sunucu kayıtlarında tutulan IP adresi, tarih-saat ve tarayıcı bilgisi",
        ],
      },
      {
        h: "3. İşleme amaçları",
        list: [
          "Demo, teklif ve bilgi taleplerinizi yanıtlamak",
          "Talebinize uygun teklif ve sözleşme süreçlerini yürütmek",
          "Sitenin güvenliğini sağlamak ve kötüye kullanımı önlemek",
          "Mevzuattan doğan yükümlülükleri yerine getirmek",
        ],
      },
      {
        h: "4. Hukuki sebepler",
        p: [
          "Kişisel verileriniz KVKK m.5/2 kapsamında; bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (c), veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi (ç) ve temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru menfaatimiz için zorunlu olması (f) hukuki sebeplerine dayanılarak işlenir.",
        ],
      },
      {
        h: "5. Toplama yöntemi",
        p: [
          "Veriler, iletişim formu aracılığıyla elektronik ortamda; WhatsApp, telefon veya e-posta ile bizimle iletişime geçmeniz halinde ilgili kanal üzerinden toplanır.",
        ],
      },
      {
        h: "6. Aktarım",
        p: [
          "Kişisel verileriniz yalnızca yukarıdaki amaçlarla sınırlı olarak; barındırma ve form altyapısı hizmeti aldığımız tedarikçilere ([barındırma sağlayıcısı], [form/e-posta altyapı sağlayıcısı]) ve yasal zorunluluk halinde yetkili kamu kurumlarına aktarılabilir.",
          "Tedarikçilerin sunucularının yurt dışında bulunması halinde aktarım, KVKK m.9'da öngörülen şartlara uygun olarak gerçekleştirilir.",
          "WhatsApp bağlantılarını kullanmanız halinde mesajlaşma, WhatsApp (Meta Platforms) altyapısı üzerinden gerçekleşir ve ilgili hizmetin gizlilik koşullarına tabidir.",
        ],
      },
      {
        h: "7. Saklama süresi",
        p: [
          "Talep kapsamında işlenen veriler, talebin sonuçlanmasından itibaren [süre] boyunca, sözleşme kurulması halinde ilgili mevzuatta öngörülen süreler boyunca saklanır; sürenin sonunda silinir, yok edilir veya anonim hale getirilir.",
        ],
      },
      {
        h: "8. Haklarınız (KVKK m.11)",
        p: ["Veri sorumlusuna başvurarak:"],
        list: [
          "Kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme",
          "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme",
          "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme",
          "Eksik veya yanlış işlenmişse düzeltilmesini, KVKK m.7 şartları çerçevesinde silinmesini veya yok edilmesini isteme ve bu işlemlerin aktarılan üçüncü kişilere bildirilmesini talep etme",
          "Münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme",
          "Kanuna aykırı işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme",
        ],
      },
      {
        h: "9. Başvuru",
        p: [
          `Başvurularınızı, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'e uygun olarak yazılı şekilde ${C.address} adresine veya ${C.email} adresine iletebilirsiniz. Başvurular en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.`,
        ],
      },
    ],
  },
  gizlilik: {
    title: "Gizlilik Politikası",
    description: "mechadux.com web sitesi ve Mechadux platformunda bilgilerin nasıl işlendiğine ilişkin gizlilik politikası.",
    blocks: [
      {
        h: "Kapsam",
        p: [
          `Bu politika, ${C.legalName} tarafından işletilen mechadux.com web sitesini ve müşterilerimiz adına yayınlanan dijital ürün sayfalarını (qr.mechadux.com ve müşteri alt alan adları) kapsar.`,
        ],
      },
      {
        h: "Web sitesi",
        list: [
          "Site, kullanıcıyı tanımlayan çerez veya analiz/izleme aracı kullanmaz.",
          "Yazı tipleri kendi sunucumuzdan yüklenir; ziyaretiniz sırasında üçüncü taraf font veya reklam sunucularına istek gönderilmez.",
          "İletişim formu ile paylaştığınız bilgiler yalnızca talebinizi yanıtlamak için kullanılır. Ayrıntılar KVKK Aydınlatma Metni'nde yer alır.",
        ],
      },
      {
        h: "Dijital ürün sayfaları",
        list: [
          "Ürün sayfalarını görüntüleyen son kullanıcılardan ad, telefon veya kayıt istenmez.",
          "Ürün ve servis iyileştirmesi için anonim kullanım istatistikleri (ör. dil, ülke, görüntülenen bölüm) tutulur; bu veriler kişiyi tanımlamaz.",
          "Servis asistanına yazılan sorular, yanıt kalitesini artırmak amacıyla anonim olarak işlenir. Kullanıcıların sorulara kişisel veri yazmaması önerilir.",
          "İçerik, Avrupa Birliği'nde bulunan veri merkezlerinde barındırılır.",
        ],
      },
      {
        h: "Müşteri içerikleri",
        p: [
          "Müşterilerimizin yüklediği kılavuz, çeviri ve teknik içerikler müşteriye aittir; yalnızca hizmetin sunulması amacıyla işlenir ve müşteri talep ettiğinde statik HTML ve PDF olarak teslim edilir.",
        ],
      },
      {
        h: "Güvenlik",
        p: [
          "Bağlantılar şifreli (HTTPS) olarak sunulur. Yönetim paneline erişim yetkilendirilmiş kullanıcılarla sınırlıdır ve içerik değişiklikleri kayıt altında tutulur.",
        ],
      },
      {
        h: "İletişim",
        p: [`Gizlilikle ilgili sorularınız için: ${C.email}`],
      },
    ],
  },
  cerez: {
    title: "Çerez Politikası",
    description: "mechadux.com web sitesinde çerez kullanımına ilişkin bilgilendirme.",
    blocks: [
      {
        h: "Çerez nedir",
        p: [
          "Çerezler, ziyaret ettiğiniz web sitesi tarafından tarayıcınıza kaydedilen küçük metin dosyalarıdır. Oturum yönetimi, tercihlerin hatırlanması veya ziyaret istatistiklerinin tutulması gibi amaçlarla kullanılabilir.",
        ],
      },
      {
        h: "Bu sitede kullanılan çerezler",
        p: [
          "mechadux.com, ziyaretçileri tanımlayan veya takip eden çerez kullanmaz. Sitede analiz, reklam veya sosyal medya izleme aracı bulunmaz. Bu nedenle çerez onayı istenmez.",
          "Barındırma altyapısı, sitenin güvenli ve kesintisiz sunulması için teknik olarak zorunlu kısa süreli kayıtlar oluşturabilir.",
        ],
      },
      {
        h: "Üçüncü taraf bağlantılar",
        p: [
          "WhatsApp gibi harici hizmetlere ait bağlantılara tıkladığınızda ilgili hizmetin kendi çerez ve gizlilik politikaları geçerli olur.",
        ],
      },
      {
        h: "Tercihlerin yönetimi",
        p: [
          "Tarayıcınızın ayarlarından çerezleri dilediğiniz zaman silebilir veya engelleyebilirsiniz. Bu sitenin işleyişi çerezlere bağlı değildir.",
        ],
      },
      {
        h: "Değişiklikler",
        p: [
          "Siteye ileride analiz aracı eklenmesi halinde bu politika güncellenecek ve gerekli durumlarda açık rızanız alınacaktır.",
        ],
      },
    ],
  },
};
