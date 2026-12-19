import { HardDriveDownload, ServerCog, UserCheck } from "lucide-react";
import { GridSection } from "@/components/grid";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";

const GUARANTEES = [
  {
    no: "G-01",
    Icon: UserCheck,
    title: "Müşteri Onay Kilidi",
    text: "Teknik sorumlunuz onaylamadan hiçbir çeviri veya AI yanıtı yayına alınmaz.",
    spec: [
      ["ÇEVİRİ", "Onaylı sürüm yayında"],
      ["AI YANITI", "Yalnızca onaylı kılavuzdan"],
      ["DEĞİŞİKLİK", "REV kaydı + onaylayan"],
    ],
  },
  {
    no: "G-02",
    Icon: HardDriveDownload,
    title: "10 Yıl Güvencesi & Veri Taşınabilirliği",
    text: "Kendi alt alan adınız (qr.firmaniz.com) kullanılır. Dilediğiniz an tüm çok dilli kılavuzları tek tıkla statik HTML + PDF paketi olarak kendi sunucunuza alırsınız.",
    spec: [
      ["ALAN ADI", "qr.firmaniz.com"],
      ["DIŞA AKTARIM", "Statik HTML + PDF"],
      ["BAĞIMLILIK", "Yok · QR sizde kalır"],
    ],
  },
  {
    no: "G-03",
    Icon: ServerCog,
    title: "AB Sunucu & Anonim Kullanım",
    text: "Son kullanıcıdan ad veya telefon istenmez. KVKK ve GDPR uyumlu Avrupa sunucularında barındırılır.",
    spec: [
      ["BARINDIRMA", "AB veri merkezi"],
      ["SON KULLANICI", "Kayıt / form yok"],
      ["MEVZUAT", "KVKK · GDPR"],
    ],
  },
] as const;

export function Trust() {
  return (
    <GridSection index="04" label="GÜVEN & MÜHENDİSLİK GARANTİLERİ">
      <div className="px-5 pt-16 pb-10 md:px-8 md:pt-24">
        <Reveal>
          <h2 className="max-w-[24ch] text-[32px] sm:text-[40px] lg:text-[46px]">
            Kontrol sizde kalır. <span className="text-fg-muted">Veri de, QR da, alan adı da.</span>
          </h2>
        </Reveal>
      </div>

      <ul className="grid border-t border-line lg:grid-cols-3">
        {GUARANTEES.map((g, i) => (
          <Reveal
            as="li"
            key={g.no}
            delay={i * 0.06}
            className={cn(
              "flex flex-col bg-surface",
              i < 2 && "border-line max-lg:border-b lg:border-r",
            )}
          >
            <div className="flex-1 px-5 pt-7 pb-8 md:px-8">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-md border border-line text-fg">
                  <g.Icon className="size-5" strokeWidth={1.5} />
                </span>
                <span className="label-mono text-fg-muted">{g.no}</span>
              </div>
              <h3 className="mt-6 text-[21px] md:text-[23px]">{g.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{g.text}</p>
            </div>
            <dl className="border-t border-line">
              {g.spec.map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between gap-4 border-b border-line px-5 py-2.5 last:border-b-0 md:px-8"
                >
                  <dt className="label-mono text-[10px] text-fg-muted">{k}</dt>
                  <dd className="text-right font-mono text-[12px] text-fg">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ))}
      </ul>
    </GridSection>
  );
}
