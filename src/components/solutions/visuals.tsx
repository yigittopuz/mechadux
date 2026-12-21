"use client";

import { Check, CircleAlert, FileText, PackageSearch, Send } from "lucide-react";
import { useState } from "react";
import {
  AI_CHAT,
  DEFAULT_LANG,
  GUIDE,
  LANG_NAME,
  LANG_NATIVE,
  LANGS,
  PARTS,
  PHONE,
  RTL_LANGS,
  type GuideLang,
  type PartId,
} from "@/components/hero/simulator/data";
import { radioKeyDown } from "@/components/ui/radio-keys";
import type { SolutionKey } from "@/content/solutions";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

type Revision = { rev: string; date: string; note: string; by: string; current: boolean };

/** Kılavuzun kaynak dili: üretici kılavuzu Türkçe yazar, diğer diller çeviridir. */
const SOURCE_LANG: GuideLang = "TR";

/** Revizyon tablosunun dile bağlı metinleri. */
type RevText = {
  /** Tarih ayırıcısı (ör. "12.11.2026" / "12/11/2026") */
  sep: string;
  added: string;
  translationsApproved: string;
  translated: (name: string) => string;
  approved: (name: string) => string;
  rtlChecked: string;
  servo: string;
  techManager: string;
  quality: string;
};

function buildRevisions(locale: Locale, r: RevText, l: GuideLang): Revision[] {
  const name = LANG_NAME[locale][l];
  const d = (day: string, month: string) => [day, month, "2026"].join(r.sep);
  const last = { rev: "2.2", date: d("18", "01"), note: r.servo, by: r.quality, current: false };
  return l === SOURCE_LANG
    ? [
        { rev: "2.4", date: d("12", "11"), note: r.added, by: r.techManager, current: true },
        { rev: "2.3", date: d("03", "06"), note: r.translationsApproved, by: r.techManager, current: false },
        last,
      ]
    : [
        { rev: "2.4", date: d("14", "11"), note: r.translated(name), by: r.techManager, current: true },
        {
          rev: "2.3",
          date: d("03", "06"),
          note: `${r.approved(name)}${RTL_LANGS.includes(l) ? r.rtlChecked : ""}`,
          by: r.techManager,
          current: false,
        },
        last,
      ];
}

type Dict = {
  sample: string;
  guideTitle: string;
  langGroup: string;
  opensAs: string;
  version: string;
  change: string;
  approvedBy: string;
  inForce: string;
  pdfNote: string;
  assistantTitle: string;
  askedIn: string;
  handoff: string;
  partsTitle: string;
  part: string;
  partNo: string;
  fault: string;
  manualRef: string;
  partsNote: string;
  analyticsTitle: string;
  analyticsNote: string;
  pct: (v: number) => string;
  kpis: [string, string][];
  rev: RevText;
  distribution: { label: string; value: number }[];
};

