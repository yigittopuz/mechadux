import { path, type Locale } from "@/i18n/config";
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
export const LEGAL_UPDATED: Record<Locale, string> = { tr: "[gg.aa.yyyy]", en: "[dd.mm.yyyy]" };

export type LegalBlock = { h: string; p?: string[]; list?: string[] };
type LegalKey = "kvkk" | "gizlilik" | "cerez";
export type LegalDoc = { title: string; description: string; blocks: LegalBlock[] };
export type LegalPage = LegalDoc & { key: LegalKey; slug: string };

const C = COMPANY;

const TR: Record<LegalKey, LegalDoc> = {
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

const EN: Record<LegalKey, LegalDoc> = {
  kvkk: {
    title: "Personal Data Protection Notice",
    description: "Information notice under Turkish Law No. 6698 on the Protection of Personal Data (KVKK) regarding the contact form and contact channels.",
    blocks: [
      {
        h: "1. Data controller",
        p: [
          `Under Turkish Law No. 6698 on the Protection of Personal Data ("KVKK"), your personal data is processed by ${C.legalName} ("Mechadux") as data controller, within the scope described below.`,
          `Address: ${C.address} · MERSIS: ${C.mersis} · Email: ${C.email}`,
        ],
      },
      {
        h: "2. Personal data processed",
        p: ["If you fill in the contact form on mechadux.com, the following data is processed:"],
        list: [
          "Identity and contact: full name, business email address, phone number (optional)",
          "Professional information: company name, industry, package of interest",
          "Request content: the information you write in the message field",
          "Transaction security: IP address, date-time and browser information kept in the hosting provider's server logs when you access the site",
        ],
      },
      {
        h: "3. Purposes of processing",
        list: [
          "Responding to your demo, quote and information requests",
          "Carrying out the quotation and contract processes related to your request",
          "Ensuring the security of the site and preventing misuse",
          "Fulfilling obligations arising from legislation",
        ],
      },
      {
        h: "4. Legal grounds",
        p: [
          "Your personal data is processed under Article 5(2) KVKK on the grounds that processing is directly related to the conclusion or performance of a contract (c), is necessary for the data controller to fulfil its legal obligations (ç), and is necessary for our legitimate interests provided that it does not harm your fundamental rights and freedoms (f).",
        ],
      },
      {
        h: "5. Method of collection",
        p: [
          "Data is collected electronically through the contact form, and through the relevant channel if you contact us via WhatsApp, phone or email.",
        ],
      },
      {
        h: "6. Transfers",
        p: [
          "Your personal data may be transferred, limited to the purposes above, to the suppliers from whom we obtain hosting and form infrastructure services ([hosting provider], [form/email infrastructure provider]) and, where legally required, to competent public authorities.",
          "Where suppliers' servers are located outside Türkiye, transfers are carried out in accordance with the conditions set out in Article 9 KVKK.",
          "If you use the WhatsApp links, messaging takes place on the WhatsApp (Meta Platforms) infrastructure and is subject to that service's privacy terms.",
        ],
      },
      {
        h: "7. Retention period",
        p: [
          "Data processed in connection with a request is kept for [period] after the request is concluded and, if a contract is concluded, for the periods required by the relevant legislation; at the end of that period it is deleted, destroyed or anonymised.",
        ],
      },
      {
        h: "8. Your rights (Article 11 KVKK)",
        p: ["By applying to the data controller, you may:"],
        list: [
          "Learn whether your personal data is processed and, if so, request information about it",
          "Learn the purpose of processing and whether data is used in line with that purpose",
          "Know the third parties in Türkiye or abroad to whom your data is transferred",
          "Request correction if data is incomplete or inaccurate, request deletion or destruction under the conditions of Article 7 KVKK, and request that these actions be notified to third parties to whom the data was transferred",
          "Object to a result against you arising from analysis exclusively by automated systems",
          "Claim compensation for damage arising from unlawful processing",
        ],
      },
      {
        h: "9. How to apply",
        p: [
          `You may send your application in writing, in accordance with the Communiqué on the Procedures and Principles of Application to the Data Controller, to ${C.address} or to ${C.email}. Applications are concluded free of charge within 30 days at the latest.`,
        ],
      },
    ],
  },
  gizlilik: {
    title: "Privacy Policy",
    description: "Privacy policy on how information is handled on the mechadux.com website and the Mechadux platform.",
    blocks: [
      {
        h: "Scope",
        p: [
          `This policy covers the mechadux.com website operated by ${C.legalName} and the digital product pages published on behalf of our customers (qr.mechadux.com and customer subdomains).`,
        ],
      },
      {
        h: "Website",
        list: [
          "The site does not use cookies or analytics/tracking tools that identify users.",
          "Fonts are served from our own server; no requests are sent to third-party font or advertising servers during your visit.",
          "Information you share through the contact form is used only to respond to your request. Details are set out in the Personal Data Protection Notice.",
        ],
      },
      {
        h: "Digital product pages",
        list: [
          "End users viewing product pages are not asked for their name, phone number or registration.",
          "Anonymous usage statistics (e.g. language, country, section viewed) are kept to improve the product and service; this data does not identify individuals.",
          "Questions typed into the service assistant are processed anonymously to improve answer quality. Users are advised not to include personal data in their questions.",
          "Content is hosted in data centres located in the European Union.",
        ],
      },
      {
        h: "Customer content",
        p: [
          "Manuals, translations and technical content uploaded by our customers belong to the customer; they are processed only to provide the service and are delivered as static HTML and PDF on the customer's request.",
        ],
      },
      {
        h: "Security",
        p: [
          "Connections are served encrypted (HTTPS). Access to the management panel is limited to authorised users, and content changes are logged.",
        ],
      },
      {
        h: "Contact",
        p: [`For privacy questions: ${C.email}`],
      },
    ],
  },
  cerez: {
    title: "Cookie Policy",
    description: "Information on the use of cookies on the mechadux.com website.",
    blocks: [
      {
        h: "What cookies are",
        p: [
          "Cookies are small text files saved to your browser by the website you visit. They can be used for session management, remembering preferences or keeping visit statistics.",
        ],
      },
      {
        h: "Cookies used on this site",
        p: [
          "mechadux.com does not use cookies that identify or track visitors. There are no analytics, advertising or social media tracking tools on the site, so no cookie consent is requested.",
          "The hosting infrastructure may create short-lived records that are technically necessary to serve the site securely and without interruption.",
        ],
      },
      {
        h: "Third-party links",
        p: [
          "When you click links to external services such as WhatsApp, that service's own cookie and privacy policies apply.",
        ],
      },
      {
        h: "Managing your preferences",
        p: [
          "You can delete or block cookies at any time in your browser settings. This site does not depend on cookies to work.",
        ],
      },
      {
        h: "Changes",
        p: [
          "If an analytics tool is added to the site in future, this policy will be updated and your explicit consent will be obtained where required.",
        ],
      },
    ],
  },
};

const SLUGS: Record<LegalKey, Record<Locale, string>> = {
  kvkk: { tr: "kvkk", en: "data-protection" },
  gizlilik: { tr: "gizlilik", en: "privacy" },
  cerez: { tr: "cerez", en: "cookies" },
};

const KEYS: LegalKey[] = ["kvkk", "gizlilik", "cerez"];

export const LEGAL_DOCS: Record<Locale, LegalPage[]> = {
  tr: KEYS.map((key) => ({ key, slug: SLUGS[key].tr, ...TR[key] })),
  en: KEYS.map((key) => ({ key, slug: SLUGS[key].en, ...EN[key] })),
};

export const getLegalDoc = (l: Locale, slug: string) => LEGAL_DOCS[l].find((d) => d.slug === slug);
export const getLegalDocByKey = (l: Locale, key: LegalKey) => LEGAL_DOCS[l].find((d) => d.key === key)!;
export const legalHref = (l: Locale, slug: string) => path("legal", l, slug);

export function translateLegalSlug(slug: string, from: Locale, to: Locale): string | undefined {
  const key = KEYS.find((k) => SLUGS[k][from] === slug);
  return key ? SLUGS[key][to] : undefined;
}
