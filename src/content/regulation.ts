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
  { k: "Dil", paper: "Yurt dışında dil bariyeri; teknisyen talimatı yorumlar.", mx: "Telefon diline göre otomatik açılış: TR, DE, EN, FR, IT, ES, AR ve onaylı ek diller." },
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
    { k: "Language", paper: "Language barriers abroad; technicians interpret the instructions.", mx: "Opens automatically in the phone's language: TR, DE, EN, FR, IT, ES, AR and additional approved languages." },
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

// TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
const DE: typeof TR = {
  TIMELINE: [
    { date: "29. Juni 2023", text: "Die Verordnung (EU) 2023/1230 über Maschinen wurde im Amtsblatt der EU veröffentlicht." },
    { date: "19. Juli 2023", text: "Die Verordnung trat in Kraft; der Übergangszeitraum begann." },
    { date: "20. Januar 2027", text: "Die Verordnung gilt; die Maschinenrichtlinie 2006/42/EG wird aufgehoben." },
  ],
  REQUIREMENTS: [
    {
      title: "Betriebs­anleitung in digitalem Format",
      text: "Die Betriebs­anleitung darf in digitalem Format bereitgestellt werden. Auf der Maschine oder ihrer Verpackung ist anzugeben, wie auf die digitale Betriebs­anleitung zugegriffen werden kann.",
    },
    {
      title: "Herunterladbar und druckbar",
      text: "Die digitale Betriebs­anleitung muss in einem Format bereitgestellt werden, das dem Benutzer das Herunterladen und Ausdrucken ermöglicht.",
    },
    {
      title: "Lebensdauer und mindestens 10 Jahre Zugang",
      text: "Die Betriebs­anleitung muss während der erwarteten Lebensdauer der Maschine und mindestens 10 Jahre nach ihrem Inverkehrbringen online zugänglich bleiben.",
    },
    {
      title: "Papierfassung auf Anfrage",
      text: "Verlangt der Benutzer dies zum Zeitpunkt des Kaufs, ist die Betriebs­anleitung kostenlos in Papierform bereitzustellen.",
    },
    {
      title: "Nicht gewerbliche Benutzer",
      text: "Bei Maschinen, die für nicht gewerbliche Benutzer bestimmt sind, müssen die sicherheitsrelevanten Informationen zusätzlich in Papierform bereitgestellt werden.",
    },
  ],
  COMPARISON_ROWS: [
    { k: "Zugangsdauer", paper: "Geht vor Ort verloren; Öl, Staub und Feuchtigkeit machen sie unleserlich.", mx: "Gleicher QR-Code, gleiche Adresse; Zugang während der Lebensdauer des Produkts und mindestens 10 Jahre." },
    { k: "Beständigkeit des Links", paper: "Wird die Unternehmenswebsite erneuert, funktioniert der PDF-Link nicht mehr.", mx: "Dauerhafte Adresse auf Ihrer eigenen Subdomain; der QR-Code funktioniert auch nach einem Website-Relaunch." },
    { k: "Sprache", paper: "Sprachbarrieren im Ausland; Techniker interpretieren die Anleitung.", mx: "Öffnet sich automatisch in der Sprache des Smartphones: TR, DE, EN, FR, IT, ES, AR und weitere freigegebene Sprachen." },
    { k: "Revisionen", paper: "Jede Revision erfordert einen Neudruck; welche Fassung im Feld ist, weiß niemand.", mx: "Der Revisionsverlauf wird protokolliert; im Feld ist stets die gültige Fassung sichtbar." },
    { k: "Papierfassung", paper: "Bei Anfrage muss die Datei gesucht, übersetzt und versendet werden.", mx: "Offline-PDF und druckfertiges Sicherheitsblatt liegen bereit." },
    { k: "Störungsunterstützung", paper: "Fragen außerhalb der Arbeitszeit bleiben bis zum nächsten Tag liegen.", mx: "Antworten auf Grundlage der Anleitung, rund um die Uhr; ungelöste Anfragen gehen an Ihr Serviceteam." },
  ],
  FAQ: [
    {
      q: "Müssen wir weiterhin Papieranleitungen drucken?",
      a: "Die digitale Betriebs­anleitung ist zulässig; verlangt der Benutzer jedoch beim Kauf eine Papierfassung, ist diese kostenlos bereitzustellen. Bei Maschinen für nicht gewerbliche Benutzer sind die Sicherheitsinformationen zusätzlich in Papierform beizufügen. Mechadux erstellt für beide Fälle ein druckfertiges PDF und ein Sicherheitsblatt.",
    },
    {
      q: "Was geschieht mit unseren QR-Codes, wenn wir die Zusammenarbeit mit Mechadux beenden?",
      a: "Die Anleitungen werden auf Ihrer eigenen Subdomain veröffentlicht. Sie können sämtliche Inhalte jederzeit als statisches HTML- und PDF-Paket exportieren und auf Ihren eigenen Server übertragen; die QR-Codes auf den Etiketten funktionieren unter derselben Adresse weiter.",
    },
    {
      q: "Können wir unsere vorhandenen PDF-Anleitungen verwenden?",
      a: "Ja. Ihre vorhandenen PDF- oder Word-Dateien werden in Abschnitte gegliedert und in eine digitale Anleitung überführt. Übersetzungen und strukturierte Inhalte werden erst nach Freigabe durch Ihren technischen Verantwortlichen veröffentlicht.",
    },
    {
      q: "Welche Maschinen fallen unter die Verordnung?",
      a: "Der Anwendungsbereich hängt von Art und Verwendungszweck Ihres Produkts ab. Wir empfehlen, mit Ihrem CE-Berater oder Ihrer notifizierten Stelle zu klären, ob Ihr Produkt unter die Verordnung (EU) 2023/1230 fällt und welches Konformitätsbewertungsverfahren gilt.",
    },
    {
      q: "Wie lange dauert die Umsetzung?",
      a: "Die Einrichtungszeit hängt von der Anzahl der Produkte, der Anzahl der Sprachen und dem Zustand Ihrer vorhandenen Dokumentation ab. Senden Sie uns die Anleitung Ihres Produkts, und wir erstellen einen Zeitplan für Sie.",
    },
  ],
  SOURCE_NOTE:
    "Die Angaben auf dieser Seite fassen die Verordnung (EU) 2023/1230 über Maschinen zusammen und stellen keine Rechtsberatung dar. Zu den Pflichten für Ihr konkretes Produkt wenden Sie sich an Ihren CE-Berater.",
};