const T: Record<Locale, Dict> = {
  tr: {
    sample: "Örnek veri",
    guideTitle: "K-420 Kullanım Kılavuzu — revizyonlar",
    langGroup: "Kılavuz dili",
    opensAs: "Telefonda açılan başlık",
    version: "Sürüm",
    change: "Değişiklik",
    approvedBy: "Onaylayan",
    inForce: "Yürürlükte",
    pdfNote: "Çevrimdışı PDF ve güvenlik föyü her revizyonda, her dil için yeniden oluşturulur.",
    assistantTitle: "Servis asistanı — örnek yanıt",
    askedIn: "Operatörün dili",
    handoff: "Sorun sürerse talep, Türkçe özetle servis ekibinize iletilir.",
    partsTitle: "K-420 — parça seçici",
    part: "Parça",
    partNo: "Parça no",
    fault: "Arıza kodu",
    manualRef: "Kılavuz",
    partsNote: "Bir parça seçin: teknisyen 3D modelde parçaya dokunduğunda bu bilgilerle talep oluşturur.",
    analyticsTitle: "Aylık rapor — soru dağılımı",
    analyticsNote: "Örnek rapor · Kasım 2026",
    pct: (v) => `%${v}`,
    kpis: [
      ["1.284", "Görüntülenme"],
      ["11", "Ülke"],
      ["72", "Sahada çözülen soru"],
    ],
    rev: {
      sep: ".",
      added: "E-14 tahliye adımı eklendi",
      translationsApproved: "Çeviri onayları (6 dil)",
      translated: (name) => `E-14 tahliye adımı ${name} sürüme işlendi`,
      approved: (name) => `${name} çeviri onayı`,
      rtlChecked: " · sağdan sola düzen kontrol edildi",
      servo: "Servo bakım periyodu güncellendi",
      techManager: "Teknik Müdür",
      quality: "Kalite Sorumlusu",
    },
    distribution: [
      { label: "4.2 Pnömatik sistem (E-14)", value: 34 },
      { label: "3.1 Kontrol paneli", value: 22 },
      { label: "5.4 Servo ayarı", value: 18 },
      { label: "2.3 Kurulum", value: 14 },
      { label: "Diğer", value: 12 },
    ],
  },
  en: {
    sample: "Sample data",
    guideTitle: "K-420 Operating Manual — revisions",
    langGroup: "Manual language",
    opensAs: "Title shown on the phone",
    version: "Version",
    change: "Change",
    approvedBy: "Approved by",
    inForce: "In force",
    pdfNote: "The offline PDF and safety sheet are regenerated for every language with every revision.",
    assistantTitle: "Service assistant — sample answer",
    askedIn: "Operator's language",
    handoff: "If the problem persists, the request is forwarded to your service team with a summary in English.",
    partsTitle: "K-420 — part selector",
    part: "Part",
    partNo: "Part no.",
    fault: "Fault code",
    manualRef: "Manual",
    partsNote: "Select a part: when a technician taps it on the 3D model, a request is created with this information.",
    analyticsTitle: "Monthly report — question distribution",
    analyticsNote: "Sample report · November 2026",
    pct: (v) => `${v}%`,
    kpis: [
      ["1,284", "Views"],
      ["11", "Countries"],
      ["72", "Questions resolved on site"],
    ],
    rev: {
      sep: ".",
      added: "E-14 pressure release step added",
      translationsApproved: "Translations approved (6 languages)",
      translated: (name) => `E-14 pressure release step added to the ${name} version`,
      approved: (name) => `${name} translation approved`,
      rtlChecked: " · right-to-left layout checked",
      servo: "Servo maintenance interval updated",
      techManager: "Technical Manager",
      quality: "Quality Officer",
    },
    distribution: [
      { label: "4.2 Pneumatic system (E-14)", value: 34 },
      { label: "3.1 Control panel", value: 22 },
      { label: "5.4 Servo adjustment", value: 18 },
      { label: "2.3 Installation", value: 14 },
      { label: "Other", value: 12 },
    ],
  },
  // TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
  de: {
    sample: "Beispieldaten",
    guideTitle: "K-420 Betriebs­anleitung — Revisionen",
    langGroup: "Sprache der Anleitung",
    opensAs: "Titel auf dem Telefon",
    version: "Version",
    change: "Änderung",
    approvedBy: "Freigegeben von",
    inForce: "Gültig",
    pdfNote: "Offline-PDF und Sicherheitsblatt werden bei jeder Revision für jede Sprache neu erstellt.",
    assistantTitle: "Service­assistent — Beispielantwort",
    askedIn: "Sprache des Bedieners",
    handoff: "Besteht das Problem weiter, geht die Anfrage mit einer Zusammenfassung auf Deutsch an Ihr Serviceteam.",
    partsTitle: "K-420 — Teileauswahl",
    part: "Teil",
    partNo: "Teile-Nr.",
    fault: "Fehlercode",
    manualRef: "Anleitung",
    partsNote: "Teil auswählen: Tippt ein Techniker es im 3D-Modell an, wird mit diesen Angaben eine Anfrage erstellt.",
    analyticsTitle: "Monatsbericht — Verteilung der Fragen",
    analyticsNote: "Beispielbericht · November 2026",
    pct: (v) => `${v} %`,
    kpis: [
      ["1.284", "Aufrufe"],
      ["11", "Länder"],
      ["72", "Vor Ort gelöste Fragen"],
    ],
    rev: {
      sep: ".",
      added: "Entlüftungsschritt zu E-14 ergänzt",
      translationsApproved: "Übersetzungen freigegeben (6 Sprachen)",
      translated: (name) => `Entlüftungsschritt zu E-14 in Sprachfassung ${name} übernommen`,
      approved: (name) => `Übersetzung ${name} freigegeben`,
      rtlChecked: " · Layout von rechts nach links geprüft",
      servo: "Wartungsintervall Servo aktualisiert",
      techManager: "Technischer Leiter",
      quality: "Qualitätsbeauftragter",
    },
    distribution: [
      { label: "4.2 Pneumatiksystem (E-14)", value: 34 },
      { label: "3.1 Bedienpanel", value: 22 },
      { label: "5.4 Servoeinstellung", value: 18 },
      { label: "2.3 Aufstellung", value: 14 },
      { label: "Sonstige", value: 12 },
    ],
  },
  fr: {
    sample: "Données d’exemple",
    guideTitle: "Notice d’utilisation K-420 — révisions",
    langGroup: "Langue de la notice",
    opensAs: "Titre affiché sur le téléphone",
    version: "Version",
    change: "Modification",
    approvedBy: "Approuvé par",
    inForce: "En vigueur",
    pdfNote: "Le PDF hors ligne et la fiche de sécurité sont régénérés pour chaque langue à chaque révision.",
    assistantTitle: "Assistant SAV — exemple de réponse",
    askedIn: "Langue de l’opérateur",
    handoff: "Si le problème persiste, la demande est transmise à votre équipe SAV avec un résumé en français.",
    partsTitle: "K-420 — sélecteur de pièces",
    part: "Pièce",
    partNo: "Réf. pièce",
    fault: "Code défaut",
    manualRef: "Notice",
    partsNote: "Sélectionnez une pièce : lorsqu’un technicien la touche sur le modèle 3D, une demande est créée avec ces informations.",
    analyticsTitle: "Rapport mensuel — répartition des questions",
    analyticsNote: "Exemple de rapport · novembre 2026",
    pct: (v) => `${v}\u202f%`,
    kpis: [
      ["1\u202f284", "Consultations"],
      ["11", "Pays"],
      ["72", "Questions résolues sur site"],
    ],
    rev: {
      sep: "/",
      added: "Étape de purge E-14 ajoutée",
      translationsApproved: "Traductions approuvées (6 langues)",
      translated: (name) => `Étape de purge E-14 intégrée à la version ${name}`,
      approved: (name) => `Traduction ${name} approuvée`,
      rtlChecked: " · mise en page de droite à gauche vérifiée",
      servo: "Intervalle de maintenance du servo mis à jour",
      techManager: "Directeur technique",
      quality: "Responsable qualité",
    },
    distribution: [
      { label: "4.2 Système pneumatique (E-14)", value: 34 },
      { label: "3.1 Pupitre de commande", value: 22 },
      { label: "5.4 Réglage du servo", value: 18 },
      { label: "2.3 Installation", value: 14 },
      { label: "Autres", value: 12 },
    ],
  },
  it: {
    sample: "Dati di esempio",
    guideTitle: "Manuale d’uso K-420 — revisioni",
    langGroup: "Lingua del manuale",
    opensAs: "Titolo mostrato sul telefono",
    version: "Versione",
    change: "Modifica",
    approvedBy: "Approvato da",
    inForce: "In vigore",
    pdfNote: "Il PDF offline e la scheda di sicurezza vengono rigenerati per ogni lingua a ogni revisione.",
    assistantTitle: "Assistente di servizio — risposta di esempio",
    askedIn: "Lingua dell’operatore",
    handoff: "Se il problema persiste, la richiesta viene inoltrata al vostro team di assistenza con un riepilogo in italiano.",
    partsTitle: "K-420 — selettore componenti",
    part: "Componente",
    partNo: "Codice",
    fault: "Codice errore",
    manualRef: "Manuale",
    partsNote: "Selezionate un componente: quando un tecnico lo tocca sul modello 3D, viene creata una richiesta con queste informazioni.",
    analyticsTitle: "Report mensile — distribuzione delle domande",
    analyticsNote: "Report di esempio · novembre 2026",
    pct: (v) => `${v}%`,
    kpis: [
      ["1.284", "Visualizzazioni"],
      ["11", "Paesi"],
      ["72", "Domande risolte sul posto"],
    ],
    rev: {
      sep: "/",
      added: "Aggiunto il passaggio di scarico per E-14",
      translationsApproved: "Traduzioni approvate (6 lingue)",
      translated: (name) => `Passaggio di scarico E-14 inserito nella versione in ${name}`,
      approved: (name) => `Traduzione in ${name} approvata`,
      rtlChecked: " · layout da destra a sinistra verificato",
      servo: "Aggiornato l’intervallo di manutenzione del servo",
      techManager: "Direttore tecnico",
      quality: "Responsabile qualità",
    },
    distribution: [
      { label: "4.2 Sistema pneumatico (E-14)", value: 34 },
      { label: "3.1 Pannello di controllo", value: 22 },
      { label: "5.4 Regolazione servo", value: 18 },
      { label: "2.3 Installazione", value: 14 },
      { label: "Altro", value: 12 },
    ],
  },
  es: {
    sample: "Datos de ejemplo",
    guideTitle: "Manual de instrucciones K-420 — revisiones",
    langGroup: "Idioma del manual",
    opensAs: "Título mostrado en el teléfono",
    version: "Versión",
    change: "Cambio",
    approvedBy: "Aprobado por",
    inForce: "En vigor",
    pdfNote: "El PDF sin conexión y la ficha de seguridad se regeneran para cada idioma en cada revisión.",
    assistantTitle: "Asistente de servicio — respuesta de ejemplo",
    askedIn: "Idioma del operario",
    handoff: "Si el problema persiste, la solicitud se envía a su equipo de servicio técnico con un resumen en español.",
    partsTitle: "K-420 — selector de piezas",
    part: "Pieza",
    partNo: "N.º de pieza",
    fault: "Código de fallo",
    manualRef: "Manual",
    partsNote: "Seleccione una pieza: cuando un técnico la toca en el modelo 3D, se crea una solicitud con estos datos.",
    analyticsTitle: "Informe mensual — distribución de consultas",
    analyticsNote: "Informe de ejemplo · noviembre 2026",
    pct: (v) => `${v} %`,
    kpis: [
      ["1284", "Visualizaciones"],
      ["11", "Países"],
      ["72", "Consultas resueltas in situ"],
    ],
    rev: {
      sep: "/",
      added: "Añadido el paso de purga para E-14",
      translationsApproved: "Traducciones aprobadas (6 idiomas)",
      translated: (name) => `Paso de purga E-14 incorporado a la versión en ${name}`,
      approved: (name) => `Traducción al ${name} aprobada`,
      rtlChecked: " · maquetación de derecha a izquierda verificada",
      servo: "Actualizado el intervalo de mantenimiento del servo",
      techManager: "Director técnico",
      quality: "Responsable de calidad",
    },
    distribution: [
      { label: "4.2 Sistema neumático (E-14)", value: 34 },
      { label: "3.1 Panel de control", value: 22 },
      { label: "5.4 Ajuste del servo", value: 18 },
      { label: "2.3 Instalación", value: 14 },
      { label: "Otros", value: 12 },
    ],
  },
};

