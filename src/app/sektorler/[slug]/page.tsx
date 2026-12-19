import { ArrowRight, Check, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/layout/cta-band";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeader } from "@/components/layout/section";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { ButtonLink } from "@/components/ui/button";
import { getPackage } from "@/content/packages";
import { SECTORS, getSector, sectorHref } from "@/content/sectors";
import { SOLUTIONS, solutionHref } from "@/content/solutions";
import { whatsappLink } from "@/lib/site";

// Tüm sayfalar generateStaticParams ile önceden üretilir; ortak kabuk yerine sayfa bazlı statik HTML yeterli.
export const instant = false;

export function generateStaticParams() {
  return SECTORS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/sektorler/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSector(slug);
  if (!s) return {};
  return { title: s.name, description: s.summary, alternates: { canonical: sectorHref(s.slug) } };
}

export default async function SectorPage({ params }: PageProps<"/sektorler/[slug]">) {
  const { slug } = await params;
  const s = getSector(slug);
  if (!s) notFound();

  const solutions = s.solutions.map((id) => SOLUTIONS.find((x) => x.id === id)!).filter(Boolean);
  const packages = s.packages.map(getPackage).filter((p) => p !== undefined);
  const others = SECTORS.filter((x) => x.slug !== s.slug);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Sektörler", href: "/sektorler" }, { label: s.name }]}
        eyebrow={s.name}
        title={s.title}
        lead={s.intro}
        actions={
          <>
            <ButtonLink href="/iletisim" size="lg">
              Demo Talep Edin
            </ButtonLink>
            <ButtonLink href={whatsappLink(s.whatsapp)} target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
              <WhatsAppIcon />
              WhatsApp ile yazın
            </ButtonLink>
          </>
        }
      />

      {/* Zorluklar → sonuçlar */}
      <Section aria-labelledby="ihtiyac">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="ihtiyac" eyebrow="İhtiyaç" title="Sahada karşılaşılan durum" />
            <ul className="mt-8 space-y-4">
              {s.challenges.map((c) => (
                <li key={c} className="border-l-2 border-line pl-4 text-[15.5px] leading-relaxed text-fg-muted">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <h3 className="text-[15px] font-semibold text-fg-muted">Mechadux ile</h3>
            <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              {s.outcomes.map((o) => (
                <li key={o.title} className="bg-surface p-6">
                  <Check className="size-5 text-accent" strokeWidth={1.5} />
                  <h4 className="mt-4 text-[18px] font-semibold">{o.title}</h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{o.text}</p>
                </li>
              ))}
            </ul>
            {s.note && (
              <p className="mt-6 flex gap-3 rounded-md border border-line bg-canvas p-4 text-[14px] leading-relaxed text-fg-muted">
                <Info className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
                {s.note}
              </p>
            )}
          </div>
        </div>
      </Section>

      {/* Senaryo */}
      <Section tone="muted" aria-labelledby="senaryo">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="senaryo" eyebrow="Örnek senaryo" title={s.scenario.place} />
            <p className="mt-4 text-[14px] text-fg-muted">Temsili senaryodur; süreler örnek amaçlıdır.</p>
          </div>
          <ol className="relative lg:col-span-8">
            {s.scenario.steps.map(([t, text], i) => (
              <li key={t} className="relative flex gap-6 pb-8 last:pb-0">
                {i < s.scenario.steps.length - 1 && (
                  <span className="absolute top-3 left-[67px] h-full w-px bg-line" aria-hidden />
                )}
                <span className="w-12 shrink-0 pt-px text-right font-mono text-[14px] text-fg-muted">{t}</span>
                <span
                  className={
                    i === s.scenario.steps.length - 1
                      ? "relative z-10 mt-1.5 size-2.5 shrink-0 rounded-full bg-accent"
                      : "relative z-10 mt-1.5 size-2.5 shrink-0 rounded-full border border-fg-muted/60 bg-canvas"
                  }
                  aria-hidden
                />
                <p className="text-[16px] leading-relaxed text-fg">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Modüller ve paketler */}
      <Section aria-labelledby="oneri">
        <SectionHeader id="oneri" eyebrow="Önerilen yapı" title="Bu sektörde öne çıkan modüller ve paketler" />
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-[15px] font-semibold text-fg-muted">Modüller</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {solutions.map((m) => (
                <li key={m.id}>
                  <Link href={solutionHref(m.id)} className="group flex items-center gap-4 py-4">
                    <m.Icon className="size-5 shrink-0 text-accent" strokeWidth={1.5} />
                    <span className="flex-1 text-[16px] font-medium text-fg">{m.name}</span>
                    <ArrowRight className="size-4 text-fg-muted transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[15px] font-semibold text-fg-muted">Paketler</h3>
            <ul className="mt-4 space-y-3">
              {packages.map((p) => (
                <li key={p.id} className="rounded-lg border border-line p-5">
                  <p className="text-[17px] font-semibold text-fg">{p.name}</p>
                  <p className="mt-1 text-[14.5px] text-fg-muted">{p.who}</p>
                </li>
              ))}
            </ul>
            <Link href="/paketler" className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-accent hover:text-accent-hover">
              Paketleri karşılaştırın
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </Section>

      {/* Diğer sektörler */}
      <Section tone="muted" aria-labelledby="diger">
        <h2 id="diger" className="text-[22px]">
          Diğer sektörler
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={sectorHref(o.slug)}
                className="flex h-full items-center gap-4 rounded-lg border border-line bg-surface p-5 transition-colors duration-200 hover:border-fg/30"
              >
                <o.Icon className="size-5 shrink-0 text-fg" strokeWidth={1.5} />
                <span className="text-[15.5px] font-medium text-fg">{o.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand whatsappMessage={s.whatsapp} />
    </>
  );
}
