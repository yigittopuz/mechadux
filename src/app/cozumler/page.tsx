import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { CtaBand } from "@/components/layout/cta-band";
import { PageHeader } from "@/components/layout/page-header";
import { SOLUTION_VISUALS } from "@/components/solutions/visuals";
import { ButtonLink } from "@/components/ui/button";
import { SOLUTIONS } from "@/content/solutions";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Çözümler",
  description:
    "Dijital kullanım kılavuzu, kaynaklı servis asistanı, 3D parça seçici ve WebAR, saha analitiği: aynı QR kod üzerinde çalışan dört modül.",
  alternates: { canonical: "/cozumler" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Çözümler" }]}
        eyebrow="Çözümler"
        title="Tek QR kod, dört modül"
        lead="Tüm modüller ürününüzün kalıcı adresinde birlikte çalışır. Mevzuat odaklı dijital kılavuzla başlayabilir, servis ve satış modüllerini ihtiyaca göre ekleyebilirsiniz."
        actions={
          <>
            <ButtonLink href="/iletisim" size="lg">
              Demo Talep Edin
            </ButtonLink>
            <ButtonLink href="/paketler" variant="secondary" size="lg">
              Paketleri karşılaştırın
            </ButtonLink>
          </>
        }
      />

      {/* Sayfa içi gezinme */}
      <nav aria-label="Çözüm modülleri" className="sticky top-[68px] z-30 border-b border-line bg-surface">
        <Container>
          <ul className="-mx-1 flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
            {SOLUTIONS.map((s) => (
              <li key={s.id} className="shrink-0">
                <Link
                  href={`#${s.id}`}
                  className="block rounded-md px-3 py-2 text-[14.5px] font-medium text-fg-muted transition-colors duration-200 hover:bg-canvas hover:text-fg"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {SOLUTIONS.map((s, i) => {
        const Visual = SOLUTION_VISUALS[s.id];
        return (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-baslik`}
            className={cn("scroll-mt-32 border-b border-line py-16 md:py-24", i % 2 ? "bg-canvas" : "bg-surface")}
          >
            <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div className={cn(i % 2 === 1 && "lg:order-2")}>
                <s.Icon className="size-7 text-accent" strokeWidth={1.5} />
                <p className="mt-5 text-[14px] font-semibold text-fg-muted">Modül {i + 1}</p>
                <h2 id={`${s.id}-baslik`} className="mt-1 text-[28px] sm:text-[34px]">
                  {s.name}
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-fg-muted">{s.description}</p>
                <h3 className="mt-8 text-[15px] font-semibold">Kapsam</h3>
                <ul className="mt-3 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15.5px] leading-relaxed text-fg">
                      <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={1.5} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={cn("min-w-0", i % 2 === 1 && "lg:order-1")}>
                <Visual />
              </div>
            </Container>
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
