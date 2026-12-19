import type { Locale } from "@/i18n/config";

/*
 * 2023/1230/AB Makine Yönetmeliği — özet içerik.
 * Not: Bu metinler bilgilendirme amaçlı özettir, hukuki görüş değildir.
 * TODO: Yayın öncesi bir CE danışmanı / hukuk danışmanı tarafından teyit edilmeli.
 */

const TR = {
  TIMELINE: [
  { date: "29 Haziran 2023", text: "(AB) 2023/1230 sayılı Makine Yönetmeliği AB Resmî Gazetesi'nde yayımlandı." },
  { date: "19 Temmuz 2023", text: "Yönetmelik yürürlüğe girdi; geçiş dönemi başladı." },
  { date: "20 Ocak 2027", text: "Yönetmelik uygulanmaya başlıyor; 2006/42/AT Makine Direktifi yürürlükten kalkıyor." },
 ],

  REQUIREMENTS: [
  {
    title: "Dijital formatta talimat",
    text: "Kullanım talimatı dijital formatta sağlanabilir. Dijital talimata nasıl erişileceği makine veya ambalaj üzerinde belirtilmelidir.",
  },
  {
    title: "İndirilebilir ve yazdırılabilir",
    text: "Dijital talimat, kullanıcının cihazına indirilebilir ve yazdırılabilir biçimde sunulmalıdır.",
  },
  {
    title: "Ürün ömrü ve en az 10 yıl erişim",
    text: "Talimat, makinenin beklenen ömrü boyunca ve piyasaya arzından sonra en az 10 yıl çevrim içi erişilebilir kalmalıdır.",
  },
  {
    title: "Talep halinde basılı kopya",
    text: "Kullanıcı satın alma sırasında talep ederse talimat ücretsiz olarak basılı biçimde sağlanmalıdır.",
  },
  {
    title: "Profesyonel olmayan kullanıcılar",
    text: "Profesyonel olmayan kullanıcılara yönelik makinelerde güvenlikle ilgili bilgiler basılı olarak da verilmelidir.",
  },
 ],

  COMPARISON_ROWS: [
  { k: "Erişim süresi", paper: "Sahada kaybolur; yağ, toz ve nemle okunmaz hale gelir.", mx: "Aynı QR, aynı adres; ürün ömrü ve en az 10 yıl erişim." },
  { k: "Bağlantı kalıcılığı", paper: "Kurumsal site yenilenince PDF linki kırılır.", mx: "Kendi alt alan adınızda kalıcı adres; site değişse de QR çalışır." },
  { k: "Dil", paper: "Yurt dışında dil bariyeri; teknisyen talimatı yorumlar.", mx: "Telefon diline göre otomatik açılış: TR, DE, EN, FR, AR ve onaylı ek diller." },
  { k: "Revizyon", paper: "Her revizyonda yeniden baskı; sahadaki sürüm bilinmez.", mx: "Revizyon geçmişi kayıtlı; sahada yürürlükteki sürüm görüntülenir." },
  { k: "Basılı kopya", paper: "Talep geldiğinde dosya aranır, çevrilir, gönderilir.", mx: "Çevrimdışı PDF ve baskıya hazır güvenlik föyü hazır bekler." },
  { k: "Arıza desteği", paper: "Mesai dışındaki soru ertesi güne kalır.", mx: "Kılavuz kaynaklı yanıt 7/24; çözülemeyen talep servise aktarılır." },
 ],

  FAQ: [
  {
    q: "Kâğıt kılavuz basmaya devam etmemiz gerekir mi?",
    a: "Dijital talimat kabul edilir; ancak kullanıcı satın alma sırasında talep ederse basılı kopya ücretsiz sağlanmalıdır. Profesyonel olmayan kullanıcılara yönelik makinelerde güvenlik bilgileri basılı olarak da verilmelidir. Mechadux bu iki durum için baskıya hazır PDF ve güvenlik föyü üretir.",
  },
  {
    q: "Mechadux ile çalışmayı bırakırsak QR kodlarımız ne olur?",
    a: "Kılavuzlar kendi alt alan adınızda yayınlanır. Dilediğiniz an tüm içeriği statik HTML ve PDF paketi olarak dışa aktarıp kendi sunucunuza taşıyabilirsiniz; etiketlerdeki QR kodlar aynı adreste çalışmaya devam eder.",
  },
  {
    q: "Mevcut PDF kılavuzlarımız kullanılabilir mi?",
    a: "Evet. Mevcut PDF veya Word dosyalarınız bölümlere ayrılarak dijital kılavuza dönüştürülür. Çeviriler ve yapılandırılmış içerik, teknik sorumlunuzun onayından sonra yayına alınır.",
  },
  {
    q: "Yönetmelik hangi makineleri kapsıyor?",
    a: "Kapsam, ürününüzün türüne ve kullanım amacına göre belirlenir. Ürününüzün 2023/1230/AB kapsamında olup olmadığını ve uygunluk değerlendirme yolunu CE danışmanınız veya onaylanmış kuruluşunuzla teyit etmenizi öneririz.",
  },
  {
    q: "Uyum için ne kadar süre gerekir?",
    a: "Kurulum süresi ürün sayısına, dil sayısına ve mevcut dokümanların durumuna bağlıdır. Ürününüzün kılavuzunu paylaştığınızda size özel bir takvim çıkarıyoruz.",
  },
 ],

  SOURCE_NOTE:
  "Bu sayfadaki bilgiler (AB) 2023/1230 sayılı Makine Yönetmeliği'nin özetidir ve hukuki görüş niteliği taşımaz. Ürününüze özgü yükümlülükler için CE danışmanınıza başvurun.",
};

