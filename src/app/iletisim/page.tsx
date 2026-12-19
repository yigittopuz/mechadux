import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm, ContactFormWithParams } from "@/components/contact/contact-form";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/layout/page-header";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { ButtonLink } from "@/components/ui/button";
import { COMPANY, DEMO_MESSAGE, isPlaceholder, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "İletişim ve Demo Talebi",
  description: "Mechadux demo talebi, teklif ve genel sorularınız için iletişim formu, WhatsApp ve telefon.",
  alternates: { canonical: "/iletisim" },
};

export default function ContactPage() {
  const contacts = [
    { Icon: Phone, label: "Telefon", value: COMPANY.phone, href: `tel:${COMPANY.phone.replace(/\s/g, "")}` },
    { Icon: Mail, label: "E-posta", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { Icon: MapPin, label: "Adres", value: COMPANY.address },
    { Icon: Clock, label: "Çalışma saatleri", value: COMPANY.hours },
  ];

  return (
    <div className="bg-canvas">
      <Container className="py-10 md:py-16">
        <Breadcrumb items={[{ label: "İletişim" }]} />
        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">İletişim</p>
            <h1 className="mt-3 text-[32px] sm:text-[40px]">Demo ve teklif talebi</h1>
            <p className="mt-5 text-[17px] leading-relaxed text-fg-muted">
              Formu doldurun; ekibimiz bir iş günü içinde dönüş yapsın. Kılavuz PDF&apos;inizi veya ürün fotoğrafınızı
              paylaşırsanız, ilk görüşmede kendi ürününüzle hazırlanmış bir demo gösteririz.
            </p>

            <div className="mt-8 rounded-lg border border-line bg-surface p-6">
              <p className="text-[15px] font-semibold text-fg">Dosya göndermek daha hızlı</p>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-fg-muted">
                Kılavuzunuzu WhatsApp üzerinden doğrudan iletebilirsiniz.
              </p>
              <ButtonLink
                href={whatsappLink(DEMO_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="mt-4"
              >
                <WhatsAppIcon />
                WhatsApp ile gönderin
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
            <Suspense fallback={<ContactForm />}>
              <ContactFormWithParams />
            </Suspense>
          </div>
        </div>
      </Container>
    </div>
  );
}
