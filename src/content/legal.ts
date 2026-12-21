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
export const LEGAL_UPDATED: Record<Locale, string> = {
  tr: "[gg.aa.yyyy]",
  en: "[dd.mm.yyyy]",
  de: "[TT.MM.JJJJ]",
  fr: "[jj.mm.aaaa]",
  it: "[gg.mm.aaaa]",
  es: "[dd.mm.aaaa]",
};

export type LegalBlock = { h: string; p?: string[]; list?: string[] };
export type LegalKey = "kvkk" | "gizlilik" | "cerez";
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

// TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
// DE/FR/IT/ES metinleri İngilizce metin setinin çevirisidir (Türk hukuku/KVKK esaslı; veri sorumlusu Türkiye'dedir).

const DE: Record<LegalKey, LegalDoc> = {
  kvkk: {
    title: "Datenschutz­hinweis",
    description:
      "Datenschutz­hinweis nach dem türkischen Gesetz Nr. 6698 zum Schutz personenbezogener Daten (KVKK) zum Kontaktformular und zu den Kontaktkanälen.",
    blocks: [
      {
        h: "1. Verantwortlicher",
        p: [
          `Nach dem türkischen Gesetz Nr. 6698 zum Schutz personenbezogener Daten („KVKK“) werden Ihre personenbezogenen Daten von ${C.legalName} („Mechadux“) als Verantwortlichem in dem nachstehend beschriebenen Umfang verarbeitet.`,
          `Anschrift: ${C.address} · MERSIS: ${C.mersis} · E-Mail: ${C.email}`,
        ],
      },
      {
        h: "2. Verarbeitete personenbezogene Daten",
        p: ["Wenn Sie das Kontaktformular auf mechadux.com ausfüllen, werden folgende Daten verarbeitet:"],
        list: [
          "Identitäts- und Kontaktdaten: Vor- und Nachname, geschäftliche E-Mail-Adresse, Telefonnummer (optional)",
          "Berufliche Angaben: Firmenname, Branche, gewünschtes Paket",
          "Inhalt der Anfrage: die Angaben, die Sie in das Nachrichtenfeld eingeben",
          "Sicherheit der Verarbeitung: IP-Adresse, Datum und Uhrzeit sowie Browserinformationen, die beim Aufruf der Website in den Serverprotokollen des Hosting-Anbieters gespeichert werden",
        ],
      },
      {
        h: "3. Zwecke der Verarbeitung",
        list: [
          "Beantwortung Ihrer Demo-, Angebots- und Informationsanfragen",
          "Durchführung der Angebots- und Vertragsprozesse im Zusammenhang mit Ihrer Anfrage",
          "Gewährleistung der Sicherheit der Website und Verhinderung von Missbrauch",
          "Erfüllung gesetzlicher Pflichten",
        ],
      },
      {
        h: "4. Rechts­grundlagen",
        p: [
          "Ihre personenbezogenen Daten werden nach Art. 5 Abs. 2 KVKK verarbeitet, da die Verarbeitung unmittelbar mit dem Abschluss oder der Erfüllung eines Vertrags zusammenhängt (c), zur Erfüllung rechtlicher Pflichten des Verantwortlichen erforderlich ist (ç) und zur Wahrung unserer berechtigten Interessen erforderlich ist, sofern Ihre Grundrechte und Grundfreiheiten nicht beeinträchtigt werden (f).",
        ],
      },
      {
        h: "5. Art der Erhebung",
        p: [
          "Die Daten werden elektronisch über das Kontaktformular erhoben sowie über den jeweiligen Kanal, wenn Sie uns per WhatsApp, Telefon oder E-Mail kontaktieren.",
        ],
      },
      {
        h: "6. Übermittlung",
        p: [
          "Ihre personenbezogenen Daten können, beschränkt auf die oben genannten Zwecke, an die Anbieter unserer Hosting- und Formularinfrastruktur ([Hosting-Anbieter], [Anbieter der Formular-/E-Mail-Infrastruktur]) sowie, soweit gesetzlich vorgeschrieben, an zuständige Behörden übermittelt werden.",
          "Befinden sich die Server der Anbieter außerhalb der Türkei, erfolgt die Übermittlung nach den in Art. 9 KVKK festgelegten Voraussetzungen.",
          "Wenn Sie die WhatsApp-Links nutzen, erfolgt die Kommunikation über die Infrastruktur von WhatsApp (Meta Platforms) und unterliegt deren Datenschutzbestimmungen.",
        ],
      },
      {
        h: "7. Speicherdauer",
        p: [
          "Im Rahmen einer Anfrage verarbeitete Daten werden nach Abschluss der Anfrage für [Frist] und, sofern ein Vertrag geschlossen wird, für die gesetzlich vorgeschriebenen Fristen gespeichert; nach Ablauf dieser Frist werden sie gelöscht, vernichtet oder anonymisiert.",
        ],
      },
      {
        h: "8. Ihre Rechte (Art. 11 KVKK)",
        p: ["Durch einen Antrag an den Verantwortlichen können Sie:"],
        list: [
          "erfahren, ob Ihre personenbezogenen Daten verarbeitet werden, und gegebenenfalls Auskunft darüber verlangen",
          "den Zweck der Verarbeitung erfahren und ob die Daten zweckentsprechend verwendet werden",
          "die Dritten im In- oder Ausland erfahren, an die Ihre Daten übermittelt werden",
          "die Berichtigung unvollständiger oder unrichtiger Daten, die Löschung oder Vernichtung unter den Voraussetzungen von Art. 7 KVKK sowie die Mitteilung dieser Maßnahmen an Dritte verlangen, an die die Daten übermittelt wurden",
          "einem für Sie nachteiligen Ergebnis widersprechen, das ausschließlich durch automatisierte Analyse entsteht",
          "Ersatz des Schadens verlangen, der Ihnen durch rechtswidrige Verarbeitung entstanden ist",
        ],
      },
      {
        h: "9. Antragstellung",
        p: [
          `Sie können Ihren Antrag gemäß der Mitteilung über die Verfahren und Grundsätze für Anträge an den Verantwortlichen schriftlich an ${C.address} oder an ${C.email} richten. Anträge werden unentgeltlich und spätestens innerhalb von 30 Tagen beantwortet.`,
        ],
      },
    ],
  },
  gizlilik: {
    title: "Datenschutz­erklärung",
    description: "Datenschutz­erklärung zum Umgang mit Informationen auf der Website mechadux.com und der Mechadux-Plattform.",
    blocks: [
      {
        h: "Geltungs­bereich",
        p: [
          `Diese Erklärung gilt für die von ${C.legalName} betriebene Website mechadux.com und für die im Auftrag unserer Kunden veröffentlichten digitalen Produktseiten (qr.mechadux.com und Kunden-Subdomains).`,
        ],
      },
      {
        h: "Website",
        list: [
          "Die Website verwendet weder Cookies noch Analyse- oder Tracking-Werkzeuge, die Nutzer identifizieren.",
          "Schriftarten werden von unserem eigenen Server geladen; bei Ihrem Besuch werden keine Anfragen an Schrift- oder Werbeserver Dritter gesendet.",
          "Angaben, die Sie über das Kontaktformular übermitteln, werden ausschließlich zur Beantwortung Ihrer Anfrage verwendet. Einzelheiten enthält der Datenschutz­hinweis.",
        ],
      },
      {
        h: "Digitale Produktseiten",
        list: [
          "Endnutzer, die Produktseiten aufrufen, werden weder nach Namen oder Telefonnummer gefragt noch zur Registrierung aufgefordert.",
          "Zur Verbesserung von Produkt und Service werden anonyme Nutzungsstatistiken (z. B. Sprache, Land, aufgerufener Abschnitt) erfasst; diese Daten lassen keinen Rückschluss auf Personen zu.",
          "Fragen an den Service-Assistenten werden zur Verbesserung der Antwortqualität anonym verarbeitet. Nutzer sollten in ihren Fragen keine personenbezogenen Daten angeben.",
          "Die Inhalte werden in Rechenzentren in der Europäischen Union gehostet.",
        ],
      },
      {
        h: "Kundeninhalte",
        p: [
          "Von unseren Kunden hochgeladene Anleitungen, Übersetzungen und technische Inhalte gehören dem Kunden; sie werden ausschließlich zur Erbringung des Dienstes verarbeitet und auf Wunsch des Kunden als statisches HTML und PDF übergeben.",
        ],
      },
      {
        h: "Sicherheit",
        p: [
          "Verbindungen werden verschlüsselt (HTTPS) bereitgestellt. Der Zugang zum Verwaltungsbereich ist auf berechtigte Nutzer beschränkt, und Inhaltsänderungen werden protokolliert.",
        ],
      },
      {
        h: "Kontakt",
        p: [`Bei Fragen zum Datenschutz: ${C.email}`],
      },
    ],
  },
  cerez: {
    title: "Cookie-Richtlinie",
    description: "Informationen zur Verwendung von Cookies auf der Website mechadux.com.",
    blocks: [
      {
        h: "Was Cookies sind",
        p: [
          "Cookies sind kleine Textdateien, die von der besuchten Website in Ihrem Browser gespeichert werden. Sie können etwa zur Sitzungsverwaltung, zum Speichern von Einstellungen oder für Besuchsstatistiken eingesetzt werden.",
        ],
      },
      {
        h: "Auf dieser Website verwendete Cookies",
        p: [
          "mechadux.com verwendet keine Cookies, die Besucher identifizieren oder verfolgen. Auf der Website gibt es keine Analyse-, Werbe- oder Social-Media-Tracking-Werkzeuge; daher wird keine Cookie-Einwilligung abgefragt.",
          "Die Hosting-Infrastruktur kann kurzlebige, technisch notwendige Einträge erzeugen, um die Website sicher und unterbrechungsfrei bereitzustellen.",
        ],
      },
      {
        h: "Links zu Drittanbietern",
        p: [
          "Wenn Sie Links zu externen Diensten wie WhatsApp anklicken, gelten deren eigene Cookie- und Datenschutzrichtlinien.",
        ],
      },
      {
        h: "Verwaltung Ihrer Einstellungen",
        p: [
          "Sie können Cookies jederzeit in den Einstellungen Ihres Browsers löschen oder blockieren. Die Funktion dieser Website hängt nicht von Cookies ab.",
        ],
      },
      {
        h: "Änderungen",
        p: [
          "Wird der Website künftig ein Analysewerkzeug hinzugefügt, wird diese Richtlinie aktualisiert und, soweit erforderlich, Ihre ausdrückliche Einwilligung eingeholt.",
        ],
      },
    ],
  },
};