const FR: typeof TR = {
  TIMELINE: [
    { date: "29 juin 2023", text: "Le règlement (UE) 2023/1230 sur les machines a été publié au Journal officiel de l’UE." },
    { date: "19 juillet 2023", text: "Le règlement est entré en vigueur ; la période de transition a commencé." },
    { date: "20 janvier 2027", text: "Le règlement s’applique ; la directive Machines 2006/42/CE est abrogée." },
  ],
  REQUIREMENTS: [
    {
      title: "Notice d’instructions au format numérique",
      text: "La notice d’instructions peut être fournie au format numérique. La manière d’accéder à la notice numérique doit être indiquée sur la machine ou sur son emballage.",
    },
    {
      title: "Téléchargeable et imprimable",
      text: "La notice numérique doit être présentée dans un format permettant à l’utilisateur de la télécharger et de l’imprimer.",
    },
    {
      title: "Durée de vie et au moins 10 ans d’accès",
      text: "La notice doit rester accessible en ligne pendant la durée de vie prévue de la machine et au moins 10 ans après sa mise sur le marché.",
    },
    {
      title: "Version papier sur demande",
      text: "Si l’utilisateur le demande au moment de l’achat, la notice doit être fournie gratuitement sur papier.",
    },
    {
      title: "Utilisateurs non professionnels",
      text: "Pour les machines destinées à des utilisateurs non professionnels, les informations relatives à la sécurité doivent également être fournies sur papier.",
    },
  ],
  COMPARISON_ROWS: [
    { k: "Durée d’accès", paper: "Se perd sur le terrain ; l’huile, la poussière et l’humidité la rendent illisible.", mx: "Même QR code, même adresse ; accès pendant la durée de vie du produit et au moins 10 ans." },
    { k: "Pérennité du lien", paper: "À la refonte du site de l’entreprise, le lien vers le PDF ne fonctionne plus.", mx: "Adresse permanente sur votre propre sous-domaine ; le QR code fonctionne même si le site change." },
    { k: "Langue", paper: "Barrière de la langue à l’étranger ; le technicien interprète la notice.", mx: "Ouverture automatique dans la langue du téléphone : TR, DE, EN, FR, IT, ES, AR et autres langues validées." },
    { k: "Révisions", paper: "Chaque révision impose une réimpression ; personne ne sait quelle version est sur le terrain.", mx: "L’historique des révisions est conservé ; le terrain voit toujours la version en vigueur." },
    { k: "Version papier", paper: "À chaque demande, il faut retrouver le fichier, le traduire et l’envoyer.", mx: "PDF hors ligne et fiche de sécurité prête à imprimer disponibles immédiatement." },
    { k: "Assistance en cas de panne", paper: "Les questions posées en dehors des heures de travail attendent le lendemain.", mx: "Réponses fondées sur la notice, 24 h/24 et 7 j/7 ; les demandes non résolues sont transmises à votre SAV." },
  ],
  FAQ: [
    {
      q: "Devons-nous continuer à imprimer des notices papier ?",
      a: "La notice numérique est admise ; toutefois, si l’utilisateur demande une version papier au moment de l’achat, elle doit être fournie gratuitement. Pour les machines destinées à des utilisateurs non professionnels, les informations de sécurité doivent également être fournies sur papier. Mechadux produit un PDF prêt à imprimer et une fiche de sécurité pour ces deux cas.",
    },
    {
      q: "Que deviennent nos QR codes si nous cessons de travailler avec Mechadux ?",
      a: "Les notices sont publiées sur votre propre sous-domaine. Vous pouvez à tout moment exporter l’ensemble des contenus sous forme de paquet HTML statique et PDF et les transférer sur votre propre serveur ; les QR codes des étiquettes continuent de fonctionner à la même adresse.",
    },
    {
      q: "Pouvons-nous réutiliser nos notices PDF existantes ?",
      a: "Oui. Vos fichiers PDF ou Word existants sont découpés en sections et convertis en notice numérique. Les traductions et les contenus structurés ne sont publiés qu’après validation par votre responsable technique.",
    },
    {
      q: "Quelles machines le règlement couvre-t-il ?",
      a: "Le champ d’application dépend du type et de l’usage prévu de votre produit. Nous vous recommandons de vérifier avec votre consultant CE ou votre organisme notifié si votre produit relève du règlement (UE) 2023/1230 et quelle procédure d’évaluation de la conformité s’applique.",
    },
    {
      q: "Combien de temps faut-il pour se mettre en conformité ?",
      a: "Le délai de mise en service dépend du nombre de produits, du nombre de langues et de l’état de votre documentation existante. Transmettez-nous la notice de votre produit et nous établirons un calendrier adapté.",
    },
  ],
  SOURCE_NOTE:
    "Les informations de cette page résument le règlement (UE) 2023/1230 sur les machines et ne constituent pas un avis juridique. Pour les obligations propres à votre produit, consultez votre consultant CE.",
};

