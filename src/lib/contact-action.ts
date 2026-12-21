"use server";

/**
 * İletişim formu gönderimi.
 * CONTACT_WEBHOOK_URL ortam değişkeni tanımlıysa form verisi JSON olarak oraya POST edilir
 * (ör. e-posta servisi, CRM, Make/Zapier, Slack). Tanımlı değilse ziyaretçiye alternatif kanallar gösterilir.
 * TODO: Yayın öncesi CONTACT_WEBHOOK_URL tanımlanmalı.
 */

import { DEFAULT_LOCALE, isLocale, type Locale } from "@/i18n/config";

export type ContactField = "name" | "company" | "email" | "phone" | "sector" | "package" | "message" | "consent";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: Partial<Record<ContactField, string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MSG = {
  tr: {
    name: "Ad soyad girin.",
    company: "Firma adını girin.",
    email: "Geçerli bir e-posta adresi girin.",
    consent: "Devam etmek için aydınlatma metnini onaylayın.",
    check: "Lütfen işaretli alanları kontrol edin.",
    offline: "Form şu anda çevrim dışı. Lütfen WhatsApp üzerinden veya telefonla bize ulaşın.",
    failed: "Mesajınız iletilemedi. Lütfen birkaç dakika sonra tekrar deneyin veya WhatsApp üzerinden yazın.",
  },
  en: {
    name: "Enter your full name.",
    company: "Enter your company name.",
    email: "Enter a valid email address.",
    consent: "Please confirm that you have read the data protection notice to continue.",
    check: "Please check the highlighted fields.",
    offline: "The form is currently offline. Please contact us via WhatsApp or by phone.",
    failed: "Your message could not be sent. Please try again in a few minutes or message us on WhatsApp.",
  },
  // TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
  de: {
    name: "Bitte geben Sie Ihren Vor- und Nachnamen ein.",
    company: "Bitte geben Sie Ihren Firmennamen ein.",
    email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    consent: "Bitte bestätigen Sie, dass Sie den Datenschutz­hinweis gelesen haben.",
    check: "Bitte prüfen Sie die markierten Felder.",
    offline: "Das Formular ist derzeit nicht verfügbar. Bitte kontaktieren Sie uns per WhatsApp oder telefonisch.",
    failed: "Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es in einigen Minuten erneut oder schreiben Sie uns per WhatsApp.",
  },
  fr: {
    name: "Saisissez vos nom et prénom.",
    company: "Saisissez le nom de votre entreprise.",
    email: "Saisissez une adresse e-mail valide.",
    consent: "Pour continuer, veuillez confirmer avoir lu la notice d’information sur la protection des données.",
    check: "Veuillez vérifier les champs signalés.",
    offline: "Le formulaire est actuellement indisponible. Veuillez nous contacter par WhatsApp ou par téléphone.",
    failed: "Votre message n’a pas pu être envoyé. Veuillez réessayer dans quelques minutes ou nous écrire sur WhatsApp.",
  },
  it: {
    name: "Inserite nome e cognome.",
    company: "Inserite il nome dell’azienda.",
    email: "Inserite un indirizzo e-mail valido.",
    consent: "Per continuare, confermate di aver letto l’informativa sulla protezione dei dati.",
    check: "Controllate i campi evidenziati.",
    offline: "Il modulo non è al momento disponibile. Vi preghiamo di contattarci via WhatsApp o per telefono.",
    failed: "Non è stato possibile inviare il messaggio. Riprovate tra qualche minuto o scriveteci su WhatsApp.",
  },
  es: {
    name: "Introduzca su nombre y apellidos.",
    company: "Introduzca el nombre de su empresa.",
    email: "Introduzca una dirección de correo electrónico válida.",
    consent: "Para continuar, confirme que ha leído el aviso de protección de datos.",
    check: "Revise los campos señalados.",
    offline: "El formulario no está disponible en este momento. Contáctenos por WhatsApp o por teléfono.",
    failed: "No se ha podido enviar su mensaje. Inténtelo de nuevo en unos minutos o escríbanos por WhatsApp.",
  },
} satisfies Record<Locale, Record<string, string>>;

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const get = (k: ContactField) => String(formData.get(k) ?? "").trim().slice(0, 2000);
  const values = {
    name: get("name"),
    company: get("company"),
    email: get("email"),
    phone: get("phone"),
    sector: get("sector"),
    package: get("package"),
    message: get("message"),
  };

  const rawLocale = formData.get("locale");
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const m = MSG[locale];

  // Bot tuzağı: görünmez alan doluysa sessizce başarılı say
  if (String(formData.get("website") ?? "") !== "") return { status: "success" };

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = m.name;
  if (values.company.length < 2) errors.company = m.company;
  if (!EMAIL_RE.test(values.email)) errors.email = m.email;
  if (formData.get("consent") !== "on") errors.consent = m.consent;

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: m.check, errors, values };
  }

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    return {
      status: "error",
      message: m.offline,
      values,
    };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, source: `mechadux.com (${locale})`, locale, at: new Date().toISOString() }),
      // Webhook yanıt vermezse ziyaretçi sonsuza dek beklemesin
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return {
      status: "error",
      message: m.failed,
      values,
    };
  }

  return { status: "success" };
}