const FR: Record<LegalKey, LegalDoc> = {
  kvkk: {
    title: "Notice d’information sur la protection des données personnelles",
    description:
      "Notice d’information relative au formulaire de contact et aux canaux de contact, établie en application de la loi turque n° 6698 sur la protection des données personnelles (KVKK).",
    blocks: [
      {
        h: "1. Responsable du traitement",
        p: [
          `Conformément à la loi turque n° 6698 sur la protection des données personnelles (« KVKK »), vos données personnelles sont traitées par ${C.legalName} (« Mechadux »), en qualité de responsable du traitement, dans les limites décrites ci-dessous.`,
          `Adresse : ${C.address} · MERSIS : ${C.mersis} · E-mail : ${C.email}`,
        ],
      },
      {
        h: "2. Données personnelles traitées",
        p: ["Lorsque vous remplissez le formulaire de contact sur mechadux.com, les données suivantes sont traitées :"],
        list: [
          "Identité et coordonnées : nom et prénom, adresse e-mail professionnelle, numéro de téléphone (facultatif)",
          "Informations professionnelles : nom de l’entreprise, secteur, offre qui vous intéresse",
          "Contenu de la demande : les informations saisies dans le champ message",
          "Sécurité des opérations : adresse IP, date et heure et informations sur le navigateur conservées dans les journaux serveur de l’hébergeur lors de l’accès au site",
        ],
      },
      {
        h: "3. Finalités du traitement",
        list: [
          "Répondre à vos demandes de démonstration, de devis et d’information",
          "Mener les processus de devis et de contrat liés à votre demande",
          "Assurer la sécurité du site et prévenir les usages abusifs",
          "Respecter les obligations découlant de la législation",
        ],
      },
      {
        h: "4. Bases juridiques",
        p: [
          "Vos données personnelles sont traitées sur le fondement de l’article 5, paragraphe 2, de la KVKK, au motif que le traitement est directement lié à la conclusion ou à l’exécution d’un contrat (c), qu’il est nécessaire au respect des obligations légales du responsable du traitement (ç) et qu’il est nécessaire à nos intérêts légitimes, à condition de ne pas porter atteinte à vos droits et libertés fondamentaux (f).",
        ],
      },
      {
        h: "5. Mode de collecte",
        p: [
          "Les données sont collectées par voie électronique au moyen du formulaire de contact, ainsi que par le canal concerné si vous nous contactez par WhatsApp, par téléphone ou par e-mail.",
        ],
      },
      {
        h: "6. Transferts",
        p: [
          "Vos données personnelles peuvent être transmises, dans la limite des finalités ci-dessus, aux prestataires qui nous fournissent les services d’hébergement et d’infrastructure de formulaire ([hébergeur], [prestataire de l’infrastructure formulaire/e-mail]) et, lorsque la loi l’exige, aux autorités publiques compétentes.",
          "Lorsque les serveurs des prestataires sont situés hors de Turquie, les transferts sont effectués conformément aux conditions prévues à l’article 9 de la KVKK.",
          "Si vous utilisez les liens WhatsApp, les échanges passent par l’infrastructure de WhatsApp (Meta Platforms) et sont soumis aux conditions de confidentialité de ce service.",
        ],
      },
      {
        h: "7. Durée de conservation",
        p: [
          "Les données traitées dans le cadre d’une demande sont conservées pendant [durée] après la clôture de la demande et, en cas de conclusion d’un contrat, pendant les durées prévues par la législation applicable ; à l’issue de cette période, elles sont supprimées, détruites ou anonymisées.",
        ],
      },
      {
        h: "8. Vos droits (article 11 de la KVKK)",
        p: ["En adressant une demande au responsable du traitement, vous pouvez :"],
        list: [
          "savoir si vos données personnelles sont traitées et, le cas échéant, demander des informations à ce sujet",
          "connaître la finalité du traitement et savoir si les données sont utilisées conformément à cette finalité",
          "connaître les tiers, en Turquie ou à l’étranger, auxquels vos données sont transférées",
          "demander la rectification de données incomplètes ou inexactes, leur suppression ou leur destruction dans les conditions de l’article 7 de la KVKK, ainsi que la notification de ces opérations aux tiers destinataires des données",
          "vous opposer à un résultat qui vous est défavorable découlant d’une analyse effectuée exclusivement par des systèmes automatisés",
          "demander réparation du préjudice subi du fait d’un traitement illicite",
        ],
      },
      {
        h: "9. Comment exercer vos droits",
        p: [
          `Vous pouvez adresser votre demande par écrit, conformément au Communiqué relatif aux procédures et principes de demande auprès du responsable du traitement, à ${C.address} ou à ${C.email}. Les demandes sont traitées gratuitement dans un délai maximal de 30 jours.`,
        ],
      },
    ],
  },
  gizlilik: {
    title: "Politique de confidentialité",
    description: "Politique de confidentialité relative au traitement des informations sur le site mechadux.com et la plateforme Mechadux.",
    blocks: [
      {
        h: "Champ d’application",
        p: [
          `La présente politique couvre le site mechadux.com exploité par ${C.legalName} ainsi que les pages produit numériques publiées pour le compte de nos clients (qr.mechadux.com et sous-domaines clients).`,
        ],
      },
      {
        h: "Site web",
        list: [
          "Le site n’utilise ni cookies ni outils d’analyse ou de suivi permettant d’identifier les utilisateurs.",
          "Les polices sont chargées depuis notre propre serveur ; aucune requête n’est envoyée à des serveurs tiers de polices ou de publicité pendant votre visite.",
          "Les informations transmises via le formulaire de contact sont utilisées uniquement pour répondre à votre demande. Le détail figure dans la Notice d’information sur la protection des données personnelles.",
        ],
      },
      {
        h: "Pages produit numériques",
        list: [
          "Il n’est demandé aux utilisateurs finaux consultant les pages produit ni nom, ni numéro de téléphone, ni inscription.",
          "Des statistiques d’utilisation anonymes (par exemple langue, pays, section consultée) sont conservées pour améliorer le produit et le service ; ces données ne permettent pas d’identifier les personnes.",
          "Les questions saisies dans l’assistant de service sont traitées de manière anonyme afin d’améliorer la qualité des réponses. Il est recommandé de ne pas inclure de données personnelles dans les questions.",
          "Les contenus sont hébergés dans des centres de données situés dans l’Union européenne.",
        ],
      },
      {
        h: "Contenus des clients",
        p: [
          "Les notices, traductions et contenus techniques téléversés par nos clients appartiennent au client ; ils sont traités uniquement pour fournir le service et sont remis au format HTML statique et PDF à la demande du client.",
        ],
      },
      {
        h: "Sécurité",
        p: [
          "Les connexions sont chiffrées (HTTPS). L’accès au panneau d’administration est réservé aux utilisateurs autorisés et les modifications de contenu sont journalisées.",
        ],
      },
      {
        h: "Contact",
        p: [`Pour toute question relative à la confidentialité : ${C.email}`],
      },
    ],
  },
  cerez: {
    title: "Politique relative aux cookies",
    description: "Informations sur l’utilisation des cookies sur le site mechadux.com.",
    blocks: [
      {
        h: "Qu’est-ce qu’un cookie",
        p: [
          "Les cookies sont de petits fichiers texte enregistrés dans votre navigateur par le site que vous consultez. Ils peuvent servir à la gestion de session, à la mémorisation de préférences ou à l’établissement de statistiques de visite.",
        ],
      },
      {
        h: "Cookies utilisés sur ce site",
        p: [
          "mechadux.com n’utilise pas de cookies permettant d’identifier ou de suivre les visiteurs. Le site ne comporte aucun outil d’analyse, de publicité ou de suivi des réseaux sociaux ; aucun consentement aux cookies n’est donc demandé.",
          "L’infrastructure d’hébergement peut générer des enregistrements de courte durée, techniquement nécessaires pour servir le site de manière sûre et continue.",
        ],
      },
      {
        h: "Liens vers des services tiers",
        p: [
          "Lorsque vous cliquez sur des liens vers des services externes tels que WhatsApp, les politiques de cookies et de confidentialité de ces services s’appliquent.",
        ],
      },
      {
        h: "Gestion de vos préférences",
        p: [
          "Vous pouvez à tout moment supprimer ou bloquer les cookies dans les paramètres de votre navigateur. Le fonctionnement de ce site ne dépend pas des cookies.",
        ],
      },
      {
        h: "Modifications",
        p: [
          "Si un outil d’analyse est ajouté au site à l’avenir, la présente politique sera mise à jour et votre consentement explicite sera recueilli lorsque cela est requis.",
        ],
      },
    ],
  },
};