const IT: typeof TR = {
  TIMELINE: [
    { date: "29 giugno 2023", text: "Il regolamento (UE) 2023/1230 relativo alle macchine è stato pubblicato nella Gazzetta ufficiale dell’UE." },
    { date: "19 luglio 2023", text: "Il regolamento è entrato in vigore; è iniziato il periodo transitorio." },
    { date: "20 gennaio 2027", text: "Il regolamento si applica; la direttiva Macchine 2006/42/CE è abrogata." },
  ],
  REQUIREMENTS: [
    {
      title: "Istruzioni per l’uso in formato digitale",
      text: "Le istruzioni per l’uso possono essere fornite in formato digitale. Le modalità di accesso alle istruzioni digitali devono essere indicate sulla macchina o sul suo imballaggio.",
    },
    {
      title: "Scaricabili e stampabili",
      text: "Le istruzioni digitali devono essere presentate in un formato che consenta all’utilizzatore di scaricarle e stamparle.",
    },
    {
      title: "Durata di vita e almeno 10 anni di accesso",
      text: "Le istruzioni devono restare accessibili online per la durata di vita prevista della macchina e per almeno 10 anni dalla sua immissione sul mercato.",
    },
    {
      title: "Copia cartacea su richiesta",
      text: "Se l’utilizzatore lo richiede al momento dell’acquisto, le istruzioni devono essere fornite gratuitamente in formato cartaceo.",
    },
    {
      title: "Utilizzatori non professionali",
      text: "Per le macchine destinate a utilizzatori non professionali, le informazioni relative alla sicurezza devono essere fornite anche in formato cartaceo.",
    },
  ],
  COMPARISON_ROWS: [
    { k: "Durata dell’accesso", paper: "Si perde in campo; olio, polvere e umidità la rendono illeggibile.", mx: "Stesso QR, stesso indirizzo; accesso per tutta la vita del prodotto e almeno 10 anni." },
    { k: "Stabilità del link", paper: "Quando il sito aziendale viene rifatto, il link al PDF smette di funzionare.", mx: "Indirizzo permanente sul vostro sottodominio; il QR funziona anche se il sito cambia." },
    { k: "Lingua", paper: "Barriere linguistiche all’estero; il tecnico interpreta le istruzioni.", mx: "Apertura automatica nella lingua del telefono: TR, DE, EN, FR, IT, ES, AR e altre lingue approvate." },
    { k: "Revisioni", paper: "Ogni revisione richiede una ristampa; nessuno sa quale versione sia in campo.", mx: "La cronologia delle revisioni è registrata; in campo è sempre visibile la versione in vigore." },
    { k: "Copia cartacea", paper: "A ogni richiesta il file va cercato, tradotto e inviato.", mx: "PDF offline e scheda di sicurezza pronta per la stampa sempre disponibili." },
    { k: "Supporto guasti", paper: "Le domande fuori orario restano in sospeso fino al giorno dopo.", mx: "Risposte basate sul manuale, 24 ore su 24; le richieste non risolte passano al vostro servizio assistenza." },
  ],
  FAQ: [
    {
      q: "Dobbiamo continuare a stampare manuali cartacei?",
      a: "Le istruzioni digitali sono ammesse; tuttavia, se l’utilizzatore richiede una copia cartacea al momento dell’acquisto, questa deve essere fornita gratuitamente. Per le macchine destinate a utilizzatori non professionali, le informazioni sulla sicurezza devono essere fornite anche su carta. Mechadux produce per entrambi i casi un PDF pronto per la stampa e una scheda di sicurezza.",
    },
    {
      q: "Cosa succede ai nostri QR code se smettiamo di lavorare con Mechadux?",
      a: "I manuali sono pubblicati sul vostro sottodominio. In qualsiasi momento potete esportare tutti i contenuti come pacchetto HTML statico e PDF e trasferirli sul vostro server; i QR code sulle etichette continuano a funzionare allo stesso indirizzo.",
    },
    {
      q: "Possiamo usare i nostri manuali PDF esistenti?",
      a: "Sì. I vostri file PDF o Word esistenti vengono suddivisi in sezioni e convertiti in un manuale digitale. Traduzioni e contenuti strutturati vengono pubblicati solo dopo l’approvazione del vostro responsabile tecnico.",
    },
    {
      q: "Quali macchine rientrano nel regolamento?",
      a: "L’ambito di applicazione dipende dal tipo e dall’uso previsto del prodotto. Vi consigliamo di verificare con il vostro consulente CE o con l’organismo notificato se il prodotto rientra nel regolamento (UE) 2023/1230 e quale procedura di valutazione della conformità si applica.",
    },
    {
      q: "Quanto tempo richiede l’adeguamento?",
      a: "I tempi di attivazione dipendono dal numero di prodotti, dal numero di lingue e dallo stato della documentazione esistente. Inviateci il manuale del vostro prodotto e prepareremo un calendario su misura.",
    },
  ],
  SOURCE_NOTE:
    "Le informazioni riportate in questa pagina sintetizzano il regolamento (UE) 2023/1230 relativo alle macchine e non costituiscono parere legale. Per gli obblighi specifici del vostro prodotto rivolgetevi al vostro consulente CE.",
};

