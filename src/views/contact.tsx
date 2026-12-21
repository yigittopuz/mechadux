import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm, ContactFormWithParams } from "@/components/contact/contact-form";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/layout/page-header";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { ButtonLink } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { UI } from "@/i18n/ui";
import { COMPANY, DEMO_MESSAGE, isPlaceholder, whatsappLink } from "@/lib/site";

const T = {
  tr: {
    title: "İletişim ve Demo Talebi",
    description: "Mechadux demo talebi, teklif ve genel sorularınız için iletişim formu, WhatsApp ve telefon.",
    hours: "Çalışma saatleri",
    h1: "Demo ve teklif talebi",
    lead: "Formu doldurun; ekibimiz bir iş günü içinde dönüş yapsın. Kılavuz PDF'inizi veya ürün fotoğrafınızı paylaşırsanız, ilk görüşmede kendi ürününüzle hazırlanmış bir demo gösteririz.",
    fileTitle: "Dosya göndermek daha hızlı",
    fileText: "Kılavuzunuzu WhatsApp üzerinden doğrudan iletebilirsiniz.",
    fileButton: "WhatsApp ile gönderin",
  },
  en: {
    title: "Contact and Demo Request",
    description: "Contact form, WhatsApp and phone for Mechadux demo requests, quotes and general questions.",
    hours: "Working hours",
    h1: "Request a demo or quote",
    lead: "Fill in the form and our team will get back to you within one business day. If you share your manual PDF or a product photo, we will show you a demo built with your own product in our first meeting.",
    fileTitle: "Sending a file is faster",
    fileText: "You can send your manual directly via WhatsApp.",
    fileButton: "Send via WhatsApp",
  },
  // TODO: DE/FR/IT/ES metinleri anadil kontrolünden geçirilecek.
  de: {
    title: "Kontakt und Demo-Anfrage",
    description: "Kontaktformular, WhatsApp und Telefon für Demo-Anfragen, Angebote und allgemeine Fragen zu Mechadux.",
    hours: "Geschäfts­zeiten",
    h1: "Demo oder Angebot anfragen",
    lead: "Füllen Sie das Formular aus; unser Team meldet sich innerhalb eines Werktags. Wenn Sie uns Ihre Anleitung als PDF oder ein Produktfoto senden, zeigen wir Ihnen im ersten Termin eine Demo mit Ihrem eigenen Produkt.",
    fileTitle: "Dateien senden geht schneller",
    fileText: "Sie können Ihre Anleitung direkt per WhatsApp senden.",
    fileButton: "Per WhatsApp senden",
  },
  fr: {
    title: "Contact et demande de démonstration",
    description: "Formulaire de contact, WhatsApp et téléphone pour vos demandes de démonstration, de devis et vos questions sur Mechadux.",
    hours: "Horaires",
    h1: "Demander une démonstration ou un devis",
    lead: "Remplissez le formulaire : notre équipe vous répond sous un jour ouvré. Si vous nous transmettez votre notice en PDF ou une photo du produit, nous vous présenterons dès le premier rendez-vous une démonstration réalisée avec votre propre produit.",
    fileTitle: "Envoyer un fichier, c’est plus rapide",
    fileText: "Vous pouvez nous envoyer votre notice directement par WhatsApp.",
    fileButton: "Envoyer par WhatsApp",
  },
  it: {
    title: "Contatti e richiesta demo",
    description: "Modulo di contatto, WhatsApp e telefono per richieste di demo, preventivi e domande generali su Mechadux.",
    hours: "Orari di lavoro",
    h1: "Richiedete una demo o un preventivo",
    lead: "Compilate il modulo: il nostro team vi ricontatterà entro un giorno lavorativo. Se ci inviate il manuale in PDF o una foto del prodotto, al primo incontro vi mostreremo una demo realizzata con il vostro prodotto.",
    fileTitle: "Inviare un file è più rapido",
    fileText: "Potete inviarci il manuale direttamente via WhatsApp.",
    fileButton: "Inviate via WhatsApp",
  },
  es: {
    title: "Contacto y solicitud de demostración",
    description: "Formulario de contacto, WhatsApp y teléfono para solicitudes de demostración, presupuestos y consultas generales sobre Mechadux.",
    hours: "Horario de atención",
    h1: "Solicite una demostración o un presupuesto",
    lead: "Rellene el formulario y nuestro equipo le responderá en un día laborable. Si nos envía el manual en PDF o una foto del producto, en la primera reunión le mostraremos una demostración hecha con su propio producto.",
    fileTitle: "Enviar un archivo es más rápido",
    fileText: "Puede enviarnos el manual directamente por WhatsApp.",
    fileButton: "Enviar por WhatsApp",
  },
} satisfies Record<Locale, Record<string, string>>;

export const contactMetadata = (l: Locale): Metadata =>
  pageMetadata(l, "contact", { title: T[l].title, description: T[l].description });

export function ContactView({ locale: l }: { locale: Locale }) {
  const t = T[l];
  const ui = UI[l];
  const contacts = [
    { Icon: Phone, label: ui.phone, value: COMPANY.phone, href: `tel:${COMPANY.phone.replace(/\s/g, "")}` },
    { Icon: Mail, label: ui.email, value: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { Icon: MapPin, label: ui.address, value: COMPANY.address },
    { Icon: Clock, label: t.hours, value: COMPANY.hours[l] },
  ];

  return (
    <div className="bg-canvas">
      <Container className="py-10 md:py-16">
        <Breadcrumb locale={l} items={[{ label: ui.contact }]} />
        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">{ui.contact}</p>
            <h1 className="mt-3 text-[32px] sm:text-[40px]">{t.h1}</h1>
            <p className="mt-5 text-[17px] leading-relaxed text-fg-muted">
              {t.lead}
            </p>

            <div className="mt-8 rounded-lg border border-line bg-surface p-6">
              <p className="text-[15px] font-semibold text-fg">{t.fileTitle}</p>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-fg-muted">
                {t.fileText}
              </p>
              <ButtonLink
                href={whatsappLink(DEMO_MESSAGE[l])}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="mt-4"
              >
                <WhatsAppIcon />
                {t.fileButton}
              </ButtonLink>
            </div>

            <dl className="mt-8 space-y-5">
              {contacts.map((c) => (
                <div key={c.label} className="flex gap-4">
                  <c.Icon className="mt-0.5 size-5 shrink-0 text-fg-muted" strokeWidth={1.5} />
                  <div>
                    <dt className="text-[13.5px] text-fg-muted">{c.label}</dt>
                    <dd className="mt-0.5 text-[15.5px] text-fg">
                      {c.href && !isPlaceholder(c.value) ? (
                        <a href={c.href} className="hover:text-accent">
                          {c.value}
                        </a>
                      ) : (
                        c.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative lg:col-span-7">
            <Suspense fallback={<ContactForm locale={l} />}>
              <ContactFormWithParams locale={l} />
            </Suspense>
          </div>
        </div>
      </Container>
    </div>
  );
}