const IT: Record<LegalKey, LegalDoc> = {
  kvkk: {
    title: "Informativa sulla protezione dei dati personali",
    description:
      "Informativa ai sensi della legge turca n. 6698 sulla protezione dei dati personali (KVKK) relativa al modulo di contatto e ai canali di contatto.",
    blocks: [
      {
        h: "1. Titolare del trattamento",
        p: [
          `Ai sensi della legge turca n. 6698 sulla protezione dei dati personali («KVKK»), i vostri dati personali sono trattati da ${C.legalName} («Mechadux») in qualità di titolare del trattamento, nei limiti di seguito descritti.`,
          `Indirizzo: ${C.address} · MERSIS: ${C.mersis} · E-mail: ${C.email}`,
        ],
      },
      {
        h: "2. Dati personali trattati",
        p: ["Se compilate il modulo di contatto su mechadux.com, vengono trattati i seguenti dati:"],
        list: [
          "Dati identificativi e di contatto: nome e cognome, indirizzo e-mail aziendale, numero di telefono (facoltativo)",
          "Informazioni professionali: ragione sociale, settore, pacchetto di interesse",
          "Contenuto della richiesta: le informazioni inserite nel campo messaggio",
          "Sicurezza delle operazioni: indirizzo IP, data e ora e informazioni sul browser registrati nei log del server del fornitore di hosting durante l’accesso al sito",
        ],
      },
      {
        h: "3. Finalità del trattamento",
        list: [
          "Rispondere alle vostre richieste di demo, preventivo e informazioni",
          "Gestire le procedure di preventivo e contratto collegate alla vostra richiesta",
          "Garantire la sicurezza del sito e prevenirne l’uso improprio",
          "Adempiere agli obblighi previsti dalla normativa",
        ],
      },
      {
        h: "4. Basi giuridiche",
        p: [
          "I vostri dati personali sono trattati ai sensi dell’art. 5, comma 2, KVKK, in quanto il trattamento è direttamente connesso alla conclusione o all’esecuzione di un contratto (c), è necessario per adempiere agli obblighi di legge del titolare (ç) ed è necessario per il perseguimento del nostro legittimo interesse, purché non pregiudichi i vostri diritti e le vostre libertà fondamentali (f).",
        ],
      },
      {
        h: "5. Modalità di raccolta",
        p: [
          "I dati sono raccolti in formato elettronico tramite il modulo di contatto e, se ci contattate via WhatsApp, telefono o e-mail, tramite il relativo canale.",
        ],
      },
      {
        h: "6. Trasferimenti",
        p: [
          "I vostri dati personali possono essere trasferiti, limitatamente alle finalità sopra indicate, ai fornitori dei servizi di hosting e di infrastruttura per i moduli ([fornitore di hosting], [fornitore dell’infrastruttura modulo/e-mail]) e, ove previsto dalla legge, alle autorità pubbliche competenti.",
          "Qualora i server dei fornitori si trovino al di fuori della Turchia, i trasferimenti avvengono nel rispetto delle condizioni previste dall’art. 9 KVKK.",
          "Se utilizzate i link WhatsApp, la comunicazione avviene tramite l’infrastruttura di WhatsApp (Meta Platforms) ed è soggetta alle condizioni sulla privacy di tale servizio.",
        ],
      },
      {
        h: "7. Periodo di conservazione",
        p: [
          "I dati trattati in relazione a una richiesta sono conservati per [periodo] dalla conclusione della richiesta e, in caso di stipula di un contratto, per i periodi previsti dalla normativa applicabile; al termine di tale periodo sono cancellati, distrutti o resi anonimi.",
        ],
      },
      {
        h: "8. I vostri diritti (art. 11 KVKK)",
        p: ["Rivolgendovi al titolare del trattamento, potete:"],
        list: [
          "sapere se i vostri dati personali sono trattati e, in caso affermativo, richiedere informazioni in merito",
          "conoscere la finalità del trattamento e verificare se i dati sono utilizzati in modo conforme a tale finalità",
          "conoscere i terzi, in Turchia o all’estero, ai quali i vostri dati sono trasferiti",
          "chiedere la rettifica dei dati incompleti o inesatti, la cancellazione o la distruzione alle condizioni dell’art. 7 KVKK e la comunicazione di tali operazioni ai terzi destinatari dei dati",
          "opporsi a un esito a voi sfavorevole derivante da un’analisi effettuata esclusivamente tramite sistemi automatizzati",
          "chiedere il risarcimento del danno subito a causa di un trattamento illecito",
        ],
      },
      {
        h: "9. Come presentare una richiesta",
        p: [
          `Potete inviare la vostra richiesta per iscritto, in conformità al Comunicato sulle procedure e i principi per le richieste al titolare del trattamento, a ${C.address} o a ${C.email}. Le richieste sono evase gratuitamente entro un massimo di 30 giorni.`,
        ],
      },
    ],
  },
  gizlilik: {
    title: "Informativa sulla privacy",
    description: "Informativa sulla privacy relativa al trattamento delle informazioni sul sito mechadux.com e sulla piattaforma Mechadux.",
    blocks: [
      {
        h: "Ambito di applicazione",
        p: [
          `La presente informativa riguarda il sito mechadux.com gestito da ${C.legalName} e le pagine prodotto digitali pubblicate per conto dei nostri clienti (qr.mechadux.com e sottodomini dei clienti).`,
        ],
      },
      {
        h: "Sito web",
        list: [
          "Il sito non utilizza cookie né strumenti di analisi o tracciamento che identificano gli utenti.",
          "I caratteri tipografici sono caricati dal nostro server; durante la visita non vengono inviate richieste a server di terzi per font o pubblicità.",
          "Le informazioni inviate tramite il modulo di contatto sono utilizzate esclusivamente per rispondere alla vostra richiesta. I dettagli sono riportati nell’Informativa sulla protezione dei dati personali.",
        ],
      },
      {
        h: "Pagine prodotto digitali",
        list: [
          "Agli utenti finali che consultano le pagine prodotto non vengono richiesti nome, numero di telefono o registrazione.",
          "Per migliorare il prodotto e il servizio vengono raccolte statistiche di utilizzo anonime (ad es. lingua, paese, sezione visualizzata); tali dati non identificano le persone.",
          "Le domande inserite nell’assistente di servizio sono trattate in forma anonima per migliorare la qualità delle risposte. Si raccomanda agli utenti di non inserire dati personali nelle domande.",
          "I contenuti sono ospitati in data center situati nell’Unione europea.",
        ],
      },
      {
        h: "Contenuti dei clienti",
        p: [
          "Manuali, traduzioni e contenuti tecnici caricati dai nostri clienti appartengono al cliente; sono trattati esclusivamente per l’erogazione del servizio e consegnati in formato HTML statico e PDF su richiesta del cliente.",
        ],
      },
      {
        h: "Sicurezza",
        p: [
          "Le connessioni sono cifrate (HTTPS). L’accesso al pannello di gestione è limitato agli utenti autorizzati e le modifiche ai contenuti vengono registrate.",
        ],
      },
      {
        h: "Contatti",
        p: [`Per domande sulla privacy: ${C.email}`],
      },
    ],
  },
  cerez: {
    title: "Informativa sui cookie",
    description: "Informazioni sull’uso dei cookie sul sito mechadux.com.",
    blocks: [
      {
        h: "Che cosa sono i cookie",
        p: [
          "I cookie sono piccoli file di testo che il sito visitato salva nel browser. Possono essere utilizzati per la gestione delle sessioni, per memorizzare le preferenze o per raccogliere statistiche sulle visite.",
        ],
      },
      {
        h: "Cookie utilizzati su questo sito",
        p: [
          "mechadux.com non utilizza cookie che identificano o tracciano i visitatori. Sul sito non sono presenti strumenti di analisi, pubblicità o tracciamento dei social media; pertanto non viene richiesto il consenso ai cookie.",
          "L’infrastruttura di hosting può generare registrazioni di breve durata, tecnicamente necessarie per erogare il sito in modo sicuro e continuo.",
        ],
      },
      {
        h: "Link a servizi di terzi",
        p: [
          "Quando fate clic su link a servizi esterni come WhatsApp, si applicano le informative sui cookie e sulla privacy di tali servizi.",
        ],
      },
      {
        h: "Gestione delle preferenze",
        p: [
          "Potete eliminare o bloccare i cookie in qualsiasi momento dalle impostazioni del browser. Il funzionamento di questo sito non dipende dai cookie.",
        ],
      },
      {
        h: "Modifiche",
        p: [
          "Qualora in futuro venga aggiunto al sito uno strumento di analisi, la presente informativa sarà aggiornata e, ove necessario, sarà richiesto il vostro consenso esplicito.",
        ],
      },
    ],
  },
};

