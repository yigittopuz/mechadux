"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Globe, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { getNav, type NavGroup } from "@/content/nav";
import { LOCALES, LOCALE_NAME, path, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/switch";
import { UI } from "@/i18n/ui";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "@/lib/motion";
import { COMPANY, REGULATION, isPlaceholder } from "@/lib/site";
import { Logo } from "./logo";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Dil bağlantısı: aynı sayfanın o dildeki karşılığına tam sayfa yüklemesiyle gider (her dilin kendi kök düzeni var). */
function useLangHref(locale: Locale) {
  const pathname = usePathname();
  return (to: Locale) => switchLocalePath(pathname, locale, to);
}

/** Üst şeritteki dil menüsü: altı dil, her biri kendi adıyla. */
function LangMenu({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const href = useLangHref(locale);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      ref.current?.querySelector<HTMLButtonElement>("button")?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${t.languageLabel}: ${LOCALE_NAME[locale]}`}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-9 items-center gap-1.5 text-white hover:text-white/80"
      >
        <Globe className="size-3.5" strokeWidth={1.5} aria-hidden />
        {locale.toUpperCase()}
        <ChevronDown
          className={cn("size-3 transition-transform duration-200", open && "rotate-180")}
          strokeWidth={1.5}
          aria-hidden
        />
      </button>
      {open && (
        <ul
          id={menuId}
          className="absolute top-full right-0 mt-1 w-48 rounded-md border border-line bg-surface py-1 text-[14px] text-fg"
        >
          {LOCALES.map((l) => (
            <li key={l}>
              <a
                href={href(l)}
                hrefLang={l}
                lang={l}
                aria-current={l === locale ? "true" : undefined}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 transition-colors duration-200 hover:bg-canvas",
                  l === locale && "font-semibold",
                )}
              >
                <span className="flex-1">{LOCALE_NAME[l]}</span>
                {l === locale ? (
                  <Check className="size-4 text-accent" strokeWidth={1.5} aria-hidden />
                ) : (
                  <span className="label-mono text-fg-muted">{l.toUpperCase()}</span>
                )}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Mobil menüdeki dil seçimi: tüm diller ızgarada. */
function LangGrid({ locale, onNavigate }: { locale: Locale; onNavigate: () => void }) {
  const t = UI[locale];
  const href = useLangHref(locale);
  return (
    <nav aria-label={t.languageLabel} className="mt-3 grid grid-cols-3 gap-2">
      {LOCALES.map((l) => (
        <a
          key={l}
          href={href(l)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          onClick={onNavigate}
          className={cn(
            "flex h-11 items-center justify-center rounded-[5px] border text-[14px] font-medium transition-colors duration-200",
            l === locale ? "border-fg bg-fg text-white" : "border-line text-fg hover:border-fg/40",
          )}
        >
          {LOCALE_NAME[l]}
        </a>
      ))}
    </nav>
  );
}

function UtilityBar({ locale }: { locale: Locale }) {
  const t = UI[locale];
  return (
    <div className="relative z-[60] bg-ink text-[13px] text-white/75 print:hidden">
      <Container className="flex h-9 items-center justify-between gap-4">
        <p className="truncate">
          <span className="hidden sm:inline">{t.regulationBar(REGULATION.code[locale], REGULATION.effectiveLabel[locale])}</span>
          <span className="sm:hidden">
            <span className="text-white">{REGULATION.code[locale]}</span> · {REGULATION.effectiveLabel[locale]}
          </span>{" "}
          <Link
            href={path("regulation", locale)}
            className="text-white underline decoration-white/30 underline-offset-[3px] hover:decoration-white"
          >
            {t.regulationGuide}
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-5">
          <div className="hidden items-center gap-5 md:flex">
            {isPlaceholder(COMPANY.phone) ? (
              <span>{COMPANY.phone}</span>
            ) : (
              <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {COMPANY.phone}
              </a>
            )}
            <span className="hidden h-3.5 w-px bg-white/20 xl:block" aria-hidden />
            <span className="hidden xl:inline">{COMPANY.hours[locale]}</span>
            <span className="h-3.5 w-px bg-white/20" aria-hidden />
          </div>
          <LangMenu locale={locale} />
        </div>
      </Container>
    </div>
  );
}

function MegaPanel({ group, onNavigate, locale }: { group: NavGroup; onNavigate: () => void; locale: Locale }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: DUR.fast, ease: EASE }}
      className="absolute inset-x-0 top-full border-b border-line bg-surface"
    >
      <Container className="grid gap-x-8 gap-y-2 py-8 lg:grid-cols-[minmax(0,1fr)_240px]">
        <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {group.items!.map((it) => (
            <li key={it.href}>
              <Link
                href={it.href}
                onClick={onNavigate}
                className="group flex gap-4 rounded-md p-3 transition-colors duration-200 hover:bg-canvas"
              >
                {it.Icon && (
                  <span className="grid size-10 shrink-0 place-items-center rounded-md border border-line text-accent">
                    <it.Icon className="size-5" strokeWidth={1.5} />
                  </span>
                )}
                <span>
                  <span className="block text-[15px] font-semibold text-fg">{it.label}</span>
                  {it.desc && <span className="mt-0.5 block text-[14px] leading-snug text-fg-muted">{it.desc}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {group.all && (
          <div className="border-line p-3 lg:border-l lg:pl-8">
            <p className="text-[14px] text-fg-muted">{UI[locale].allTopics}</p>
            <Link
              href={group.href}
              onClick={onNavigate}
              className="mt-3 inline-flex items-center gap-2 text-[15px] font-semibold text-accent hover:text-accent-hover"
            >
              {group.all}
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
        )}
      </Container>
    </motion.div>
  );
}

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = UI[locale];
  const NAV = getNav(locale);
  const contactHref = path("contact", locale);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const close = () => {
    // Kaydırma kilidini gezinmeden önce senkron kaldır; yeni sayfa en üstten açılsın
    document.documentElement.style.overflow = "";
    setOpen(null);
    setMobile(false);
  };

  // Escape ve dışarı tıklama ile kapat
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  // Mobil menü açıkken sayfa kaydırmasını kilitle
  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const hoverOpen = (id: string | null) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    if (id === null) {
      closeTimer.current = window.setTimeout(() => setOpen(null), 140);
    } else {
      setOpen(id);
    }
  };

  const activeGroup = NAV.find((g) => g.id === open && g.items);

  return (
    <>
      <UtilityBar locale={locale} />
      <header ref={navRef} className="sticky top-0 z-50 border-b border-line bg-surface print:hidden" onPointerLeave={() => hoverOpen(null)}>
        <Container className="flex h-[68px] items-center justify-between gap-6">
          <Link href={path("home", locale)} aria-label={t.homeAria} onClick={close} className="shrink-0">
            <Logo className="h-[22px] md:h-6" />
          </Link>

          <nav aria-label={t.mainNav} className="hidden h-full lg:block">
            <ul className="flex h-full items-center gap-1">
              {NAV.map((g) => {
                const active = isActive(pathname, g.href);
                const base = cn(
                  "relative flex h-full items-center gap-1 px-3 text-[15px] font-medium transition-colors duration-200",
                  active || open === g.id ? "text-fg" : "text-fg-muted hover:text-fg",
                );
                return (
                  <li key={g.id} className="h-full" onPointerEnter={() => hoverOpen(g.items ? g.id : null)}>
                    {g.items ? (
                      <button
                        type="button"
                        className={base}
                        aria-expanded={open === g.id}
                        aria-controls={`mega-${g.id}`}
                        onClick={() => setOpen(open === g.id ? null : g.id)}
                      >
                        {g.label}
                        <ChevronDown
                          className={cn("size-4 transition-transform duration-200", open === g.id && "rotate-180")}
                          strokeWidth={1.5}
                        />
                        {active && <span className="absolute inset-x-3 -bottom-px h-[2px] bg-accent" />}
                      </button>
                    ) : (
                      <Link href={g.href} className={base} onClick={close} aria-current={active ? "page" : undefined}>
                        {g.label}
                        {active && <span className="absolute inset-x-3 -bottom-px h-[2px] bg-accent" />}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={contactHref}
              className="hidden px-3 text-[15px] font-medium text-fg-muted transition-colors duration-200 hover:text-fg xl:block"
            >
              {t.contact}
            </Link>
            {/* max-sm: varyantı, düğmenin kendi inline-flex sınıfını ezer (cn sınıfları birleştirmez) */}
            <ButtonLink href={contactHref} size="sm" className="max-sm:hidden" onClick={close}>
              {t.demo}
            </ButtonLink>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-md text-fg lg:hidden"
              aria-label={mobile ? t.menuClose : t.menuOpen}
              aria-expanded={mobile}
              aria-controls="mobile-menu"
              onClick={() => setMobile((v) => !v)}
            >
              {mobile ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
            </button>
          </div>
        </Container>

        <AnimatePresence>
          {activeGroup && (
            <div id={`mega-${activeGroup.id}`} className="hidden lg:block">
              <MegaPanel key={activeGroup.id} group={activeGroup} onNavigate={close} locale={locale} />
            </div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {mobile && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DUR.fast, ease: EASE }}
              className="absolute inset-x-0 top-full h-[calc(100dvh-68px)] overflow-y-auto border-t border-line bg-surface pb-12 lg:hidden"
            >
              <Container className="py-4">
                <ul className="divide-y divide-line">
                  {NAV.map((g) => (
                    <li key={g.id} className="py-2">
                      <Link href={g.href} onClick={close} className="block py-2 text-[17px] font-semibold text-fg">
                        {g.label}
                      </Link>
                      {g.items && (
                        <ul className="pb-2">
                          {g.items.map((it) => (
                            <li key={it.href}>
                              <Link href={it.href} onClick={close} className="block py-1.5 text-[15px] text-fg-muted">
                                {it.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
                <ButtonLink href={contactHref} size="lg" className="mt-4 w-full" onClick={close}>
                  {t.demo}
                </ButtonLink>
                <LangGrid locale={locale} onNavigate={close} />
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
