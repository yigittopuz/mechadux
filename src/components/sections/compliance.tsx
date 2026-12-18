import { Check, X } from "lucide-react";
import { GridSection } from "@/components/grid";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";

/*
 * 20 Ocak 2027 — Yönetmelik & Saha Gerçeği karşılaştırması (light zemin).
 * Not: Mevzuat ifadeleri özet niteliğindedir; yayın öncesi CE danışmanıyla teyit edilmeli.
 */

const REQUIREMENTS = [
  {
    code: "R-01",
    title: "Dijital talimat kabul",
    text: "Kullanım talimatı dijital formatta verilebilir; indirilebilir ve yazdırılabilir olmalı.",
  },
  {
    code: "R-02",
    title: "Ürün ömrü + en az 10 yıl",
    text: "Dijital talimat, makinenin beklenen ömrü boyunca ve piyasaya arzdan sonra en az 10 yıl erişilebilir kalmalı.",
  },
  {
    code: "R-03",
    title: "Talep halinde basılı kopya",
    text: "Kullanıcı satın alma sırasında isterse talimat kâğıt olarak ücretsiz sağlanmalı.",
  },
] as const;

const ROWS = [
  {
    k: "Erişim",
    paper: "Sahada kaybolur; yağ, toz ve nem ile okunmaz hale gelir.",
    mx: "10 yıl kesintisiz erişim garantisi: aynı QR, aynı adres.",
  },
  {
    k: "QR / URL",
    paper: "Kurumsal site yenilenince PDF linki kırılır, basılı QR ölü sayfaya gider.",
    mx: "qr.mechadux.com kalıcı adres; siteniz değişse de etiketteki QR çalışır.",
  },
  {
    k: "Dil",
    paper: "Yurt dışında dil bariyeri: teknisyen talimatı yorumlar, makine bekler.",
    mx: "Telefon dilinde otomatik açılış: TR, DE, EN, FR ve onaylı ek diller.",
  },
  {
    k: "Revizyon",
    paper: "Her revizyonda yeniden baskı; sahada hangi sürümün olduğu bilinmez.",
    mx: "REV geçmişi kayıtlı; sahadaki herkes yürürlükteki sürümü görür.",
  },
  {
    k: "Basılı kopya",
    paper: "Talep geldiğinde dosya aranır, çevrilir, kargolanır.",
    mx: "Çevrimdışı PDF + baskıya hazır güvenlik föyü, tek tık.",
  },
  {
    k: "Arıza desteği",
    paper: "Mesai dışında gelen soru ertesi güne kalır.",
    mx: "7/24 sayfa kaynaklı AI yanıt; kılavuzda yoksa Türkçe servis aktarımı.",
  },
] as const;

function ColHead({ variant }: { variant: "paper" | "mx" }) {
  const mx = variant === "mx";
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 border-b px-5 py-4 md:px-6",
        mx ? "border-accent/30 bg-accent/[0.04]" : "border-line",
        mx ? "max-md:order-2 max-md:border-t max-md:border-t-line" : "max-md:order-1",
      )}
    >
      <div>
        <p className={cn("label-mono", mx ? "text-accent" : "text-fg-muted")}>
          {mx ? "MECHADUX" : "BUGÜNKÜ DURUM"}
        </p>
        <h3 className="mt-1 text-[20px] md:text-[22px]">
          {mx ? "Mechadux Akıllı Ürün Merkezi" : "Kâğıt & Statik PDF Kılavuz"}
        </h3>
      </div>
      <span
        className={cn(
          "label-mono shrink-0 rounded-[4px] border px-2 py-1 text-[10px]",
          mx ? "border-ok/40 text-ok" : "border-danger/30 text-danger",
        )}
      >
        {mx ? "2027 UYUMLU" : "RİSK"}
      </span>
    </div>
  );
}

function Cell({ variant, k, text, last }: { variant: "paper" | "mx"; k: string; text: string; last: boolean }) {
  const mx = variant === "mx";
  return (
    <div
      className={cn(
        "flex gap-3 px-5 py-4 md:px-6",
        !last && "border-b",
        mx ? "border-accent/15 bg-accent/[0.04] max-md:order-2" : "border-line max-md:order-1",
      )}
    >
      <span
        className={cn(
          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-[4px]",
          mx ? "bg-ok/12 text-ok" : "bg-danger/8 text-danger",
        )}
        aria-hidden
      >
        {mx ? <Check className="size-3.5" strokeWidth={1.5} /> : <X className="size-3.5" strokeWidth={1.5} />}
      </span>
      <div>
        <p className="label-mono text-[10px] text-fg-muted">{k}</p>
        <p className={cn("mt-1 text-[14.5px] leading-snug", mx ? "text-fg" : "text-fg-muted")}>{text}</p>
      </div>
    </div>
  );
}

export function Compliance() {
  return (
    <GridSection id="uyum-2027" index="01" label="20 OCAK 2027 — YÖNETMELİK & SAHA GERÇEĞİ" className="scroll-mt-16">
      {/* başlık */}
      <div className="grid gap-8 px-5 pt-16 pb-12 md:px-8 md:pt-24 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <h2 className="text-[32px] sm:text-[40px] lg:text-[46px]">
            Yönetmelik dijital kılavuzu kabul ediyor.{" "}
            <span className="text-fg-muted">Sahadaki kâğıt kılavuz bu şartları karşılamıyor.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="self-end lg:col-span-5">
          <p className="text-[16px] leading-relaxed text-fg-muted">
            2023/1230/AB Makine Yönetmeliği 20 Ocak 2027’de 2006/42/AT Makine Direktifi’nin yerini
            alıyor. AB’ye makine satan her üretici, talimatlarını yeni erişim ve süre şartlarına göre
            sunmak zorunda.
          </p>
        </Reveal>
      </div>

      {/* şartlar şeridi */}
      <ul className="grid border-y border-line md:grid-cols-3">
        {REQUIREMENTS.map((r, i) => (
          <Reveal
            as="li"
            key={r.code}
            delay={i * 0.06}
            className={cn("px-5 py-6 md:px-8", i < 2 && "border-line max-md:border-b md:border-r")}
          >
            <p className="label-mono text-accent">{r.code}</p>
            <p className="mt-2 font-display text-[17px] font-semibold tracking-[-0.02em]">{r.title}</p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-fg-muted">{r.text}</p>
          </Reveal>
        ))}
      </ul>

      {/* karşılaştırma */}
      <div className="px-5 py-14 md:px-8 md:py-20">
        <Reveal>
          <div
            role="table"
            aria-label="Kâğıt kılavuz ve Mechadux karşılaştırması"
            className="grid overflow-hidden rounded-md border border-line bg-surface md:grid-cols-2 md:[&>*:nth-child(odd)]:border-r md:[&>*:nth-child(odd)]:border-r-line"
          >
            <ColHead variant="paper" />
            <ColHead variant="mx" />
            {ROWS.map((r, i) => {
              const last = i === ROWS.length - 1;
              return [
                <Cell key={`p-${r.k}`} variant="paper" k={r.k} text={r.paper} last={last} />,
                <Cell key={`m-${r.k}`} variant="mx" k={r.k} text={r.mx} last={last} />,
              ];
            })}
          </div>
        </Reveal>
        <p className="label-mono mt-4 text-[10px] text-fg-muted">
          KAYNAK: (AB) 2023/1230 SAYILI MAKİNE YÖNETMELİĞİ · UYGULAMA TARİHİ 20.01.2027
        </p>
      </div>
    </GridSection>
  );
}