const ES: Record<LegalKey, LegalDoc> = {
  kvkk: {
    title: "Aviso de protección de datos personales",
    description:
      "Aviso informativo conforme a la Ley turca n.º 6698 de Protección de Datos Personales (KVKK) sobre el formulario de contacto y los canales de contacto.",
    blocks: [
      {
        h: "1. Responsable del tratamiento",
        p: [
          `De conformidad con la Ley turca n.º 6698 de Protección de Datos Personales («KVKK»), sus datos personales son tratados por ${C.legalName} («Mechadux»), en calidad de responsable del tratamiento, en el alcance que se describe a continuación.`,
          `Dirección: ${C.address} · MERSIS: ${C.mersis} · Correo electrónico: ${C.email}`,
        ],
      },
      {
        h: "2. Datos personales tratados",
        p: ["Si rellena el formulario de contacto de mechadux.com, se tratan los siguientes datos:"],
        list: [
          "Identificación y contacto: nombre y apellidos, correo electrónico corporativo, número de teléfono (opcional)",
          "Información profesional: nombre de la empresa, sector, paquete de interés",
          "Contenido de la solicitud: la información que escriba en el campo de mensaje",
          "Seguridad de las operaciones: dirección IP, fecha y hora e información del navegador registradas en los registros del servidor del proveedor de alojamiento al acceder al sitio",
        ],
      },
      {
        h: "3. Finalidades del tratamiento",
        list: [
          "Responder a sus solicitudes de demostración, presupuesto e información",
          "Gestionar los procesos de presupuesto y contratación relacionados con su solicitud",
          "Garantizar la seguridad del sitio y prevenir usos indebidos",
          "Cumplir las obligaciones derivadas de la legislación",
        ],
      },
      {
        h: "4. Bases jurídicas",
        p: [
          "Sus datos personales se tratan conforme al artículo 5.2 de la KVKK, por estar el tratamiento directamente relacionado con la celebración o ejecución de un contrato (c), ser necesario para el cumplimiento de las obligaciones legales del responsable (ç) y ser necesario para nuestro interés legítimo, siempre que no perjudique sus derechos y libertades fundamentales (f).",
        ],
      },
      {
        h: "5. Método de recogida",
        p: [
          "Los datos se recogen por medios electrónicos a través del formulario de contacto y, si se pone en contacto con nosotros por WhatsApp, teléfono o correo electrónico, a través del canal correspondiente.",
        ],
      },
      {
        h: "6. Transferencias",
        p: [
          "Sus datos personales pueden transferirse, limitándose a las finalidades indicadas, a los proveedores de los que obtenemos los servicios de alojamiento y de infraestructura de formularios ([proveedor de alojamiento], [proveedor de infraestructura de formularios/correo electrónico]) y, cuando lo exija la ley, a las autoridades públicas competentes.",
          "Cuando los servidores de los proveedores se encuentren fuera de Turquía, las transferencias se realizan conforme a las condiciones establecidas en el artículo 9 de la KVKK.",
          "Si utiliza los enlaces de WhatsApp, la comunicación se realiza a través de la infraestructura de WhatsApp (Meta Platforms) y está sujeta a las condiciones de privacidad de dicho servicio.",
        ],
      },
      {
        h: "7. Plazo de conservación",
        p: [
          "Los datos tratados en relación con una solicitud se conservan durante [plazo] desde la conclusión de la solicitud y, si se celebra un contrato, durante los plazos exigidos por la legislación aplicable; al término de dicho plazo se suprimen, destruyen o anonimizan.",
        ],
      },
      {
        h: "8. Sus derechos (artículo 11 de la KVKK)",
        p: ["Mediante solicitud dirigida al responsable del tratamiento, usted puede:"],
        list: [
          "Saber si sus datos personales son tratados y, en tal caso, solicitar información al respecto",
          "Conocer la finalidad del tratamiento y si los datos se utilizan de acuerdo con ella",
          "Conocer los terceros, en Turquía o en el extranjero, a los que se transfieren sus datos",
          "Solicitar la rectificación de los datos incompletos o inexactos, su supresión o destrucción en las condiciones del artículo 7 de la KVKK, y que dichas actuaciones se comuniquen a los terceros a quienes se hayan transferido los datos",
          "Oponerse a un resultado desfavorable derivado de un análisis realizado exclusivamente mediante sistemas automatizados",
          "Reclamar la indemnización de los daños sufridos a causa de un tratamiento ilícito",
        ],
      },
      {
        h: "9. Cómo presentar una solicitud",
        p: [
          `Puede enviar su solicitud por escrito, conforme al Comunicado sobre los procedimientos y principios de solicitud al responsable del tratamiento, a ${C.address} o a ${C.email}. Las solicitudes se resuelven de forma gratuita en un plazo máximo de 30 días.`,
        ],
      },
    ],
  },
  gizlilik: {
    title: "Política de privacidad",
    description: "Política de privacidad sobre el tratamiento de la información en el sitio web mechadux.com y la plataforma Mechadux.",
    blocks: [
      {
        h: "Ámbito de aplicación",
        p: [
          `Esta política abarca el sitio web mechadux.com, gestionado por ${C.legalName}, y las páginas de producto digitales publicadas en nombre de nuestros clientes (qr.mechadux.com y subdominios de clientes).`,
        ],
      },
      {
        h: "Sitio web",
        list: [
          "El sitio no utiliza cookies ni herramientas de analítica o seguimiento que identifiquen a los usuarios.",
          "Las fuentes tipográficas se cargan desde nuestro propio servidor; durante su visita no se envían solicitudes a servidores de terceros de fuentes o publicidad.",
          "La información que comparta mediante el formulario de contacto se utiliza únicamente para responder a su solicitud. Los detalles figuran en el Aviso de protección de datos personales.",
        ],
      },
      {
        h: "Páginas de producto digitales",
        list: [
          "A los usuarios finales que consultan las páginas de producto no se les pide nombre, teléfono ni registro.",
          "Se recopilan estadísticas de uso anónimas (p. ej., idioma, país, sección consultada) para mejorar el producto y el servicio; estos datos no identifican a las personas.",
          "Las preguntas escritas en el asistente de servicio se tratan de forma anónima para mejorar la calidad de las respuestas. Se recomienda no incluir datos personales en las preguntas.",
          "El contenido se aloja en centros de datos ubicados en la Unión Europea.",
        ],
      },
      {
        h: "Contenido de los clientes",
        p: [
          "Los manuales, traducciones y contenidos técnicos cargados por nuestros clientes pertenecen al cliente; se tratan únicamente para prestar el servicio y se entregan en HTML estático y PDF a petición del cliente.",
        ],
      },
      {
        h: "Seguridad",
        p: [
          "Las conexiones se sirven cifradas (HTTPS). El acceso al panel de gestión está limitado a usuarios autorizados y los cambios de contenido quedan registrados.",
        ],
      },
      {
        h: "Contacto",
        p: [`Para consultas sobre privacidad: ${C.email}`],
      },
    ],
  },
  cerez: {
    title: "Política de cookies",
    description: "Información sobre el uso de cookies en el sitio web mechadux.com.",
    blocks: [
      {
        h: "Qué son las cookies",
        p: [
          "Las cookies son pequeños archivos de texto que el sitio web visitado guarda en su navegador. Pueden utilizarse para gestionar sesiones, recordar preferencias o elaborar estadísticas de visitas.",
        ],
      },
      {
        h: "Cookies utilizadas en este sitio",
        p: [
          "mechadux.com no utiliza cookies que identifiquen o rastreen a los visitantes. El sitio no contiene herramientas de analítica, publicidad ni seguimiento de redes sociales, por lo que no se solicita consentimiento para cookies.",
          "La infraestructura de alojamiento puede generar registros de corta duración técnicamente necesarios para servir el sitio de forma segura y sin interrupciones.",
        ],
      },
      {
        h: "Enlaces a terceros",
        p: [
          "Al hacer clic en enlaces a servicios externos como WhatsApp, se aplican las políticas de cookies y de privacidad de dichos servicios.",
        ],
      },
      {
        h: "Gestión de sus preferencias",
        p: [
          "Puede eliminar o bloquear las cookies en cualquier momento desde la configuración de su navegador. El funcionamiento de este sitio no depende de las cookies.",
        ],
      },
      {
        h: "Cambios",
        p: [
          "Si en el futuro se añade al sitio una herramienta de analítica, esta política se actualizará y, cuando sea necesario, se recabará su consentimiento expreso.",
        ],
      },
    ],
  },
};

