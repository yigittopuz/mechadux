import { Armchair, Factory, Layers, Stethoscope, Tent, type LucideIcon } from "lucide-react";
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
  /** Mekân görselleri (`public/sectors/stone`): banyo, lobi, mutfak sırasıyla. */
  gallery?: { title: string; captions: [string, string, string]; note: string };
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

// TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
const DATA: ({
  key: string;
  Icon: LucideIcon;
  packages: string[];
  solutions: SolutionKey[];
} & Record<Locale, SectorText>)[] = [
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
    de: {
      slug: "maschinen-anlagenbau",
      name: "Maschinen- und Anlagen­hersteller",
      summary: "Konformität mit der Verordnung (EU) 2023/1230 und weniger Serviceaufwand im Ausland für Hersteller, die in die EU exportieren.",
      title: "Dauerhaft verfügbare digitale Betriebs­anleitungen und Service­unter­stützung für Hersteller, die Maschinen in der EU vertreiben",
      intro:
        "Die Maschinen­verordnung (EU) 2023/1230 gilt ab dem 20. Januar 2027. Veröffentlichen Sie Ihre Betriebs­anleitung gemäß den Anforderungen an digitale Anleitungen und sorgen Sie dafür, dass wiederkehrende Servicefragen aus dem Ausland direkt vor Ort gelöst werden.",
      challenges: [
        "Digitale Betriebs­anleitungen müssen mindestens 10 Jahre unter derselben Adresse abrufbar bleiben.",
        "Bediener im Ausland finden die Anleitung nicht in ihrer Sprache; einfache Störungen werden zu Serviceeinsätzen.",
        "Revisionen erreichen die Anwender nicht; niemand weiß, welche Version im Einsatz ist.",
      ],
      outcomes: [
        { title: "Konformität mit den Vorschriften", text: "Digitale Anleitung, 10-jährige Verfügbarkeit und Anforderung einer Papierfassung werden über einen einzigen QR-Code abgedeckt." },
        { title: "Weniger Serviceeinsätze", text: "Wiederkehrende Fragen werden vor Ort mit Antworten aus der Betriebs­anleitung gelöst." },
        { title: "Geordnete technische Unterlagen", text: "Revisionsverlauf und Sprachfassungen werden so geführt, dass sie den technischen Unterlagen beigefügt werden können." },
        { title: "Das richtige Ersatzteil", text: "Techniker tippen im 3D-Modell auf das Bauteil und fordern es mit der korrekten Teilenummer an." },
      ],
      scenario: {
        place: "Lyon, Frankreich — Verpackungs­linie",
        steps: [
          ["02:14", "In der Nachtschicht stoppte die Linie K-420 mit dem Fehlercode E-14."],
          ["02:15", "Der Bediener scannte den QR-Code an der Maschine; die Anleitung öffnete sich auf Französisch."],
          ["02:17", "Der Service­assistent gab auf Grundlage von Abschnitt 4.2 der Anleitung eine Prüfung in vier Schritten vor."],
          ["02:26", "Der Steckverbinder wurde neu gesteckt, die Linie lief wieder an. Ein Serviceeinsatz war nicht nötig."],
        ],
      },
      whatsapp: "Guten Tag, wir sind ein Maschinenhersteller mit Export in die EU. Wir möchten eine Mechadux-Demo zur Konformität mit der Verordnung (EU) 2023/1230.",
    },
    fr: {
      slug: "machines-equipements",
      name: "Fabricants de machines et d’équipements",
      summary: "Conformité au règlement (UE) 2023/1230 et allègement du service après-vente à l’étranger pour les fabricants qui exportent vers l’UE.",
      title: "Notices numériques pérennes et assistance technique pour les fabricants qui vendent des machines dans l’UE",
      intro:
        "Le règlement Machines (UE) 2023/1230 s’applique à partir du 20 janvier 2027. Publiez votre notice conformément à ses exigences relatives aux instructions numériques, et permettez de résoudre sur place les questions de service récurrentes venant de l’étranger.",
      challenges: [
        "Les notices numériques doivent rester accessibles à la même adresse pendant au moins 10 ans.",
        "À l’étranger, les opérateurs ne trouvent pas la notice dans leur langue ; de simples pannes se transforment en interventions.",
        "Les révisions n’arrivent pas jusqu’au terrain ; personne ne sait quelle version est utilisée.",
      ],
      outcomes: [
        { title: "Conformité réglementaire", text: "Notice numérique, accès pendant 10 ans et demandes de version papier sont gérés via un seul QR code." },
        { title: "Moins d’interventions", text: "Les questions récurrentes sont résolues sur place grâce à des réponses tirées de la notice." },
        { title: "Dossier technique ordonné", text: "L’historique des révisions et les versions linguistiques sont tenus prêts à être intégrés au dossier technique." },
        { title: "La bonne pièce de rechange", text: "Le technicien touche la pièce sur le modèle 3D et la commande avec la bonne référence." },
      ],
      scenario: {
        place: "Lyon, France — ligne de conditionnement",
        steps: [
          ["02:14", "Pendant l’équipe de nuit, la ligne K-420 s’est arrêtée avec le code de défaut E-14."],
          ["02:15", "L’opérateur a scanné le QR code sur la machine ; la notice s’est ouverte en français."],
          ["02:17", "L’assistant de service a indiqué un contrôle en quatre étapes, fondé sur la section 4.2 de la notice."],
          ["02:26", "Le connecteur a été rebranché et la ligne a redémarré. Aucune intervention n’a été demandée."],
        ],
      },
      whatsapp: "Bonjour, nous sommes un fabricant de machines exportant vers l’UE. Nous souhaitons une démonstration de Mechadux pour la conformité au règlement (UE) 2023/1230.",
    },
    it: {
      slug: "macchine-attrezzature",
      name: "Costruttori di macchine e attrezzature",
      summary: "Conformità al regolamento (UE) 2023/1230 e minore carico di assistenza all’estero per i costruttori che esportano nell’UE.",
      title: "Istruzioni digitali sempre disponibili e supporto all’assistenza per chi vende macchine nell’UE",
      intro:
        "Il regolamento Macchine (UE) 2023/1230 si applica dal 20 gennaio 2027. Pubblicate il vostro manuale secondo i requisiti sulle istruzioni digitali e fate in modo che le richieste di assistenza ricorrenti dall’estero vengano risolte sul posto.",
      challenges: [
        "Le istruzioni digitali devono restare accessibili allo stesso indirizzo per almeno 10 anni.",
        "All’estero l’operatore non trova il manuale nella propria lingua; guasti semplici diventano chiamate di assistenza.",
        "Le revisioni non arrivano sul campo; nessuno sa quale versione sia in uso.",
      ],
      outcomes: [
        { title: "Conformità normativa", text: "Istruzioni digitali, accesso per 10 anni e richieste di copia cartacea sono gestiti tramite un unico QR code." },
        { title: "Meno chiamate di assistenza", text: "Le domande ricorrenti vengono risolte sul posto con risposte tratte dal manuale." },
        { title: "Fascicolo tecnico in ordine", text: "Storico delle revisioni e versioni linguistiche sono pronti per essere inseriti nel fascicolo tecnico." },
        { title: "Il ricambio giusto", text: "Il tecnico tocca il componente sul modello 3D e lo richiede con il codice ricambio corretto." },
      ],
      scenario: {
        place: "Lione, Francia — linea di confezionamento",
        steps: [
          ["02:14", "Durante il turno di notte, la linea K-420 si è fermata con il codice di errore E-14."],
          ["02:15", "L’operatore ha scansionato il QR code sulla macchina; il manuale si è aperto in francese."],
          ["02:17", "L’assistente di servizio ha indicato un controllo in quattro passaggi, basato sulla sezione 4.2 del manuale."],
          ["02:26", "Il connettore è stato reinserito e la linea è ripartita. Nessuna chiamata di assistenza è stata aperta."],
        ],
      },
      whatsapp: "Buongiorno, siamo un costruttore di macchine che esporta nell’UE. Vorremmo una demo di Mechadux per la conformità al regolamento (UE) 2023/1230.",
    },
    es: {
      slug: "maquinaria-equipos",
      name: "Fabricantes de maquinaria y equipos",
      summary: "Cumplimiento del Reglamento (UE) 2023/1230 y menos carga de servicio técnico en el extranjero para fabricantes que exportan a la UE.",
      title: "Instrucciones digitales permanentes y soporte técnico para fabricantes que venden maquinaria en la UE",
      intro:
        "El Reglamento de Máquinas (UE) 2023/1230 se aplica a partir del 20 de enero de 2027. Publique su manual conforme a los requisitos sobre instrucciones digitales y consiga que las consultas de servicio recurrentes desde el extranjero se resuelvan in situ.",
      challenges: [
        "Las instrucciones digitales deben seguir accesibles en la misma dirección durante al menos 10 años.",
        "Los operarios en el extranjero no encuentran el manual en su idioma; averías sencillas acaban en avisos de servicio técnico.",
        "Las revisiones no llegan a planta; nadie sabe qué versión se está usando.",
      ],
      outcomes: [
        { title: "Cumplimiento normativo", text: "Instrucciones digitales, acceso durante 10 años y solicitudes de copia en papel se gestionan con un único código QR." },
        { title: "Menos avisos de servicio técnico", text: "Las consultas recurrentes se resuelven in situ con respuestas extraídas del manual." },
        { title: "Expediente técnico ordenado", text: "El historial de revisiones y las versiones lingüísticas se mantienen listos para incorporarse al expediente técnico." },
        { title: "El recambio correcto", text: "El técnico toca la pieza en el modelo 3D y la solicita con la referencia correcta." },
      ],
      scenario: {
        place: "Lyon, Francia — línea de envasado",
        steps: [
          ["02:14", "Durante el turno de noche, la línea K-420 se detuvo con el código de fallo E-14."],
          ["02:15", "El operario escaneó el código QR de la máquina; el manual se abrió en francés."],
          ["02:17", "El asistente de servicio indicó una comprobación en cuatro pasos basada en la sección 4.2 del manual."],
          ["02:26", "Se volvió a conectar el conector y la línea arrancó de nuevo. No fue necesario abrir un aviso de servicio técnico."],
        ],
      },
      whatsapp: "Hola, somos un fabricante de maquinaria que exporta a la UE. Nos gustaría una demostración de Mechadux para el cumplimiento del Reglamento (UE) 2023/1230.",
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
    de: {
      slug: "pergolen-outdoor",
      name: "Pergolen und Outdoor-Systeme",
      summary: "Kunden sehen das Produkt in Originalgröße am eigenen Standort — dazu Montageanleitungen und Vertriebsunterstützung für Händler.",
      title: "Weniger Zögern vor dem Kauf bei Pergolen und Outdoor-Systemen",
      intro:
        "Die häufigste Kundenfrage lautet, ob das Produkt passt. Lassen Sie Kunden es über einen einzigen Link im Maßstab 1:1 auf ihrer Terrasse platzieren, und stellen Sie Montage- und Wartungs­informationen über denselben QR-Code bereit.",
      challenges: [
        "Unsicherheit bei Maßen und Aussehen verlängert den Verkaufsprozess.",
        "In den Ausstellungsräumen der Händler sind nicht alle Modelle und Farbvarianten zu sehen.",
        "Montage- und Wartungs­informationen bleiben auf Papier und erreichen den Endkunden nicht.",
      ],
      outcomes: [
        { title: "WebAR im Maßstab 1:1", text: "Über einen per WhatsApp erhaltenen Link platziert der Kunde das Produkt in Originalgröße an seinem eigenen Standort." },
        { title: "Virtuelles Sortiment", text: "Händler zeigen Modelle, die nicht in der Ausstellung stehen, auf dem Tablet oder dem Smartphone des Kunden." },
        { title: "Lead-Benachrichtigung", text: "Öffnet ein Kunde den Link und betrachtet das Produkt in AR, wird das Vertriebsteam benachrichtigt." },
        { title: "Montageanleitung", text: "Montage- und Wartungsschritte sind über den QR-Code am Produkt in mehreren Sprachen verfügbar." },
      ],
      scenario: {
        place: "Izmir, Türkei — Verkaufs­gespräch beim Händler",
        steps: [
          ["14:02", "Der Händler schickte per WhatsApp einen Link zu einer bioklimatischen Pergola mit 4 × 3 m."],
          ["14:09", "Der Kunde öffnete die AR-Ansicht auf seiner Terrasse und platzierte das Produkt im Maßstab 1:1."],
          ["14:11", "Nach der dritten Ansicht ging beim Händler eine Lead-Benachrichtigung ein."],
          ["14:20", "Der Händler rief den Kunden an; ein Vor-Ort-Termin wurde noch für denselben Tag vereinbart."],
        ],
      },
      whatsapp: "Guten Tag, wir möchten eine Demo von Mechadux und WebAR im Maßstab 1:1 für unsere Pergolen bzw. Outdoor-Produkte.",
    },
    fr: {
      slug: "pergolas-exterieur",
      name: "Pergolas et aménagements extérieurs",
      summary: "Le client voit le produit à l’échelle réelle chez lui, avec notices de montage et appui commercial pour les revendeurs.",
      title: "Réduire les hésitations avant l’achat pour les pergolas et aménagements extérieurs",
      intro:
        "La question la plus fréquente des clients : le produit va-t-il trouver sa place ? Permettez-leur de le positionner sur leur terrasse à l’échelle 1:1 à partir d’un seul lien, et mettez à disposition les informations de montage et d’entretien via le même QR code.",
      challenges: [
        "Les doutes sur les dimensions et l’aspect allongent le cycle de vente.",
        "Les showrooms des revendeurs ne peuvent pas présenter tous les modèles et coloris.",
        "Les informations de montage et d’entretien restent sur papier et n’atteignent pas l’utilisateur final.",
      ],
      outcomes: [
        { title: "WebAR à l’échelle 1:1", text: "À partir d’un lien reçu sur WhatsApp, le client place le produit chez lui à l’échelle réelle." },
        { title: "Catalogue étendu", text: "Le revendeur présente sur tablette ou sur le téléphone du client des modèles absents du showroom." },
        { title: "Alertes prospects", text: "Lorsqu’un client ouvre le lien et consulte le produit en AR, l’équipe commerciale est prévenue." },
        { title: "Notice de montage", text: "Les étapes de montage et d’entretien sont disponibles en plusieurs langues via le QR code apposé sur le produit." },
      ],
      scenario: {
        place: "Izmir, Turquie — rendez-vous commercial chez un revendeur",
        steps: [
          ["14:02", "Le revendeur a envoyé via WhatsApp le lien d’une pergola bioclimatique de 4 × 3 m."],
          ["14:09", "Le client a ouvert la vue AR sur sa terrasse et a positionné le produit à l’échelle 1:1."],
          ["14:11", "Après la troisième consultation, une alerte prospect a été envoyée au revendeur."],
          ["14:20", "Le revendeur a appelé le client ; une visite technique a été fixée le jour même."],
        ],
      },
      whatsapp: "Bonjour, nous souhaitons une démonstration de Mechadux et du WebAR à l’échelle 1:1 pour nos pergolas et aménagements extérieurs.",
    },
    it: {
      slug: "pergole-outdoor",
      name: "Pergole e sistemi per esterni",
      summary: "Il cliente vede il prodotto in scala reale nel proprio spazio, con istruzioni di montaggio e supporto alla vendita per i rivenditori.",
      title: "Meno esitazioni prima dell’acquisto per pergole e sistemi per esterni",
      intro:
        "La domanda più frequente dei clienti è se il prodotto ci starà. Con un solo link possono posizionarlo sulla propria terrazza in scala 1:1; le informazioni di montaggio e manutenzione arrivano tramite lo stesso QR code.",
      challenges: [
        "I dubbi su dimensioni e aspetto allungano il ciclo di vendita.",
        "Gli showroom dei rivenditori non possono esporre tutti i modelli e le varianti di colore.",
        "Le informazioni di montaggio e manutenzione restano su carta e non arrivano all’utente finale.",
      ],
      outcomes: [
        { title: "WebAR in scala 1:1", text: "Da un link ricevuto su WhatsApp, il cliente posiziona il prodotto nel proprio spazio in scala reale." },
        { title: "Catalogo esteso", text: "Il rivenditore mostra su tablet o sul telefono del cliente i modelli non presenti in showroom." },
        { title: "Segnalazione dei potenziali clienti", text: "Quando un cliente apre il link e visualizza il prodotto in AR, il team commerciale riceve una notifica." },
        { title: "Istruzioni di montaggio", text: "Le fasi di montaggio e manutenzione sono disponibili in più lingue tramite il QR code sul prodotto." },
      ],
      scenario: {
        place: "Smirne, Turchia — incontro commerciale con il rivenditore",
        steps: [
          ["14:02", "Il rivenditore ha inviato su WhatsApp il link di una pergola bioclimatica da 4 × 3 m."],
          ["14:09", "Il cliente ha aperto la vista AR sulla terrazza e ha posizionato il prodotto in scala 1:1."],
          ["14:11", "Dopo la terza visualizzazione, al rivenditore è arrivata la segnalazione di un potenziale cliente."],
          ["14:20", "Il rivenditore ha chiamato il cliente; il sopralluogo è stato fissato per lo stesso giorno."],
        ],
      },
      whatsapp: "Buongiorno, vorremmo una demo di Mechadux e del WebAR in scala 1:1 per le nostre pergole e i nostri prodotti per esterni.",
    },
    es: {
      slug: "pergolas-exterior",
      name: "Pérgolas y sistemas de exterior",
      summary: "El cliente ve el producto a escala real en su propio espacio, con guías de montaje y apoyo comercial para distribuidores.",
      title: "Menos dudas antes de la compra en pérgolas y sistemas de exterior",
      intro:
        "La pregunta más habitual del cliente es si el producto cabrá. Permita que lo coloque en su terraza a escala 1:1 desde un único enlace y ofrezca la información de montaje y mantenimiento con el mismo código QR.",
      challenges: [
        "Las dudas sobre medidas y aspecto alargan el ciclo de venta.",
        "Los showrooms de los distribuidores no pueden exponer todos los modelos y colores.",
        "La información de montaje y mantenimiento se queda en papel y no llega al usuario final.",
      ],
      outcomes: [
        { title: "WebAR a escala 1:1", text: "Desde un enlace recibido por WhatsApp, el cliente coloca el producto en su propio espacio a escala real." },
        { title: "Catálogo ampliado", text: "El distribuidor muestra en una tableta o en el móvil del cliente modelos que no están en el showroom." },
        { title: "Avisos de clientes potenciales", text: "Cuando un cliente abre el enlace y ve el producto en AR, el equipo comercial recibe un aviso." },
        { title: "Guía de montaje", text: "Los pasos de montaje y mantenimiento están disponibles en varios idiomas mediante el código QR del producto." },
      ],
      scenario: {
        place: "Esmirna, Turquía — reunión comercial con el distribuidor",
        steps: [
          ["14:02", "El distribuidor envió por WhatsApp el enlace de una pérgola bioclimática de 4 × 3 m."],
          ["14:09", "El cliente abrió la vista AR en su terraza y colocó el producto a escala 1:1."],
          ["14:11", "Tras la tercera visualización, el distribuidor recibió un aviso de cliente potencial."],
          ["14:20", "El distribuidor llamó al cliente; la visita técnica se concertó para ese mismo día."],
        ],
      },
      whatsapp: "Hola, nos gustaría una demostración de Mechadux y de WebAR a escala 1:1 para nuestras pérgolas y productos de exterior.",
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
    de: {
      slug: "moebel-horeca",
      name: "Möbel und HORECA-Aus­stattung",
      summary: "Produktpräsentation im Objektgeschäft; mehrsprachige Anleitungen und Service­unter­stützung für Großküchengeräte.",
      title: "Eine Produktseite von der Präsentation bis zum Service für Möbel und HORECA-Aus­stattung",
      intro:
        "Bei Hotel-, Restaurant- und Café-Projekten wollen Entscheider das Produkt im Raum sehen, und das Personal will die Geräte sicher in seiner eigenen Sprache bedienen. Bringen Sie beides auf derselben Produktseite zusammen.",
      challenges: [
        "Muster und Besuche im Ausstellungsraum verlängern das Objektgeschäft.",
        "In Großküchen ist die Personalfluktuation hoch; Bedienfehler führen zu Störungen.",
        "Die Sprachfassungen der Anleitungen für den Export aktuell zu halten, ist aufwendig.",
      ],
      outcomes: [
        { title: "Projektpräsentation", text: "Architekten und Betreiber beurteilen die Produkte im Raum im Maßstab 1:1." },
        { title: "Schulung des Personals", text: "Bedienungs- und Reinigungsschritte öffnen sich über den QR-Code am Gerät in der Sprache des Mitarbeiters." },
        { title: "Antworten mit Quellenangabe", text: "Fehlercodes und Wartungsfragen werden auf Grundlage des passenden Abschnitts der Anleitung beantwortet." },
        { title: "Vorbereitet auf die Vorschriften", text: "Für Geräte im Anwendungsbereich der Maschinen­verordnung werden die Anforderungen an digitale Betriebs­anleitungen erfüllt." },
      ],
      scenario: {
        place: "Antalya, Türkei — Hotelküche",
        steps: [
          ["06:40", "Bei der Frühstücksvorbereitung zeigte der Kombidämpfer einen Fehlercode an."],
          ["06:41", "Der Schichtleiter scannte den QR-Code am Gerät; die Anleitung öffnete sich auf Russisch."],
          ["06:43", "Der Service­assistent beschrieb anhand des passenden Abschnitts der Anleitung die Prüfung des Wasserfilters."],
          ["06:50", "Der Kombidämpfer war wieder in Betrieb; ein Serviceeinsatz war nicht nötig."],
        ],
      },
      note: "Ein Teil der Großküchengeräte fällt in den Anwendungsbereich des Maschinenrechts; klären Sie den Anwendungsbereich Ihres Produkts mit Ihrem CE-Berater.",
      whatsapp: "Guten Tag, wir möchten eine Mechadux-Demo für unsere Möbel bzw. HORECA-Produkte.",
    },
    fr: {
      slug: "mobilier-horeca",
      name: "Mobilier et équipements HORECA",
      summary: "Présentation produit pour les ventes sur projet ; notices multilingues et assistance technique pour les équipements de cuisine professionnelle.",
      title: "Une seule page produit, de la présentation au service, pour le mobilier et les équipements HORECA",
      intro:
        "Dans les projets d’hôtels, de restaurants et de cafés, les décideurs veulent voir le produit en situation, et le personnel veut utiliser les équipements en toute sécurité dans sa langue. Réunissez les deux sur la même page produit.",
      challenges: [
        "Les échantillons et les visites de showroom ralentissent les ventes sur projet.",
        "Le turnover est élevé dans les cuisines professionnelles ; les erreurs d’utilisation se transforment en pannes.",
        "Tenir à jour les versions linguistiques des notices pour l’export est difficile.",
      ],
      outcomes: [
        { title: "Présentation de projet", text: "Architectes et exploitants évaluent les produits dans l’espace à l’échelle 1:1." },
        { title: "Formation du personnel", text: "Les étapes d’utilisation et de nettoyage s’ouvrent dans la langue du collaborateur via le QR code sur l’appareil." },
        { title: "Réponses sourcées", text: "Les codes de défaut et les questions d’entretien reçoivent une réponse fondée sur la section concernée de la notice." },
        { title: "Préparation réglementaire", text: "Les exigences relatives aux notices numériques sont remplies pour les équipements relevant du règlement Machines." },
      ],
      scenario: {
        place: "Antalya, Turquie — cuisine d’hôtel",
        steps: [
          ["06:40", "Pendant la préparation du petit-déjeuner, le four mixte a affiché un code de défaut."],
          ["06:41", "Le chef d’équipe a scanné le QR code sur l’appareil ; la notice s’est ouverte en russe."],
          ["06:43", "L’assistant de service a décrit le contrôle du filtre à eau en s’appuyant sur la section concernée de la notice."],
          ["06:50", "Le four a été remis en service ; aucune intervention n’a été nécessaire."],
        ],
      },
      note: "Une partie des équipements de cuisine professionnelle relève de la législation sur les machines ; vérifiez le champ d’application pour votre produit avec votre consultant CE.",
      whatsapp: "Bonjour, nous souhaitons une démonstration de Mechadux pour notre mobilier et nos équipements HORECA.",
    },
    it: {
      slug: "arredo-horeca",
      name: "Arredo e attrezzature HORECA",
      summary: "Presentazione del prodotto per le vendite a progetto; manuali multilingue e supporto all’assistenza per le attrezzature da cucina professionale.",
      title: "Un’unica pagina prodotto, dalla presentazione all’assistenza, per arredo e attrezzature HORECA",
      intro:
        "Nei progetti per hotel, ristoranti e caffè, chi decide vuole vedere il prodotto nell’ambiente reale, e il personale vuole usare le attrezzature in sicurezza nella propria lingua. Riunite entrambe le esigenze nella stessa pagina prodotto.",
      challenges: [
        "Campionature e visite in showroom rallentano le vendite a progetto.",
        "Nelle cucine professionali il turnover del personale è alto; gli errori d’uso diventano guasti.",
        "Mantenere aggiornate le versioni linguistiche dei manuali per l’export è complesso.",
      ],
      outcomes: [
        { title: "Presentazione del progetto", text: "Architetti e gestori valutano i prodotti nell’ambiente in scala 1:1." },
        { title: "Formazione del personale", text: "Le istruzioni d’uso e di pulizia si aprono nella lingua dell’operatore tramite il QR code sull’apparecchio." },
        { title: "Risposte con fonte", text: "Codici di errore e domande di manutenzione ricevono risposta in base alla sezione pertinente del manuale." },
        { title: "Preparazione normativa", text: "Per le attrezzature che rientrano nel regolamento Macchine vengono soddisfatti i requisiti sulle istruzioni digitali." },
      ],
      scenario: {
        place: "Antalya, Turchia — cucina di un hotel",
        steps: [
          ["06:40", "Durante la preparazione della colazione, il forno combinato ha segnalato un codice di errore."],
          ["06:41", "Il capoturno ha scansionato il QR code sull’apparecchio; il manuale si è aperto in russo."],
          ["06:43", "L’assistente di servizio ha descritto il controllo del filtro dell’acqua in base alla sezione pertinente del manuale."],
          ["06:50", "Il forno è tornato in funzione; non è stato necessario chiamare l’assistenza tecnica."],
        ],
      },
      note: "Una parte delle attrezzature da cucina professionale rientra nella normativa macchine; verificate l’ambito di applicazione per il vostro prodotto con il vostro consulente CE.",
      whatsapp: "Buongiorno, vorremmo una demo di Mechadux per i nostri prodotti di arredo e HORECA.",
    },
    es: {
      slug: "mobiliario-horeca",
      name: "Mobiliario y equipamiento HORECA",
      summary: "Presentación de producto en ventas por proyecto; manuales multilingües y soporte técnico para equipos de cocina profesional.",
      title: "Una sola página de producto, de la presentación al servicio técnico, para mobiliario y equipamiento HORECA",
      intro:
        "En proyectos de hoteles, restaurantes y cafeterías, quienes deciden quieren ver el producto en su ubicación, y el personal quiere usar los equipos con seguridad en su propio idioma. Reúna ambas cosas en la misma página de producto.",
      challenges: [
        "Las muestras y las visitas al showroom ralentizan las ventas por proyecto.",
        "En las cocinas profesionales la rotación de personal es alta; los errores de uso acaban en averías.",
        "Mantener al día las versiones lingüísticas de los manuales para la exportación resulta difícil.",
      ],
      outcomes: [
        { title: "Presentación de proyectos", text: "Arquitectos y propietarios evalúan los productos en el espacio a escala 1:1." },
        { title: "Formación del personal", text: "Los pasos de uso y limpieza se abren en el idioma de cada empleado mediante el código QR del equipo." },
        { title: "Respuestas con fuente", text: "Los códigos de fallo y las consultas de mantenimiento se responden a partir de la sección correspondiente del manual." },
        { title: "Preparación normativa", text: "Se cumplen los requisitos de instrucciones digitales para los equipos incluidos en el ámbito del Reglamento de Máquinas." },
      ],
      scenario: {
        place: "Antalya, Turquía — cocina de hotel",
        steps: [
          ["06:40", "Durante la preparación del desayuno, el horno mixto mostró un código de fallo."],
          ["06:41", "El jefe de turno escaneó el código QR del equipo; el manual se abrió en ruso."],
          ["06:43", "El asistente de servicio describió la comprobación del filtro de agua a partir de la sección correspondiente del manual."],
          ["06:50", "El horno volvió a funcionar; no hizo falta avisar al servicio técnico."],
        ],
      },
      note: "Parte de los equipos de cocina profesional está incluida en el ámbito de la legislación sobre máquinas; confirme el alcance de su producto con su consultor CE.",
      whatsapp: "Hola, nos gustaría una demostración de Mechadux para nuestros productos de mobiliario y HORECA.",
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
    de: {
      slug: "medizinprodukte",
      name: "Hersteller von Medizin­produkten",
      summary: "Mehrsprachige Gebrauchsanweisungen, Wartungs­informationen und Produktpräsentation für medizinisches Fachpersonal und Medizintechniker.",
      title: "Kontrollierter, mehrsprachiger Zugriff auf Bedienungs- und Wartungs­informationen für Medizin­produkte",
      intro:
        "Medizintechnik-Teams brauchen schnellen und verlässlichen Zugriff auf Geräteinformationen. Veröffentlichen Sie Ihre freigegebenen Inhalte unter Revisionskontrolle, und zeigen Sie das Gerät im Vertrieb im Maßstab 1:1 in einer Klinikumgebung.",
      challenges: [
        "Sprachfassungen für Anwender in verschiedenen Ländern müssen aktuell und kontrolliert bleiben.",
        "Medizintechniker brauchen vor Ort schnellen Zugriff auf Wartungs­informationen.",
        "Im Beschaffungsprozess sollen Aufstellung und Abmessungen des Geräts vorab beurteilt werden.",
      ],
      outcomes: [
        { title: "Freigegebene Inhalte", text: "Keine Übersetzung und keine Antwort wird veröffentlicht, bevor Ihr technisch Verantwortlicher sie freigegeben hat." },
        { title: "Revisionskontrolle", text: "Die gültige Version und der Änderungsverlauf werden dokumentiert." },
        { title: "Wartungsunterstützung", text: "Fragen von Technikern werden ausschließlich aus freigegebener Dokumentation und mit Quellenangabe beantwortet." },
        { title: "Vertriebspräsentation", text: "Das Gerät wird im Maßstab 1:1 in einer Klinik- oder Praxisumgebung gezeigt." },
      ],
      scenario: {
        place: "Düsseldorf, Deutschland — Medizintechnik eines Krankenhauses",
        steps: [
          ["10:05", "Vor der planmäßigen Wartung scannte der Techniker den QR-Code am Gerät."],
          ["10:06", "Der Wartungsabschnitt öffnete sich auf Deutsch, mit Anzeige der gültigen Revision."],
          ["10:09", "Eine Frage zum Kalibrierintervall wurde anhand des passenden Abschnitts der Anleitung beantwortet."],
          ["10:30", "Die Wartung war abgeschlossen; eine Ersatzteilanforderung wurde mit der korrekten Teilenummer erstellt."],
        ],
      },
      note: "Bei Medizin­produkten richten sich die Regeln für elektronische Gebrauchsanweisungen (eIFU) nach den Verordnungen (EU) 2017/745 und (EU) 2021/2226, abhängig von der Produktart. Die Bewertung des Anwendungsbereichs liegt in der Verantwortung des Herstellers.",
      whatsapp: "Guten Tag, wir möchten eine Mechadux-Demo für unsere Medizin­produkte.",
    },
    fr: {
      slug: "dispositifs-medicaux",
      name: "Fabricants de dispositifs médicaux",
      summary: "Notices multilingues, informations de maintenance et présentation produit pour les professionnels de santé et les techniciens biomédicaux.",
      title: "Un accès contrôlé et multilingue aux informations d’utilisation et de maintenance des dispositifs médicaux",
      intro:
        "Les équipes biomédicales ont besoin d’un accès rapide et fiable aux informations sur les dispositifs. Publiez vos contenus validés sous contrôle des révisions et, côté commercial, présentez le dispositif à l’échelle 1:1 en environnement hospitalier.",
      challenges: [
        "Les versions linguistiques destinées aux utilisateurs de différents pays doivent rester à jour et maîtrisées.",
        "Les techniciens biomédicaux ont besoin d’un accès rapide aux informations de maintenance sur place.",
        "Lors des achats, les acheteurs veulent évaluer à l’avance l’implantation et les dimensions du dispositif.",
      ],
      outcomes: [
        { title: "Contenus validés", text: "Aucune traduction ni réponse n’est publiée sans la validation de votre responsable technique." },
        { title: "Contrôle des révisions", text: "La version en vigueur et l’historique des modifications sont enregistrés." },
        { title: "Appui à la maintenance", text: "Les questions des techniciens reçoivent une réponse tirée uniquement de la documentation validée, avec la source indiquée." },
        { title: "Présentation commerciale", text: "Le dispositif est présenté à l’échelle 1:1 dans un environnement d’hôpital ou de clinique." },
      ],
      scenario: {
        place: "Düsseldorf, Allemagne — service biomédical d’un hôpital",
        steps: [
          ["10:05", "Avant une maintenance programmée, le technicien a scanné le QR code sur le dispositif."],
          ["10:06", "La section maintenance s’est ouverte en allemand, avec la révision en vigueur."],
          ["10:09", "Une question sur l’intervalle d’étalonnage a reçu une réponse fondée sur la section concernée de la notice."],
          ["10:30", "La maintenance a été terminée ; une demande de pièce de rechange a été ouverte avec la bonne référence."],
        ],
      },
      note: "Pour les dispositifs médicaux, les règles relatives aux notices d’utilisation électroniques (eIFU) sont fixées par les règlements (UE) 2017/745 et (UE) 2021/2226 selon le type de dispositif. L’évaluation du champ d’application relève de la responsabilité du fabricant.",
      whatsapp: "Bonjour, nous souhaitons une démonstration de Mechadux pour nos dispositifs médicaux.",
    },
    it: {
      slug: "dispositivi-medici",
      name: "Fabbricanti di dispositivi medici",
      summary: "Istruzioni multilingue, informazioni di manutenzione e presentazione del prodotto per professionisti sanitari e tecnici biomedicali.",
      title: "Accesso controllato e multilingue alle informazioni d’uso e manutenzione dei dispositivi medici",
      intro:
        "I team di ingegneria clinica hanno bisogno di un accesso rapido e affidabile alle informazioni sui dispositivi. Pubblicate i contenuti approvati con controllo delle revisioni e, in fase di vendita, mostrate il dispositivo in scala 1:1 in un ambiente ospedaliero.",
      challenges: [
        "Le versioni linguistiche per gli utilizzatori nei diversi paesi devono restare aggiornate e controllate.",
        "I tecnici biomedicali hanno bisogno di accedere rapidamente alle informazioni di manutenzione sul posto.",
        "In fase di acquisto si vogliono valutare in anticipo collocazione e dimensioni del dispositivo.",
      ],
      outcomes: [
        { title: "Contenuti approvati", text: "Nessuna traduzione o risposta viene pubblicata senza l’approvazione del vostro responsabile tecnico." },
        { title: "Controllo delle revisioni", text: "La versione in vigore e lo storico delle modifiche vengono registrati." },
        { title: "Supporto alla manutenzione", text: "Alle domande dei tecnici si risponde solo sulla base della documentazione approvata, citando la fonte." },
        { title: "Presentazione commerciale", text: "Il dispositivo viene mostrato in scala 1:1 in un ambiente ospedaliero o ambulatoriale." },
      ],
      scenario: {
        place: "Düsseldorf, Germania — ingegneria clinica di un ospedale",
        steps: [
          ["10:05", "Prima della manutenzione programmata, il tecnico ha scansionato il QR code sul dispositivo."],
          ["10:06", "La sezione di manutenzione si è aperta in tedesco, con la revisione in vigore."],
          ["10:09", "Una domanda sull’intervallo di taratura ha ricevuto risposta in base alla sezione pertinente del manuale."],
          ["10:30", "La manutenzione è stata completata; la richiesta di ricambio è stata aperta con il codice corretto."],
        ],
      },
      note: "Per i dispositivi medici, le regole sulle istruzioni per l’uso elettroniche (eIFU) sono stabilite dai regolamenti (UE) 2017/745 e (UE) 2021/2226 in base al tipo di dispositivo. La valutazione dell’ambito di applicazione spetta al fabbricante.",
      whatsapp: "Buongiorno, vorremmo una demo di Mechadux per i nostri dispositivi medici.",
    },
    es: {
      slug: "productos-sanitarios",
      name: "Fabricantes de productos sanitarios",
      summary: "Instrucciones multilingües, información de mantenimiento y presentación de producto para profesionales sanitarios y técnicos de electromedicina.",
      title: "Acceso controlado y multilingüe a la información de uso y mantenimiento de productos sanitarios",
      intro:
        "Los equipos de electromedicina necesitan un acceso rápido y fiable a la información de los equipos. Publique su contenido aprobado con control de revisiones y, en la fase comercial, muestre el equipo a escala 1:1 en un entorno hospitalario.",
      challenges: [
        "Las versiones lingüísticas para usuarios de distintos países deben mantenerse actualizadas y controladas.",
        "Los técnicos de electromedicina necesitan acceder rápidamente a la información de mantenimiento in situ.",
        "Durante la compra se quiere valorar de antemano la ubicación y las dimensiones del equipo.",
      ],
      outcomes: [
        { title: "Contenido aprobado", text: "Ninguna traducción ni respuesta se publica sin la aprobación de su responsable técnico." },
        { title: "Control de revisiones", text: "Se registran la versión vigente y el historial de cambios." },
        { title: "Soporte de mantenimiento", text: "Las consultas de los técnicos se responden solo a partir de documentación aprobada, citando la fuente." },
        { title: "Presentación comercial", text: "El equipo se muestra a escala 1:1 en un entorno hospitalario o de clínica." },
      ],
      scenario: {
        place: "Düsseldorf, Alemania — servicio de electromedicina de un hospital",
        steps: [
          ["10:05", "Antes del mantenimiento programado, el técnico escaneó el código QR del equipo."],
          ["10:06", "La sección de mantenimiento se abrió en alemán, con la revisión vigente."],
          ["10:09", "Una consulta sobre el intervalo de calibración se respondió a partir de la sección correspondiente del manual."],
          ["10:30", "El mantenimiento finalizó; se abrió una solicitud de recambio con la referencia correcta."],
        ],
      },
      note: "En los productos sanitarios, las normas sobre instrucciones de uso electrónicas (eIFU) las fijan los Reglamentos (UE) 2017/745 y (UE) 2021/2226 según el tipo de producto. La evaluación del ámbito de aplicación es responsabilidad del fabricante.",
      whatsapp: "Hola, nos gustaría una demostración de Mechadux para nuestros productos sanitarios.",
    },
  },
  {
    // Taş ihracatçıları makine kılavuzu paketlerini kullanmaz; kurulum ayrıca planlanır.
    key: "stone",
    Icon: Layers,
    packages: [],
    solutions: [],
    tr: {
      slug: "mermer-dogal-tas",
      name: "Mermer ve Doğal Taş İhracatçıları",
      summary: "Alıcının plakayı telefonunda, mekân içinde ve gerçek ölçekte görmesi; metraj ve teklif özetinin aynı sayfada hazırlanması.",
      title: "Stok plakanız, alıcınızın telefonunda mekândaki haliyle açılsın",
      intro:
        "Alıcınız plakadaki QR kodu okutur ya da bağlantıya dokunur. Plakayı kelebek dizilimde ve mekânda görür, kaç plaka gerektiğini hesaplar, teklif ister. Uygulama indirmez.",
      challenges: [
        "Plaka fotoğrafı, damarın duvarda veya tezgâhta nasıl duracağını göstermez; alıcı karar vermeden numune ve ek görsel ister.",
        "Metraj, fire ve plaka sayısı yazışmayla netleşir; her düzeltme yeni bir tur açar.",
        "Fuarda beğenilen plakanın lot ve ölçü bilgisi, alıcı ülkesine döndüğünde elinde olmaz.",
      ],
      outcomes: [
        { title: "Mekânda görünüm", text: "Plaka düz, 2'li veya 4'lü kelebek dizilimde; banyo, otel lobisi ve mutfak adasında gerçek ölçüsüyle görünür." },
        { title: "Plaka hesabı", text: "Alıcı metrekare ya da en × boy girer; fire dahil plaka sayısını, tahmini tutarı ve stok yeterliliğini görür." },
        { title: "Hazır teklif özeti", text: "Tek sayfalık A4 özet yazdırılır ya da WhatsApp ve e-postayla gönderilir. Alıcıdan ad veya telefon istenmez." },
        { title: "Her lota kendi QR kodu", text: "Koddan o lotun dokusu, ölçüsü, kalınlığı ve stoğu açılır. Sayfa Türkçe, İngilizce ve Arapçadır." },
      ],
      gallery: {
        title: "Aynı plaka, projedeki yerinde",
        captions: ["Banyo, 2'li kelebek dizilim", "Otel lobisi, 4'lü kelebek dizilim", "Mutfak adası, düz dizilim"],
        note: "Görseller kurgusal örnek plakalarla hazırlanmış bilgisayar çizimleridir.",
      },
      scenario: {
        place: "Verona, İtalya — doğal taş fuarı",
        steps: [
          ["11:20", "Dubaili mimar standdaki plakanın QR kodunu okuttu; sayfa Arapça açıldı."],
          ["11:22", "Plakayı 2'li kelebek dizilimde otel lobisi görünümünde inceledi."],
          ["11:24", "45,5 m² alan ve %20 fire girdi; 10 plaka, toplam 57 m² gerektiğini gördü."],
          ["11:26", "Lot numarası ve metrajın yazılı olduğu özeti WhatsApp'tan ihracatçıya gönderdi."],
        ],
      },
      note: "Teklif özeti tahminidir ve üzerinde böyle yazar; proforma faturayı ihracatçı düzenler. Kendi stokunuzla kurulum pilot çalışma olarak planlanır.",
      whatsapp: "Merhaba, mermer ve doğal taş ihraç ediyoruz. Plaka showroom'u için Mechadux demosu istiyoruz.",
    },
    en: {
      slug: "marble-natural-stone",
      name: "Marble and Natural Stone Exporters",
      summary: "Buyers see the slab at true scale in a room on their phone, and work out quantities and a quote summary on the same page.",
      title: "Your stock slabs, shown in place on the buyer's phone",
      intro:
        "The buyer scans the QR code on the slab or taps a link, sees the slab bookmatched and in a room, works out how many slabs are needed and requests a quote. No app to install.",
      challenges: [
        "A slab photo does not show how the veins will look on a wall or worktop; buyers ask for samples and more images before deciding.",
        "Area, waste and slab count are settled by message, and every correction starts another round.",
        "The lot and size details of a slab seen at a fair are no longer at hand once the buyer is back home.",
      ],
      outcomes: [
        { title: "Seen in place", text: "The slab appears at true size in straight, bookmatch or 4-way layouts in a bathroom, a hotel lobby and on a kitchen island." },
        { title: "Slab calculation", text: "Buyers enter square metres or width × length and see the slab count including waste, an estimated total and whether stock is sufficient." },
        { title: "Quote summary ready to send", text: "A one-page A4 summary can be printed or sent by WhatsApp or email. Buyers are not asked for a name or phone number." },
        { title: "A QR code for every lot", text: "The code opens the texture, size, thickness and stock of that lot. The page is available in Turkish, English and Arabic." },
      ],
      gallery: {
        title: "The same slab, where it will be used",
        captions: ["Bathroom, bookmatch", "Hotel lobby, 4-way match", "Kitchen island, straight layout"],
        note: "Images are computer renderings made with fictional sample slabs.",
      },
      scenario: {
        place: "Verona, Italy — natural stone fair",
        steps: [
          ["11:20", "An architect from Dubai scanned the QR code on a slab at the stand; the page opened in Arabic."],
          ["11:22", "The architect viewed the slab bookmatched in the hotel lobby setting."],
          ["11:24", "Entering 45.5 m² and 20% waste showed that 10 slabs, 57 m² in total, were needed."],
          ["11:26", "The summary with the lot number and quantities was sent to the exporter on WhatsApp."],
        ],
      },
      note: "The quote summary is an estimate and says so; the exporter issues the proforma invoice. Set-up with your own stock is planned as a pilot project.",
      whatsapp: "Hello, we export marble and natural stone. We would like a Mechadux demo of the slab showroom.",
    },
    de: {
      slug: "marmor-naturstein",
      name: "Marmor- und Naturstein-Exporteure",
      summary: "Käufer sehen die Platte maßstabsgetreu im Raum auf ihrem Smartphone und ermitteln Menge und Angebots­übersicht auf derselben Seite.",
      title: "Ihre Lagerplatten auf dem Smartphone des Käufers, direkt im Raum gezeigt",
      intro:
        "Der Käufer scannt den QR-Code an der Platte oder öffnet einen Link. Er sieht die Platte gespiegelt verlegt und im Raum, ermittelt die benötigte Plattenzahl und fordert ein Angebot an. Eine App ist nicht nötig.",
      challenges: [
        "Ein Plattenfoto zeigt nicht, wie die Maserung an der Wand oder auf der Arbeitsplatte wirkt; Käufer verlangen vor der Entscheidung Muster und weitere Bilder.",
        "Fläche, Verschnitt und Plattenzahl werden per Nachricht geklärt; jede Korrektur löst eine neue Runde aus.",
        "Charge und Maße einer auf der Messe gesehenen Platte sind nicht mehr zur Hand, wenn der Käufer wieder zu Hause ist.",
      ],
      outcomes: [
        { title: "Ansicht im Raum", text: "Die Platte erscheint in Originalgröße, gerade, 2-fach oder 4-fach gespiegelt, im Bad, in der Hotellobby und an der Kücheninsel." },
        { title: "Plattenberechnung", text: "Käufer geben Quadratmeter oder Breite × Länge ein und sehen Plattenzahl mit Verschnitt, geschätzten Gesamtpreis und ob der Bestand reicht." },
        { title: "Fertige Angebots­übersicht", text: "Eine einseitige A4-Übersicht lässt sich drucken oder per WhatsApp und E-Mail senden. Name oder Telefonnummer werden nicht abgefragt." },
        { title: "Ein QR-Code pro Charge", text: "Der Code öffnet Textur, Maße, Stärke und Bestand der Charge. Die Seite gibt es auf Türkisch, Englisch und Arabisch." },
      ],
      gallery: {
        title: "Dieselbe Platte am späteren Einsatzort",
        captions: ["Bad, 2-fach gespiegelt", "Hotellobby, 4-fach gespiegelt", "Kücheninsel, gerade Verlegung"],
        note: "Die Bilder sind Computergrafiken mit fiktiven Musterplatten.",
      },
      scenario: {
        place: "Verona, Italien — Naturstein­messe",
        steps: [
          ["11:20", "Ein Architekturbüro aus Dubai scannte am Stand den QR-Code einer Platte; die Seite öffnete sich auf Arabisch."],
          ["11:22", "Die Platte wurde 2-fach gespiegelt in der Hotellobby betrachtet."],
          ["11:24", "Nach Eingabe von 45,5 m² und 20 % Verschnitt wurden 10 Platten mit insgesamt 57 m² angezeigt."],
          ["11:26", "Die Übersicht mit Chargennummer und Mengen ging per WhatsApp an den Exporteur."],
        ],
      },
      note: "Die Angebots­übersicht ist eine Schätzung und als solche gekennzeichnet; die Proforma-Rechnung stellt der Exporteur aus. Die Einrichtung mit Ihrem eigenen Bestand wird als Pilotprojekt geplant.",
      whatsapp: "Guten Tag, wir exportieren Marmor und Naturstein. Wir möchten eine Mechadux-Demo des Platten-Showrooms.",
    },
    fr: {
      slug: "marbre-pierre-naturelle",
      name: "Exportateurs de marbre et de pierre naturelle",
      summary: "L’acheteur voit la tranche à l’échelle réelle dans une pièce, sur son téléphone, puis calcule les quantités et prépare un récapitulatif sur la même page.",
      title: "Vos tranches en stock, mises en situation sur le téléphone de l’acheteur",
      intro:
        "L’acheteur scanne le QR code de la tranche ou ouvre un lien. Il voit la tranche en livre ouvert et dans une pièce, calcule le nombre de tranches nécessaires et demande un devis. Aucune application à installer.",
      challenges: [
        "La photo d’une tranche ne montre pas le rendu des veines sur un mur ou un plan de travail ; l’acheteur demande des échantillons et d’autres images avant de décider.",
        "Surface, chutes et nombre de tranches se règlent par messages ; chaque correction relance un échange.",
        "De retour chez lui, l’acheteur n’a plus sous la main le lot et les dimensions de la tranche vue au salon.",
      ],
      outcomes: [
        { title: "Mise en situation", text: "La tranche apparaît à sa taille réelle, en pose droite, en livre ouvert ou en double livre ouvert, dans une salle de bains, un hall d’hôtel et sur un îlot de cuisine." },
        { title: "Calcul des tranches", text: "L’acheteur saisit des mètres carrés ou largeur × longueur et voit le nombre de tranches, chutes comprises, le total estimé et si le stock suffit." },
        { title: "Récapitulatif prêt à envoyer", text: "Un récapitulatif A4 d’une page s’imprime ou s’envoie par WhatsApp ou e-mail. Ni nom ni téléphone ne sont demandés à l’acheteur." },
        { title: "Un QR code par lot", text: "Le code ouvre la texture, les dimensions, l’épaisseur et le stock du lot. La page existe en turc, en anglais et en arabe." },
      ],
      gallery: {
        title: "La même tranche, là où elle sera posée",
        captions: ["Salle de bains, livre ouvert", "Hall d’hôtel, double livre ouvert", "Îlot de cuisine, pose droite"],
        note: "Images de synthèse réalisées avec des tranches d’exemple fictives.",
      },
      scenario: {
        place: "Vérone, Italie — salon de la pierre naturelle",
        steps: [
          ["11:20", "Un cabinet d’architectes de Dubaï a scanné le QR code d’une tranche sur le stand ; la page s’est ouverte en arabe."],
          ["11:22", "La tranche a été examinée en livre ouvert dans le décor « hall d’hôtel »."],
          ["11:24", "Avec 45,5 m² et 20 % de chutes, la page a indiqué 10 tranches, soit 57 m² au total."],
          ["11:26", "Le récapitulatif, avec numéro de lot et quantités, a été envoyé à l’exportateur par WhatsApp."],
        ],
      },
      note: "Le récapitulatif est une estimation et le précise ; la facture proforma est établie par l’exportateur. La mise en place avec votre propre stock est planifiée sous forme de projet pilote.",
      whatsapp: "Bonjour, nous exportons du marbre et de la pierre naturelle. Nous souhaitons une démonstration du showroom de tranches Mechadux.",
    },
    it: {
      slug: "marmo-pietra-naturale",
      name: "Esportatori di marmo e pietra naturale",
      summary: "L’acquirente vede la lastra in scala reale in un ambiente, sul proprio telefono, e nella stessa pagina calcola quantità e riepilogo dell’offerta.",
      title: "Le vostre lastre a magazzino, ambientate sul telefono dell’acquirente",
      intro:
        "L’acquirente scansiona il QR code della lastra o apre un link. Vede la lastra a macchia aperta e in un ambiente, calcola quante lastre servono e richiede un’offerta. Nessuna app da installare.",
      challenges: [
        "La foto di una lastra non mostra come appariranno le venature su una parete o un piano; prima di decidere l’acquirente chiede campioni e altre immagini.",
        "Superficie, sfrido e numero di lastre si definiscono per messaggio; ogni correzione apre un nuovo giro.",
        "Tornato nel proprio paese, l’acquirente non ha più a portata di mano lotto e misure della lastra vista in fiera.",
      ],
      outcomes: [
        { title: "Vista ambientata", text: "La lastra appare a misura reale, in posa dritta, a macchia aperta o a macchia aperta a quattro, in un bagno, nella hall di un hotel e su un’isola cucina." },
        { title: "Calcolo delle lastre", text: "L’acquirente inserisce i metri quadrati o larghezza × lunghezza e vede il numero di lastre con lo sfrido, il totale stimato e se la scorta è sufficiente." },
        { title: "Riepilogo pronto da inviare", text: "Il riepilogo A4 di una pagina si stampa o si invia via WhatsApp o e-mail. All’acquirente non si chiedono nome o telefono." },
        { title: "Un QR code per ogni lotto", text: "Il codice apre texture, misure, spessore e disponibilità del lotto. La pagina è in turco, inglese e arabo." },
      ],
      gallery: {
        title: "La stessa lastra, dove verrà posata",
        captions: ["Bagno, macchia aperta", "Hall di hotel, macchia aperta a quattro", "Isola cucina, posa dritta"],
        note: "Le immagini sono rendering realizzati con lastre di esempio fittizie.",
      },
      scenario: {
        place: "Verona, Italia — fiera della pietra naturale",
        steps: [
          ["11:20", "Uno studio di architettura di Dubai ha scansionato il QR code di una lastra allo stand; la pagina si è aperta in arabo."],
          ["11:22", "La lastra è stata osservata a macchia aperta nella hall dell’hotel."],
          ["11:24", "Con 45,5 m² e il 20% di sfrido, la pagina ha indicato 10 lastre, 57 m² in totale."],
          ["11:26", "Il riepilogo con numero di lotto e quantità è stato inviato all’esportatore su WhatsApp."],
        ],
      },
      note: "Il riepilogo è una stima e lo indica chiaramente; la fattura proforma è emessa dall’esportatore. La configurazione con il vostro magazzino viene pianificata come progetto pilota.",
      whatsapp: "Buongiorno, esportiamo marmo e pietra naturale. Vorremmo una demo dello showroom di lastre Mechadux.",
    },
    es: {
      slug: "marmol-piedra-natural",
      name: "Exportadores de mármol y piedra natural",
      summary: "El comprador ve la tabla a escala real en un ambiente, en su teléfono, y calcula cantidades y resumen de presupuesto en la misma página.",
      title: "Sus tablas en stock, ambientadas en el teléfono del comprador",
      intro:
        "El comprador escanea el código QR de la tabla o abre un enlace. Ve la tabla a libro abierto y en un ambiente, calcula cuántas tablas necesita y solicita un presupuesto. Sin instalar ninguna aplicación.",
      challenges: [
        "La foto de una tabla no muestra cómo quedarán las vetas en una pared o una encimera; el comprador pide muestras y más imágenes antes de decidir.",
        "La superficie, la merma y el número de tablas se concretan por mensaje; cada corrección abre otra ronda.",
        "De vuelta en su país, el comprador ya no tiene a mano el lote ni las medidas de la tabla que vio en la feria.",
      ],
      outcomes: [
        { title: "Vista en el ambiente", text: "La tabla aparece a tamaño real, en colocación recta, a libro abierto o a libro abierto de cuatro tablas, en un baño, el vestíbulo de un hotel y una isla de cocina." },
        { title: "Cálculo de tablas", text: "El comprador introduce metros cuadrados o ancho × largo y ve el número de tablas con la merma, el total estimado y si hay stock suficiente." },
        { title: "Resumen listo para enviar", text: "El resumen A4 de una página se imprime o se envía por WhatsApp o correo electrónico. No se pide nombre ni teléfono al comprador." },
        { title: "Un código QR por lote", text: "El código abre la textura, las medidas, el espesor y el stock del lote. La página está en turco, inglés y árabe." },
      ],
      gallery: {
        title: "La misma tabla, en su lugar de uso",
        captions: ["Baño, libro abierto", "Vestíbulo de hotel, libro abierto de cuatro tablas", "Isla de cocina, colocación recta"],
        note: "Las imágenes son infografías realizadas con tablas de ejemplo ficticias.",
      },
      scenario: {
        place: "Verona, Italia — feria de la piedra natural",
        steps: [
          ["11:20", "Un estudio de arquitectura de Dubái escaneó el código QR de una tabla en el stand; la página se abrió en árabe."],
          ["11:22", "La tabla se examinó a libro abierto en el ambiente de vestíbulo de hotel."],
          ["11:24", "Con 45,5 m² y un 20 % de merma, la página indicó 10 tablas, 57 m² en total."],
          ["11:26", "El resumen con el número de lote y las cantidades se envió al exportador por WhatsApp."],
        ],
      },
      note: "El resumen es una estimación y así lo indica; la factura proforma la emite el exportador. La puesta en marcha con su propio stock se planifica como proyecto piloto.",
      whatsapp: "Hola, exportamos mármol y piedra natural. Nos gustaría una demostración del showroom de tablas de Mechadux.",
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
