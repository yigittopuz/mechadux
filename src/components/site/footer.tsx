import Link from "next/link";
import { Container } from "@/components/layout/container";
import { getCorporateLinks, getLegalLinks } from "@/content/nav";
import { getSectors, sectorHref } from "@/content/sectors";
import { getSolutions, solutionHref } from "@/content/solutions";
import { path, type Locale } from "@/i18n/config";
import { UI } from "@/i18n/ui";
import { COMPANY, DEMO_MESSAGE, isPlaceholder, whatsappLink } from "@/lib/site";
import { Logo } from "./logo";

function Col({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="text-[14px] font-semibold text-white">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[14.5px] text-white/65 transition-colors duration-200 hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Contact({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div>
      <dt className="text-[13px] text-white/50">{label}</dt>
      <dd className="mt-0.5 text-[14.5px] text-white/80">
        {href && !isPlaceholder(value) ? (
          <a href={href} className="hover:text-white">
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

export function Footer({ locale: l }: { locale: Locale }) {
  const t = UI[l];
  return (
    <footer id="site-footer" className="bg-ink text-white print:hidden">
      <Container className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="dark" className="h-6" />
          <p className="mt-5 max-w-[34ch] text-[14.5px] leading-relaxed text-white/65">
            {t.footerAbout}
          </p>
          <dl className="mt-8 space-y-4">
            <Contact label={t.address} value={COMPANY.address} />
            <Contact label={t.phone} value={COMPANY.phone} href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} />
            <Contact label={t.email} value={COMPANY.email} href={`mailto:${COMPANY.email}`} />
            <div>
              <dt className="text-[13px] text-white/50">WhatsApp</dt>
              <dd className="mt-0.5 text-[14.5px] text-white/80">
                <a href={whatsappLink(DEMO_MESSAGE[l])} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {t.whatsappWrite}
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <nav aria-label={t.footerNav} className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
          <Col title={t.colSolutions} links={getSolutions(l).map((s) => ({ href: solutionHref(l, s), label: s.name }))} />
          <Col title={t.colIndustries} links={getSectors(l).map((s) => ({ href: sectorHref(l, s), label: s.name }))} />
          <Col
            title={t.colCompany}
            links={[
              ...getCorporateLinks(l).map((c) => ({ href: c.href, label: c.label })),
              { href: path("regulation", l), label: t.regulationGuideLong },
              { href: path("packages", l), label: t.packages },
            ]}
          />
        </nav>
      </Container>
      <div className="border-t border-ink-line">
        <Container className="flex flex-col gap-4 py-6 text-[13px] text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {COMPANY.legalName}. {t.rights}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {getLegalLinks(l).map((x) => (
              <li key={x.href}>
                <Link href={x.href} className="hover:text-white">
                  {x.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
