import { ArrowRight, Clock3 } from "lucide-react";
import { CornerMarks } from "@/components/grid";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { ButtonLink } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";
import { Simulator } from "./simulator/simulator";
import { HeroReveal } from "./hero-reveal";

const SPECS = [
  { k: "10 YIL", v: "Kalıcı URL & erişim garantisi" },
  { k: "4+ DİL", v: "Telefon diline göre otomatik açılış" },
  { k: "0 UYGULAMA", v: "Kamera ile tara, tarayıcıda aç" },
  { k: "SAYFA ATIFLI", v: "Kılavuz kaynaklı AI yanıtları" },
] as const;

export function Hero() {
  return (
    <section id="top" className="relative bg-canvas">
      <div className="relative mx-auto grid max-w-[1240px] border-x border-line lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)]">
        <CornerMarks corners={["bl", "br"]} />

        {/* Sol: metin */}
        <div className="flex flex-col justify-between border-line lg:border-r">
          <HeroReveal className="px-5 pt-12 pb-10 md:px-8 md:pt-20 lg:pt-24 lg:pr-12">
            <p className="label-mono inline-flex items-center gap-2 rounded-md border border-line bg-surface px-2.5 py-1.5 text-fg">
              <span className="size-1.5 rounded-full bg-ok" aria-hidden />
              EU 2023/1230 UYUMLU DİJİTAL ÜRÜN PASAPORTU
            </p>

            <h1 className="mt-7 text-[38px] sm:text-[48px] lg:text-[54px] xl:text-[60px]">
              Tek Kalıcı QR Kod.{" "}
              <span className="text-fg-muted">
                2027 AB Uyumlu Kılavuz, 7/24 AI Teknik Servis ve 3D/WebAR.
              </span>
            </h1>

            <p className="mt-6 max-w-[34rem] text-[16px] leading-relaxed text-fg-muted md:text-[17px]">
              Fiziksel ürünün üzerine basılan tek bir QR kod ile uygulama indirmeden çok dilli
              kılavuz, sayfa kaynaklı AI arıza desteği ve 1:1 WebAR deneyimi sunun.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="#hero-sim" size="lg">
                Canlı Ürünü İncele
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </ButtonLink>
              <ButtonLink
                href={whatsappLink(
                  "Merhaba, kendi makinemizle 10 dakikalık Mechadux demosu almak istiyoruz.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                <Clock3 className="size-4" strokeWidth={1.5} />
                10 Dakikada Kendi Makinenle Demo Al
              </ButtonLink>
            </div>

            <p className="label-mono mt-5 flex items-center gap-2 text-fg-muted">
              <WhatsAppIcon className="size-3.5" />
              PDF veya ürün fotoğrafı yeter · Kurulum gerekmez
            </p>
          </HeroReveal>

          {/* Teknik özellik şeridi */}
          <dl className="grid grid-cols-2 border-t border-line xl:grid-cols-4">
            {SPECS.map((s, i) => (
              <div
                key={s.k}
                className={[
                  "border-line px-5 py-5 md:px-8 xl:px-6",
                  i % 2 === 0 ? "border-r" : "",
                  i < 2 ? "border-b xl:border-b-0" : "",
                  i === 1 ? "xl:border-r" : "",
                  i === 2 ? "xl:border-r" : "",
                ].join(" ")}
              >
                <dt className="font-display text-[19px] font-semibold tracking-[-0.02em] text-fg">
                  {s.k}
                </dt>
                <dd className="mt-1 text-[13px] leading-snug text-fg-muted">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Sağ: simülatör */}
        <div
          id="hero-sim"
          className="relative scroll-mt-24 border-t border-line lg:border-t-0"
        >
          <Simulator />
        </div>
      </div>
      <div className="h-px bg-line" aria-hidden />
    </section>
  );
}