const SLUGS: Record<LegalKey, Record<Locale, string>> = {
  kvkk: {
    tr: "kvkk",
    en: "data-protection",
    de: "datenschutz",
    fr: "protection-des-donnees",
    it: "protezione-dei-dati",
    es: "proteccion-de-datos",
  },
  gizlilik: {
    tr: "gizlilik",
    en: "privacy",
    de: "datenschutzerklaerung",
    fr: "confidentialite",
    it: "privacy",
    es: "privacidad",
  },
  cerez: { tr: "cerez", en: "cookies", de: "cookies", fr: "cookies", it: "cookie", es: "cookies" },
};

const KEYS: LegalKey[] = ["kvkk", "gizlilik", "cerez"];

const pages = (l: Locale, docs: Record<LegalKey, LegalDoc>): LegalPage[] =>
  KEYS.map((key) => ({ key, slug: SLUGS[key][l], ...docs[key] }));

export const LEGAL_DOCS: Record<Locale, LegalPage[]> = {
  tr: pages("tr", TR),
  en: pages("en", EN),
  de: pages("de", DE),
  fr: pages("fr", FR),
  it: pages("it", IT),
  es: pages("es", ES),
};

export const getLegalDoc = (l: Locale, slug: string) => LEGAL_DOCS[l].find((d) => d.slug === slug);
export const getLegalDocByKey = (l: Locale, key: LegalKey) => LEGAL_DOCS[l].find((d) => d.key === key)!;
export const legalHref = (l: Locale, slug: string) => path("legal", l, slug);

export function translateLegalSlug(slug: string, from: Locale, to: Locale): string | undefined {
  const key = KEYS.find((k) => SLUGS[k][from] === slug);
  return key ? SLUGS[key][to] : undefined;
}