const ES: typeof TR = {
  TIMELINE: [
    { date: "29 de junio de 2023", text: "El Reglamento (UE) 2023/1230 relativo a las máquinas se publicó en el Diario Oficial de la UE." },
    { date: "19 de julio de 2023", text: "El Reglamento entró en vigor; comenzó el período transitorio." },
    { date: "20 de enero de 2027", text: "El Reglamento es aplicable; queda derogada la Directiva de Máquinas 2006/42/CE." },
  ],
  REQUIREMENTS: [
    {
      title: "Instrucciones en formato digital",
      text: "Las instrucciones podrán facilitarse en formato digital. En la máquina o en su embalaje debe indicarse cómo acceder a las instrucciones digitales.",
    },
    {
      title: "Descargables e imprimibles",
      text: "Las instrucciones digitales deben presentarse en un formato que permita al usuario descargarlas e imprimirlas.",
    },
    {
      title: "Vida útil y al menos 10 años de acceso",
      text: "Las instrucciones deben permanecer accesibles en línea durante la vida útil prevista de la máquina y al menos 10 años después de su introducción en el mercado.",
    },
    {
      title: "Copia en papel a petición",
      text: "Si el usuario lo solicita en el momento de la compra, las instrucciones deben facilitarse gratuitamente en papel.",
    },
    {
      title: "Usuarios no profesionales",
      text: "En las máquinas destinadas a usuarios no profesionales, la información relativa a la seguridad también debe facilitarse en papel.",
    },
  ],
  COMPARISON_ROWS: [
    { k: "Período de acceso", paper: "Se pierde en planta; el aceite, el polvo y la humedad lo vuelven ilegible.", mx: "Mismo QR, misma dirección; acceso durante la vida útil del producto y al menos 10 años." },
    { k: "Permanencia del enlace", paper: "Al renovar la web corporativa, el enlace al PDF deja de funcionar.", mx: "Dirección permanente en su propio subdominio; el QR sigue funcionando aunque cambie la web." },
    { k: "Idioma", paper: "Barreras idiomáticas en el extranjero; el técnico interpreta las instrucciones.", mx: "Apertura automática en el idioma del teléfono: TR, DE, EN, FR, IT, ES, AR y otros idiomas aprobados." },
    { k: "Revisiones", paper: "Cada revisión obliga a reimprimir; nadie sabe qué versión hay en planta.", mx: "El historial de revisiones queda registrado; en planta siempre se ve la versión vigente." },
    { k: "Copia en papel", paper: "Ante cada solicitud hay que buscar el archivo, traducirlo y enviarlo.", mx: "PDF sin conexión y hoja de seguridad lista para imprimir siempre disponibles." },
    { k: "Soporte ante averías", paper: "Las consultas fuera del horario laboral esperan al día siguiente.", mx: "Respuestas basadas en el manual, 24/7; las solicitudes no resueltas pasan a su servicio técnico." },
  ],
  FAQ: [
    {
      q: "¿Tenemos que seguir imprimiendo manuales en papel?",
      a: "Las instrucciones digitales se admiten; no obstante, si el usuario solicita una copia en papel en el momento de la compra, debe facilitarse gratuitamente. En las máquinas destinadas a usuarios no profesionales, la información de seguridad también debe entregarse en papel. Mechadux genera un PDF listo para imprimir y una hoja de seguridad para ambos casos.",
    },
    {
      q: "¿Qué pasa con nuestros códigos QR si dejamos de trabajar con Mechadux?",
      a: "Los manuales se publican en su propio subdominio. Puede exportar todo el contenido en cualquier momento como paquete HTML estático y PDF y trasladarlo a su propio servidor; los códigos QR de las etiquetas siguen funcionando en la misma dirección.",
    },
    {
      q: "¿Podemos aprovechar nuestros manuales PDF actuales?",
      a: "Sí. Sus archivos PDF o Word actuales se dividen en secciones y se convierten en un manual digital. Las traducciones y el contenido estructurado solo se publican tras la aprobación de su responsable técnico.",
    },
    {
      q: "¿Qué máquinas abarca el Reglamento?",
      a: "El ámbito de aplicación depende del tipo y del uso previsto de su producto. Le recomendamos confirmar con su consultor CE o su organismo notificado si su producto entra en el ámbito del Reglamento (UE) 2023/1230 y qué procedimiento de evaluación de la conformidad se aplica.",
    },
    {
      q: "¿Cuánto tiempo lleva la adaptación?",
      a: "El plazo de puesta en marcha depende del número de productos, del número de idiomas y del estado de su documentación actual. Envíenos el manual de su producto y le prepararemos un calendario.",
    },
  ],
  SOURCE_NOTE:
    "La información de esta página resume el Reglamento (UE) 2023/1230 relativo a las máquinas y no constituye asesoramiento jurídico. Consulte a su consultor CE sobre las obligaciones específicas de su producto.",
};

const REGULATION: Record<Locale, typeof TR> = { tr: TR, en: EN, de: DE, fr: FR, it: IT, es: ES };

export const getRegulation = (locale: Locale) => REGULATION[locale];
