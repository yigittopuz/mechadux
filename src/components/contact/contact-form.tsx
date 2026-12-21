"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { getLegalDocByKey, legalHref } from "@/content/legal";
import { getPackage, getPackages } from "@/content/packages";
import { getSectors } from "@/content/sectors";
import { PACKAGE_PARAM, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { submitContact, type ContactField, type ContactState } from "@/lib/contact-action";

const T = {
  tr: {
    optional: "(isteğe bağlı)",
    successTitle: "Talebiniz alındı",
    successText:
      "Ekibimiz bir iş günü içinde sizinle iletişime geçecek. Kılavuz PDF'inizi veya ürün fotoğraflarınızı bu arada WhatsApp üzerinden de iletebilirsiniz.",
    name: "Ad soyad",
    company: "Firma",
    email: "Kurumsal e-posta",
    phone: "Telefon",
    sector: "Sektör",
    choose: "Seçin",
    other: "Diğer",
    package: "İlgilendiğiniz paket",
    undecided: "Henüz karar vermedim",
    message: "Mesajınız",
    placeholder: "Ürün sayısı, hedef pazarlar, mevcut kılavuz formatı gibi bilgiler süreci hızlandırır.",
    website: "Web sitesi",
    consentBefore: "Kişisel verilerimin talebimin yanıtlanması amacıyla işlenmesine ilişkin ",
    consentLink: "KVKK Aydınlatma Metni",
    consentAfter: "'ni okudum.",
    sending: "Gönderiliyor…",
    submit: "Talebi gönderin",
  },
  en: {
    optional: "(optional)",
    successTitle: "Your request has been received",
    successText:
      "Our team will contact you within one business day. In the meantime, you can also send your manual PDF or product photos via WhatsApp.",
    name: "Full name",
    company: "Company",
    email: "Business email",
    phone: "Phone",
    sector: "Industry",
    choose: "Select",
    other: "Other",
    package: "Package of interest",
    undecided: "Not decided yet",
    message: "Your message",
    placeholder: "Details such as number of products, target markets and current manual format help speed things up.",
    website: "Website",
    consentBefore: "I have read the ",
    consentLink: "Personal Data Protection Notice",
    consentAfter: " on the processing of my personal data to respond to my request.",
    sending: "Sending…",
    submit: "Send request",
  },
  // TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
  de: {
    optional: "(optional)",
    successTitle: "Ihre Anfrage ist eingegangen",
    successText:
      "Unser Team meldet sich innerhalb eines Werktags bei Ihnen. Ihre Anleitung als PDF oder Produktfotos können Sie uns in der Zwischenzeit auch per WhatsApp senden.",
    name: "Vor- und Nachname",
    company: "Firma",
    email: "Geschäftliche E-Mail-Adresse",
    phone: "Telefon",
    sector: "Branche",
    choose: "Bitte wählen",
    other: "Sonstige",
    package: "Gewünschtes Paket",
    undecided: "Noch nicht entschieden",
    message: "Ihre Nachricht",
    placeholder: "Angaben wie Anzahl der Produkte, Zielmärkte und aktuelles Format der Anleitung beschleunigen den Ablauf.",
    website: "Website",
    consentBefore: "Ich habe den ",
    consentLink: "Datenschutz­hinweis",
    consentAfter: " zur Verarbeitung meiner personenbezogenen Daten für die Beantwortung meiner Anfrage gelesen.",
    sending: "Wird gesendet…",
    submit: "Anfrage senden",
  },
  fr: {
    optional: "(facultatif)",
    successTitle: "Votre demande a bien été reçue",
    successText:
      "Notre équipe vous contactera sous un jour ouvré. En attendant, vous pouvez aussi nous envoyer votre notice en PDF ou des photos du produit par WhatsApp.",
    name: "Nom et prénom",
    company: "Entreprise",
    email: "E-mail professionnel",
    phone: "Téléphone",
    sector: "Secteur",
    choose: "Sélectionner",
    other: "Autre",
    package: "Offre qui vous intéresse",
    undecided: "Pas encore décidé",
    message: "Votre message",
    placeholder: "Des informations comme le nombre de produits, les marchés cibles et le format actuel de vos notices accélèrent le traitement.",
    website: "Site web",
    consentBefore: "J’ai lu la ",
    consentLink: "notice d’information sur la protection des données personnelles",
    consentAfter: " relative au traitement de mes données personnelles pour répondre à ma demande.",
    sending: "Envoi en cours…",
    submit: "Envoyer la demande",
  },
  it: {
    optional: "(facoltativo)",
    successTitle: "Abbiamo ricevuto la vostra richiesta",
    successText:
      "Il nostro team vi contatterà entro un giorno lavorativo. Nel frattempo potete inviarci il manuale in PDF o le foto del prodotto anche via WhatsApp.",
    name: "Nome e cognome",
    company: "Azienda",
    email: "E-mail aziendale",
    phone: "Telefono",
    sector: "Settore",
    choose: "Selezionate",
    other: "Altro",
    package: "Pacchetto di interesse",
    undecided: "Non ho ancora deciso",
    message: "Il vostro messaggio",
    placeholder: "Informazioni come numero di prodotti, mercati di destinazione e formato attuale del manuale velocizzano il processo.",
    website: "Sito web",
    consentBefore: "Ho letto l’",
    consentLink: "informativa sulla protezione dei dati personali",
    consentAfter: " relativa al trattamento dei miei dati personali per rispondere alla mia richiesta.",
    sending: "Invio in corso…",
    submit: "Inviate la richiesta",
  },
  es: {
    optional: "(opcional)",
    successTitle: "Hemos recibido su solicitud",
    successText:
      "Nuestro equipo se pondrá en contacto con usted en un día laborable. Mientras tanto, también puede enviarnos el manual en PDF o fotos del producto por WhatsApp.",
    name: "Nombre y apellidos",
    company: "Empresa",
    email: "Correo electrónico corporativo",
    phone: "Teléfono",
    sector: "Sector",
    choose: "Seleccione",
    other: "Otro",
    package: "Paquete de interés",
    undecided: "Aún no lo he decidido",
    message: "Su mensaje",
    placeholder: "Datos como el número de productos, los mercados de destino y el formato actual del manual agilizan el proceso.",
    website: "Sitio web",
    consentBefore: "He leído el ",
    consentLink: "aviso de protección de datos personales",
    consentAfter: " sobre el tratamiento de mis datos personales para responder a mi solicitud.",
    sending: "Enviando…",
    submit: "Enviar solicitud",
  },
} satisfies Record<Locale, Record<string, string>>;

const input =
  "mt-1.5 block w-full rounded-[5px] border border-line bg-surface px-3.5 py-2.5 text-[15.5px] text-fg outline-none transition-colors duration-200 placeholder:text-fg-muted/60 focus:border-accent focus-visible:outline-none aria-[invalid=true]:border-danger";

function Field({
  id,
  label,
  optional,
  error,
  children,
  className,
}: {
  id: ContactField;
  label: string;
  optional?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[14.5px] font-medium text-fg">
        {label}
        {optional && <span className="font-normal text-fg-muted"> {optional}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[13.5px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ locale: l, defaultPackage }: { locale: Locale; defaultPackage?: string }) {
  const t = T[l];
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, { status: "idle" });
  const e = state.errors ?? {};
  const v = state.values ?? {};
  const aria = (k: ContactField) =>
    e[k] ? { "aria-invalid": true as const, "aria-describedby": `${k}-error` } : {};

  // Hata dönünce ilk hatalı alana odaklan; başarıda onay kartını görünür yap
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.status === "success") {
      doneRef.current?.focus();
      return;
    }
    const firstInvalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    firstInvalid?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-lg border border-line bg-surface p-8 outline-none">
        <CircleCheck className="size-7 text-ok" strokeWidth={1.5} />
        <h2 className="mt-5 text-[24px]">{t.successTitle}</h2>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          {t.successText}
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} action={action} noValidate className="rounded-lg border border-line bg-surface p-6 md:p-8">
      <input type="hidden" name="locale" value={l} />
      {state.status === "error" && state.message && (
        <p role="alert" className="mb-6 flex gap-3 rounded-md border border-danger/25 bg-danger/[0.05] p-4 text-[14.5px] text-[#b91c1c]">
          <CircleAlert className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
          {state.message}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label={t.name} error={e.name}>
          <input id="name" name="name" autoComplete="name" defaultValue={v.name} className={input} aria-required {...aria("name")} />
        </Field>
        <Field id="company" label={t.company} error={e.company}>
          <input id="company" name="company" autoComplete="organization" defaultValue={v.company} className={input} aria-required {...aria("company")} />
        </Field>
        <Field id="email" label={t.email} error={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} className={input} aria-required {...aria("email")} />
        </Field>
        <Field id="phone" label={t.phone} optional={t.optional}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} className={input} />
        </Field>
        <Field id="sector" label={t.sector} optional={t.optional}>
          <select id="sector" name="sector" defaultValue={v.sector ?? ""} className={input}>
            <option value="">{t.choose}</option>
            {getSectors(l).map((s) => (
              <option key={s.key} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value={t.other}>{t.other}</option>
          </select>
        </Field>
        <Field id="package" label={t.package} optional={t.optional}>
          <select id="package" name="package" defaultValue={v.package ?? defaultPackage ?? ""} className={input}>
            <option value="">{t.undecided}</option>
            {getPackages(l).map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
        <Field id="message" label={t.message} optional={t.optional} className="sm:col-span-2">
          <textarea
            id="message"
            name="message"
            rows={5}
            defaultValue={v.message}
            placeholder={t.placeholder}
            className={cn(input, "resize-y")}
          />
        </Field>
      </div>

      {/* Bot tuzağı */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="website">{t.website}</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6">
        <label className="flex gap-3 text-[14.5px] leading-relaxed text-fg-muted">
          <input
            type="checkbox"
            name="consent"
            aria-required
            className="mt-1 size-4 shrink-0 accent-accent"
            {...(e.consent ? { "aria-invalid": true, "aria-describedby": "consent-error" } : {})}
          />
          <span>
            {t.consentBefore}
            <Link href={legalHref(l, getLegalDocByKey(l, "kvkk").slug)} className="text-accent underline underline-offset-2">
              {t.consentLink}
            </Link>
            {t.consentAfter}
          </span>
        </label>
        {e.consent && (
          <p id="consent-error" className="mt-1.5 text-[13.5px] text-danger">
            {e.consent}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={pending} className="mt-7 w-full sm:w-auto">
        {pending ? t.sending : t.submit}
      </Button>
    </form>
  );
}

/** ?paket=... (dile göre PACKAGE_PARAM: package, offre, pacchetto, paquete) sorgu parametresiyle paket ön seçimi (Suspense içinde kullanılır). */
export function ContactFormWithParams({ locale }: { locale: Locale }) {
  const id = useSearchParams().get(PACKAGE_PARAM[locale]);
  return <ContactForm locale={locale} defaultPackage={id && getPackage(locale, id) ? id : undefined} />;
}