/* Çözüm sayfası görselleri: örnek veriyle, tıklanabilir küçük ürün önizlemeleri. */

const dirOf = (l: GuideLang) => (RTL_LANGS.includes(l) ? "rtl" : "ltr");

function Frame({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center justify-between gap-4 border-b border-line bg-canvas px-5 py-3">
        <p className="text-[14px] font-semibold text-fg">{title}</p>
        {note && <p className="text-[12.5px] text-fg-muted">{note}</p>}
      </div>
      {children}
    </figure>
  );
}

/** Dil düğmeleri (radyo grubu): ok tuşlarıyla da gezilebilir. */
function LangChips({ label, lang, onChange }: { label: string; lang: GuideLang; onChange: (l: GuideLang) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2 border-b border-line px-5 py-4">
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            lang={l.toLowerCase()}
            onClick={() => onChange(l)}
            onKeyDown={(e) => radioKeyDown(e, LANGS, lang, onChange)}
            className={cn(
              "h-8 rounded-[4px] border px-2.5 text-[13px] transition-colors duration-200",
              active ? "border-fg bg-fg text-white" : "border-line text-fg-muted hover:border-fg/40 hover:text-fg",
            )}
          >
            {LANG_NATIVE[l]}
          </button>
        );
      })}
    </div>
  );
}