const EN: typeof TR = {
  TIMELINE: [
    { date: "29 June 2023", text: "Regulation (EU) 2023/1230 on machinery was published in the Official Journal of the EU." },
    { date: "19 July 2023", text: "The Regulation entered into force; the transition period began." },
    { date: "20 January 2027", text: "The Regulation applies; Machinery Directive 2006/42/EC is repealed." },
  ],
  REQUIREMENTS: [
    {
      title: "Instructions in digital format",
      text: "Instructions for use may be provided in digital format. How to access the digital instructions must be indicated on the machinery or its packaging.",
    },
    {
      title: "Downloadable and printable",
      text: "Digital instructions must be presented in a format that allows the user to download and print them.",
    },
    {
      title: "Lifetime and at least 10 years of access",
      text: "Instructions must remain accessible online for the expected lifetime of the machinery and for at least 10 years after it is placed on the market.",
    },
    {
      title: "Paper copy on request",
      text: "If the user requests it at the time of purchase, the instructions must be provided in paper format free of charge.",
    },
    {
      title: "Non-professional users",
      text: "For machinery intended for non-professional users, safety-related information must also be provided in paper format.",
    },
  ],
  COMPARISON_ROWS: [
    { k: "Access period", paper: "Gets lost on site; oil, dust and moisture make it unreadable.", mx: "Same QR, same address; access for the product's lifetime and at least 10 years." },
    { k: "Link permanence", paper: "When the corporate website is rebuilt, the PDF link breaks.", mx: "Permanent address on your own subdomain; the QR keeps working even if the website changes." },
    { k: "Language", paper: "Language barriers abroad; technicians interpret the instructions.", mx: "Opens automatically in the phone's language: TR, DE, EN, FR, AR and additional approved languages." },
    { k: "Revisions", paper: "Every revision means a reprint; nobody knows which version is in the field.", mx: "Revision history is recorded; the field always sees the version in force." },
    { k: "Paper copy", paper: "When requested, the file has to be found, translated and sent.", mx: "Offline PDF and print-ready safety sheet are ready to go." },
    { k: "Fault support", paper: "Questions outside working hours wait until the next day.", mx: "Answers sourced from the manual, 24/7; unresolved requests go to your service team." },
  ],
  FAQ: [
    {
      q: "Do we still need to print paper manuals?",
      a: "Digital instructions are accepted; however, if the user requests a paper copy at the time of purchase, it must be provided free of charge. For machinery intended for non-professional users, safety information must also be supplied on paper. Mechadux produces a print-ready PDF and safety sheet for both cases.",
    },
    {
      q: "What happens to our QR codes if we stop working with Mechadux?",
      a: "Manuals are published on your own subdomain. You can export all content as a static HTML and PDF package at any time and move it to your own server; the QR codes on the labels keep working at the same address.",
    },
    {
      q: "Can we use our existing PDF manuals?",
      a: "Yes. Your existing PDF or Word files are split into sections and converted into a digital manual. Translations and structured content are published only after your responsible engineer approves them.",
    },
    {
      q: "Which machinery does the Regulation cover?",
      a: "Scope depends on the type and intended use of your product. We recommend confirming with your CE consultant or notified body whether your product falls under 2023/1230/EU and which conformity assessment route applies.",
    },
    {
      q: "How long does compliance take?",
      a: "Set-up time depends on the number of products, the number of languages and the state of your existing documentation. Share your product manual and we will prepare a schedule for you.",
    },
  ],
  SOURCE_NOTE:
    "The information on this page summarises Regulation (EU) 2023/1230 on machinery and is not legal advice. Consult your CE consultant for the obligations specific to your product.",
};

export const getRegulation = (locale: Locale) => (locale === "en" ? EN : TR);
