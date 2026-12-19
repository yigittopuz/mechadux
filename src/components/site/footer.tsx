import Link from "next/link";
import { Container } from "@/components/layout/container";
import { CORPORATE_LINKS, LEGAL_LINKS } from "@/content/nav";
import { SECTORS, sectorHref } from "@/content/sectors";
import { SOLUTIONS, solutionHref } from "@/content/solutions";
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

export function Footer() {
  return (
    <footer id="site-footer" className="bg-ink text-white">
      <Container className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="dark" className="h-6" />
          <p className="mt-5 max-w-[34ch] text-[14.5px] leading-relaxed text-white/65">
            Makine ve ekipman üreticileri için 2023/1230/AB uyumlu dijital kılavuz, kaynaklı servis asistanı ve 3D ürün
            sunumu.
          </p>
          <dl className="mt-8 space-y-4">
            <Contact label="Adres" value={COMPANY.address} />
            <Contact label="Telefon" value={COMPANY.phone} href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} />
            <Contact label="E-posta" value={COMPANY.email} href={`mailto:${COMPANY.email}`} />
            <div>
              <dt className="text-[13px] text-white/50">WhatsApp</dt>
              <dd className="mt-0.5 text-[14.5px] text-white/80">
                <a href={whatsappLink(DEMO_MESSAGE)} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  WhatsApp ile yazın
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <nav aria-label="Alt menü" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
          <Col title="Çözümler" links={SOLUTIONS.map((s) => ({ href: solutionHref(s.id), label: s.name }))} />
          <Col title="Sektörler" links={SECTORS.map((s) => ({ href: sectorHref(s.slug), label: s.name }))} />
          <Col
            title="Kurumsal"
            links={[
              ...CORPORATE_LINKS.map((l) => ({ href: l.href, label: l.label })),
              { href: "/mevzuat-2027", label: "2027 Mevzuat Rehberi" },
              { href: "/paketler", label: "Paketler" },
            ]}
          />
        </nav>
      </Container>
      <div className="border-t border-ink-line">
        <Container className="flex flex-col gap-4 py-6 text-[13px] text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {COMPANY.legalName}. Tüm hakları saklıdır.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