export function GuideVisual({ locale }: { locale: Locale }) {
  const t = T[locale];
  const [lang, setLang] = useState<GuideLang>(DEFAULT_LANG[locale]);
  return (
    <Frame title={t.guideTitle} note={t.sample}>
      <LangChips label={t.langGroup} lang={lang} onChange={setLang} />
      <div className="border-b border-line px-5 py-3.5" aria-live="polite">
        <p className="text-[12.5px] text-fg-muted">{t.opensAs}</p>
        <p lang={lang.toLowerCase()} dir={dirOf(lang)} className="mt-1 text-[15px] font-semibold text-fg">
          {GUIDE[lang].title}
        </p>
      </div>
      <table className="w-full text-left text-[14px]">
        <thead className="text-[12.5px] text-fg-muted">
          <tr className="border-b border-line">
            <th className="px-5 py-2.5 font-medium">{t.version}</th>
            <th className="px-2 py-2.5 font-medium">{t.change}</th>
            <th className="hidden px-5 py-2.5 font-medium sm:table-cell">{t.approvedBy}</th>
          </tr>
        </thead>
        <tbody>
          {buildRevisions(locale, t.rev, lang).map((r) => (
            <tr key={r.rev} className="border-b border-line last:border-b-0">
              <td className="px-5 py-3 align-top">
                <span className="font-semibold text-fg">Rev. {r.rev}</span>
                <span className="block text-[12.5px] text-fg-muted">{r.date}</span>
              </td>
              <td className="px-2 py-3 align-top text-fg">
                {r.note}
                {r.current && (
                  <span className="mt-1 block w-fit rounded-[4px] bg-ok/10 px-1.5 py-0.5 text-[12px] font-medium text-[#047857]">
                    {t.inForce}
                  </span>
                )}
              </td>
              <td className="hidden px-5 py-3 align-top text-fg-muted sm:table-cell">{r.by}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center gap-2 border-t border-line px-5 py-3 text-[13px] text-fg-muted">
        <FileText className="size-4 shrink-0" strokeWidth={1.5} />
        {t.pdfNote}
      </div>
    </Frame>
  );
}

export function AssistantVisual({ locale }: { locale: Locale }) {
  const t = T[locale];
  const [lang, setLang] = useState<GuideLang>(DEFAULT_LANG[locale]);
  const chat = AI_CHAT[lang];
  return (
    <Frame title={t.assistantTitle} note={t.sample}>
      <LangChips label={t.askedIn} lang={lang} onChange={setLang} />
      <div lang={lang.toLowerCase()} dir={dirOf(lang)} className="space-y-4 p-5" aria-live="polite">
        <p className="ms-auto w-fit max-w-[85%] rounded-md bg-canvas px-3.5 py-2.5 text-[14.5px] text-fg">{chat.question}</p>
        <div className="max-w-[92%] rounded-md border border-line px-4 py-3.5">
          <p className="text-[14.5px] text-fg">{chat.intro}</p>
          <ol className="mt-2 list-decimal space-y-1 ps-5 text-[14px] leading-relaxed text-fg-muted">
            {chat.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p className="mt-3 flex items-start gap-2 rounded-[4px] bg-danger/[0.06] px-3 py-2 text-[13.5px] text-[#b91c1c]">
            <CircleAlert className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
            {chat.shield}
          </p>
          <p className="mt-3 flex items-center gap-1.5 text-[13px] font-medium text-fg">
            <FileText className="size-3.5 shrink-0 text-fg-muted" strokeWidth={1.5} />
            {chat.source}
          </p>
        </div>
      </div>
      <p className="flex items-center gap-2 border-t border-line px-5 py-3 text-[13.5px] text-fg-muted">
        <Send className="size-4 shrink-0" strokeWidth={1.5} />
        {t.handoff}
      </p>
    </Frame>
  );
}

const PART_ORDER: PartId[] = ["sensor", "panel", "servo"];

export function PartsVisual({ locale }: { locale: Locale }) {
  const t = T[locale];
  const parts = PARTS[DEFAULT_LANG[locale]];
  const phone = PHONE[DEFAULT_LANG[locale]];
  const [active, setActive] = useState<PartId>("sensor");
  const [requested, setRequested] = useState<PartId[]>([]);
  const p = parts[active];
  return (
    <Frame title={t.partsTitle} note={t.sample}>
      <div role="radiogroup" aria-label={t.part}>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 border-b border-line px-5 py-2.5 text-[12.5px] font-medium text-fg-muted">
          <span>{t.part}</span>
          <span>{t.partNo}</span>
        </div>
        <div>
          {PART_ORDER.map((id) => {
            const x = parts[id];
            const on = id === active;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={on}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(id)}
                onKeyDown={(e) => radioKeyDown(e, PART_ORDER, active, setActive)}
                className={cn(
                  "grid w-full grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 border-b border-line px-5 py-3 text-start text-[14px] transition-colors duration-200",
                  on ? "bg-accent/[0.06] shadow-[inset_3px_0_0_var(--color-accent)]" : "hover:bg-canvas",
                )}
              >
                <span>
                  <span className="font-medium text-fg">{x.name}</span>
                  <span className="block text-[12.5px] text-fg-muted">{x.spec}</span>
                  <span className={cn("mt-0.5 block text-[12.5px]", x.stockOk ? "text-[#047857]" : "text-fg-muted")}>
                    {x.stock}
                  </span>
                </span>
                <span className="font-mono text-[13px] text-fg">{x.pn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* seçilen parçanın servis kartı */}
      <div className="space-y-3 bg-canvas px-5 py-4" aria-live="polite">
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[13.5px]">
          <dt className="text-fg-muted">{t.fault}</dt>
          <dd className="text-fg">
            <span className="me-1.5 whitespace-nowrap rounded-[3px] bg-danger/10 px-1.5 py-0.5 font-mono text-[12px] text-[#b91c1c]">
              {p.fault}
            </span>
            {p.faultText}
          </dd>
          <dt className="text-fg-muted">{t.manualRef}</dt>
          <dd className="text-fg">{p.ref}</dd>
        </dl>
        {requested.includes(active) ? (
          <p role="status" className="flex h-10 w-fit items-center gap-2 rounded-md border border-ok/40 bg-ok/10 px-3.5 text-[13.5px] font-semibold text-[#047857]">
            <Check className="size-4" strokeWidth={1.5} />
            {phone.spareDone}
          </p>
        ) : (
          <button
            type="button"
            onClick={() => setRequested((r) => [...r, active])}
            className="flex h-10 items-center justify-center gap-2 rounded-md border border-line bg-surface px-3.5 text-[13.5px] font-semibold text-fg transition-colors duration-200 hover:border-fg/40"
          >
            <PackageSearch className="size-4" strokeWidth={1.5} />
            {phone.spareRequest}
          </button>
        )}
      </div>

      <p className="border-t border-line px-5 py-3 text-[13px] text-fg-muted">{t.partsNote}</p>
    </Frame>
  );
}

export function AnalyticsVisual({ locale }: { locale: Locale }) {
  const t = T[locale];
  return (
    <Frame title={t.analyticsTitle} note={t.analyticsNote}>
      <ul className="space-y-4 p-5">
        {t.distribution.map((d) => (
          <li key={d.label}>
            <div className="flex justify-between text-[14px]">
              <span className="text-fg">{d.label}</span>
              <span className="font-medium text-fg">{t.pct(d.value)}</span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-canvas">
              <div className="h-full rounded-full bg-accent" style={{ width: `${d.value}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <dl className="grid grid-cols-3 border-t border-line text-center">
        {t.kpis.map(([v, k]) => (
          <div key={k} className="border-r border-line px-2 py-4 last:border-r-0">
            <dt className="text-[12.5px] text-fg-muted">{k}</dt>
            <dd className="mt-1 text-[18px] font-semibold text-fg">{v}</dd>
          </div>
        ))}
      </dl>
    </Frame>
  );
}

const VISUALS: Record<SolutionKey, (p: { locale: Locale }) => React.ReactNode> = {
  guide: GuideVisual,
  assistant: AssistantVisual,
  "3d": PartsVisual,
  analytics: AnalyticsVisual,
};

/**
 * Sunucu bileşenlerinden kullanılan tek giriş: istemci modülünden yalnızca bileşen
 * aktarılabilir (bir nesne sunucuda istemci referansı olarak gelir ve okunamaz).
 */
export function SolutionVisual({ kind, locale }: { kind: SolutionKey; locale: Locale }) {
  const Visual = VISUALS[kind];
  return <Visual locale={locale} />;
}
