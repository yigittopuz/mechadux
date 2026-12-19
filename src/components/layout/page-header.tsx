import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { path, type Locale } from "@/i18n/config";
import { UI } from "@/i18n/ui";
import { Container } from "./container";

export type Crumb = { label: string; href?: string };

export function Breadcrumb({ items, locale }: { items: Crumb[]; locale: Locale }) {
  const all: Crumb[] = [{ label: UI[locale].home, href: path("home", locale) }, ...items];
  return (
    <nav aria-label={UI[locale].breadcrumb}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[13.5px] text-fg-muted">
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 text-fg-muted/60" strokeWidth={1.5} aria-hidden />}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="transition-colors duration-200 hover:text-fg">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-fg">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  locale,
  crumbs,
  eyebrow,
  title,
  lead,
  actions,
  aside,
}: {
  locale: Locale;
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="border-b border-line bg-canvas">
      <Container className="py-10 md:py-16">
        <Breadcrumb items={crumbs} locale={locale} />
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className={aside ? "lg:col-span-7" : "lg:col-span-9"}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="mt-3 text-[32px] sm:text-[40px] lg:text-[46px]">{title}</h1>
            {lead && <p className="mt-5 max-w-[44rem] text-[17px] leading-relaxed text-fg-muted md:text-[18px]">{lead}</p>}
            {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </Container>
    </header>
  );
}
