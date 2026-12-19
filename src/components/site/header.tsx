"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { NAV, type NavGroup } from "@/content/nav";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "@/lib/motion";
import { COMPANY, REGULATION, isPlaceholder } from "@/lib/site";
import { Logo } from "./logo";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function UtilityBar() {
  return (
    <div className="bg-ink text-[13px] text-white/75">
      <Container className="flex h-9 items-center justify-between gap-4">
        <p className="truncate">
          <span className="text-white">{REGULATION.code}</span>
          <span className="hidden sm:inline"> Makine Yönetmeliği {REGULATION.effectiveLabel}&apos;de uygulanmaya başlıyor.</span>
          <span className="sm:hidden"> · {REGULATION.effectiveLabel}</span>{" "}
          <Link href="/mevzuat-2027" className="text-white underline decoration-white/30 underline-offset-[3px] hover:decoration-white">
            Mevzuat rehberi
          </Link>
        </p>
        <div className="hidden shrink-0 items-center gap-5 md:flex">
          {isPlaceholder(COMPANY.phone) ? (
            <span>{COMPANY.phone}</span>
          ) : (
            <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="hover:text-white">
              {COMPANY.phone}
            </a>
          )}
          <span className="h-3.5 w-px bg-white/20" aria-hidden />
          {/* TODO: EN sürümü hazır olduğunda /en rotasına bağlanacak */}
          <span className="flex items-center gap-2" aria-label="Dil">
            <span className="font-semibold text-white">TR</span>
            <span className="text-white/40" title="İngilizce sürüm hazırlanıyor">
              EN
            </span>
          </span>
        </div>
      </Container>
    </div>
  );
}

function MegaPanel({ group, onNavigate }: { group: NavGroup; onNavigate: () => void }) {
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
            <p className="text-[14px] text-fg-muted">Tüm başlıkları tek sayfada inceleyin.</p>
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

export function Header() {
  const pathname = usePathname();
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
      <UtilityBar />
      <header ref={navRef} className="sticky top-0 z-50 border-b border-line bg-surface" onPointerLeave={() => hoverOpen(null)}>
        <Container className="flex h-[68px] items-center justify-between gap-6">
          <Link href="/" aria-label="Mechadux ana sayfa" onClick={close} className="shrink-0">
            <Logo className="h-[22px] md:h-6" />
          </Link>

          <nav aria-label="Ana menü" className="hidden h-full lg:block">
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
              href="/iletisim"
              className="hidden px-3 text-[15px] font-medium text-fg-muted transition-colors duration-200 hover:text-fg xl:block"
            >
              İletişim
            </Link>
            <ButtonLink href="/iletisim" size="sm" className="hidden sm:inline-flex" onClick={close}>
              Demo Talep Edin
            </ButtonLink>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-md text-fg lg:hidden"
              aria-label={mobile ? "Menüyü kapat" : "Menüyü aç"}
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
              <MegaPanel key={activeGroup.id} group={activeGroup} onNavigate={close} />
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
                <ButtonLink href="/iletisim" size="lg" className="mt-4 w-full" onClick={close}>
                  Demo Talep Edin
                </ButtonLink>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
