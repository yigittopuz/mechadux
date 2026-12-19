import { ArrowRight, CheckCheck, FileUp, PenTool, Smartphone } from "lucide-react";
import { CornerMarks } from "@/components/grid";
import { QrGlyph } from "@/components/hero/simulator/qr-glyph";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { ButtonLink } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";

const STEPS = [
  { no: "01", Icon: FileUp, title: "Gönderin", text: "Kılavuz PDF'i, ürün fotoğrafı veya CAD dosyası." },
  { no: "02", Icon: PenTool, title: "Hazırlayalım", text: "Logonuz, ürününüz ve dilleriniz ile çalışan demo." },
  { no: "03", Icon: Smartphone, title: "Test edin", text: "Test linkini kendi telefonunuzda, sahada açın." },
] as const;

const DEMO_MSG =
  "Merhaba, kılavuz PDF'imizi / ürün fotoğrafımızı gönderiyorum. Kendi logomuzla Mechadux QR demosu hazırlar mısınız?";
const PARTNER_MSG =
  "Merhaba, CE belgelendirme / makine emniyeti danışmanıyız. Mechadux Çözüm Ortaklığı Programı hakkında bilgi almak istiyoruz.";

export function Closing() {
  return (
    <section id="demo" className="relative bg-canvas">
      <div className="h-px bg-line" aria-hidden />
      <div className="relative mx-auto max-w-[1240px] border-x border-line px-3 py-16 md:px-8 md:py-24">
        <CornerMarks corners={["tl", "tr"]} />
        <Reveal>
          <div className="relative grid overflow-hidden rounded-md border border-ink bg-ink text-white lg:grid-cols-12">
            {/* sol */}
            <div className="min-w-0 px-5 py-10 md:px-10 md:py-14 lg:col-span-7">
              <p className="label-mono text-accent-bright">KENDİ ÜRÜNÜNÜZLE DEMO</p>
              <h2 className="mt-5 text-[30px] text-white sm:text-[38px] lg:text-[44px]">
                Kılavuz PDF&apos;inizi veya ürün fotoğrafınızı WhatsApp&apos;tan gönderin.{" "}
                <span className="text-white/50">
                  Kendi logonuzla çalışan Mechadux QR demonuzu hazırlayıp test linkini iletelim.
                </span>
              </h2>

              <ol className="mt-10 grid gap-px overflow-hidden rounded-md border border-ink-line bg-ink-line sm:grid-cols-3">
                {STEPS.map((s) => (
                  <li key={s.no} className="bg-ink-card p-4">
                    <div className="flex items-center justify-between text-white/55">
                      <s.Icon className="size-4" strokeWidth={1.5} />
                      <span className="label-mono text-[10px]">{s.no}</span>
                    </div>
                    <p className="mt-4 font-display text-[16px] font-semibold tracking-[-0.015em]">{s.title}</p>
                    <p className="mt-1 text-[13px] leading-snug text-white/55">{s.text}</p>
                  </li>
                ))}
              </ol>

              <ButtonLink
                href={whatsappLink(DEMO_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                className="mt-10 w-full sm:w-auto"
              >
                <WhatsAppIcon />
                <span className="sm:hidden">WhatsApp&apos;tan Gönderin</span>
                <span className="hidden sm:inline">WhatsApp&apos;tan Gönderin, Demonuzu Alın</span>
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </ButtonLink>
            </div>

            {/* sağ: teslim edilen test linki */}
            <div className="flex min-w-0 items-center justify-center border-t border-ink-line bg-ink-card/60 px-5 py-10 md:px-10 lg:col-span-5 lg:border-t-0 lg:border-l">
              <div className="w-full max-w-[348px] space-y-2.5">
                <p className="label-mono text-center text-[9.5px] text-white/50">MESAJ · BUGÜN</p>
                <div className="ml-auto w-[82%] rounded-md rounded-br-[2px] bg-white/10 px-3 py-2 text-[13px] leading-snug">
                  K-420 kılavuzumuz ekte. Logo da ekte.
                  <span className="label-mono mt-1 block text-right text-[9px] text-white/50">FİRMANIZ</span>
                </div>
                <div className="w-[90%] rounded-md rounded-bl-[2px] border border-ink-line bg-ink px-3 py-3">
                  <p className="text-[13px] leading-snug text-white/85">Demonuz hazır. QR&apos;ı telefonla okutun:</p>
                  <div className="mt-3 flex items-center gap-3 rounded-[4px] border border-ink-line p-2">
                    <span className="grid size-12 shrink-0 place-items-center rounded-[3px] bg-white">
                      <QrGlyph className="size-9 text-ink" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-mono text-[11.5px] text-accent-bright">
                        qr.mechadux.com/demo/firmaniz
                      </span>
                      <span className="label-mono mt-0.5 block text-[9px] text-white/50">
                        KILAVUZ · AI · 3D/AR
                      </span>
                    </span>
                  </div>
                  <span className="label-mono mt-2 flex items-center justify-end gap-1 text-[9px] text-white/50">
                    MECHADUX <CheckCheck className="size-3 text-accent-bright" strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* CE danışmanı şeridi */}
      <div className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-4 border-x border-line px-5 py-6 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[78ch] text-[14.5px] leading-relaxed text-fg-muted">
            <span className="label-mono mr-2 text-accent">ÇÖZÜM ORTAKLIĞI</span>
            <span className="font-semibold text-fg">CE Belgelendirme veya Makine Emniyeti Danışmanı mısınız?</span>{" "}
            Müşterilerinize 2023/1230 uyumlu dijital kılavuz sunun — Mechadux Çözüm Ortaklığı Programı.
          </p>
          <ButtonLink
            href={whatsappLink(PARTNER_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="sm"
            className="shrink-0 self-start md:self-auto"
          >
            Programı İncele
            <ArrowRight className="size-3.5" strokeWidth={1.5} />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
