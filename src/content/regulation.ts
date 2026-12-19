/*
 * 2023/1230/AB Makine Yönetmeliği — özet içerik.
 * Not: Bu metinler bilgilendirme amaçlı özettir, hukuki görüş değildir.
 * TODO: Yayın öncesi bir CE danışmanı / hukuk danışmanı tarafından teyit edilmeli.
 */

export const TIMELINE = [
  { date: "29 Haziran 2023", text: "(AB) 2023/1230 sayılı Makine Yönetmeliği AB Resmî Gazetesi'nde yayımlandı." },
  { date: "19 Temmuz 2023", text: "Yönetmelik yürürlüğe girdi; geçiş dönemi başladı." },
  { date: "20 Ocak 2027", text: "Yönetmelik uygulanmaya başlıyor; 2006/42/AT Makine Direktifi yürürlükten kalkıyor." },
] as const;

export const REQUIREMENTS = [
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
] as const;

export const COMPARISON_ROWS = [
  { k: "Erişim süresi", paper: "Sahada kaybolur; yağ, toz ve nemle okunmaz hale gelir.", mx: "Aynı QR, aynı adres; ürün ömrü ve en az 10 yıl erişim." },
  { k: "Bağlantı kalıcılığı", paper: "Kurumsal site yenilenince PDF linki kırılır.", mx: "Kendi alt alan adınızda kalıcı adres; site değişse de QR çalışır." },
  { k: "Dil", paper: "Yurt dışında dil bariyeri; teknisyen talimatı yorumlar.", mx: "Telefon diline göre otomatik açılış: TR, DE, EN, FR ve onaylı ek diller." },
  { k: "Revizyon", paper: "Her revizyonda yeniden baskı; sahadaki sürüm bilinmez.", mx: "Revizyon geçmişi kayıtlı; sahada yürürlükteki sürüm görüntülenir." },
  { k: "Basılı kopya", paper: "Talep geldiğinde dosya aranır, çevrilir, gönderilir.", mx: "Çevrimdışı PDF ve baskıya hazır güvenlik föyü hazır bekler." },
  { k: "Arıza desteği", paper: "Mesai dışındaki soru ertesi güne kalır.", mx: "Kılavuz kaynaklı yanıt 7/24; çözülemeyen talep servise aktarılır." },
] as const;

export const FAQ = [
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
] as const;

export const SOURCE_NOTE =
  "Bu sayfadaki bilgiler (AB) 2023/1230 sayılı Makine Yönetmeliği'nin özetidir ve hukuki görüş niteliği taşımaz. Ürününüze özgü yükümlülükler için CE danışmanınıza başvurun.";
