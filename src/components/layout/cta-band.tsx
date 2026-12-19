import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { ButtonLink } from "@/components/ui/button";
import { DEMO_MESSAGE, whatsappLink } from "@/lib/site";
import { Container } from "./container";

export function CtaBand({
  title = "Kendi ürününüzle hazırlanmış bir demo görün",
  text = "Kılavuz PDF'inizi veya ürün fotoğrafınızı paylaşın; logonuz ve ürününüzle çalışan bir demo hazırlayıp test linkini iletelim.",
  whatsappMessage = DEMO_MESSAGE,
}: {
  title?: string;
  text?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="bg-ink text-white">
      <Container className="grid gap-8 py-14 md:py-20 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h2 className="text-[26px] sm:text-[32px]">{title}</h2>
          <p className="mt-4 max-w-[40rem] text-[17px] leading-relaxed text-white/70">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <ButtonLink href="/iletisim" variant="light" size="lg">
            Demo Talep Edin
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </ButtonLink>
          <ButtonLink
            href={whatsappLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary-dark"
            size="lg"
          >
            <WhatsAppIcon />
            WhatsApp ile Gönderin
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
