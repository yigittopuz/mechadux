"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Menu, MonitorPlay, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { EASE, DUR } from "@/lib/motion";
import { DEMO_MESSAGE, NAV_LINKS, whatsappLink } from "@/lib/site";
import { Logo } from "./logo";
import { WhatsAppIcon } from "./whatsapp-icon";

type Lang = "TR" | "EN";

function LangSwitch({ value, onChange }: { value: Lang; onChange: (l: Lang) => void }) {
  return (
    <LayoutGroup id="nav-lang">
      <div
        role="radiogroup"
        aria-label="Dil"
        className="label-mono relative flex h-9 items-center rounded-md border border-line bg-surface p-0.5"
      >
        {(["TR", "EN"] as const).map((l) => {
          const active = value === l;
          return (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(l)}
              className={cn(
                "relative h-full w-9 rounded-[4px] transition-colors duration-200",
                active ? "text-white" : "text-fg-muted hover:text-fg",
              )}
            >
              {active && (
                <motion.span
                  layoutId="nav-lang-pill"
                  className="absolute inset-0 rounded-[4px] bg-fg"
                  transition={{ duration: DUR.base, ease: EASE }}
                />
              )}
              <span className="relative">{l}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

export function Navbar() {
  const [lang, setLang] = useState<Lang>("TR");
  const [open, setOpen] = useState(false);

  // Mobil menü açıkken masaüstü kırılımına geçilirse kapat.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  const waHref = whatsappLink(DEMO_MESSAGE);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur-[6px]">
      <nav
        aria-label="Ana menü"
        className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 border-x border-line px-5 md:px-8"
      >
        <a href="#" aria-label="Mechadux ana sayfa" className="shrink-0">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-md px-3 py-2 text-[14px] font-medium text-fg-muted transition-colors duration-200 hover:text-fg"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2.5 lg:flex">
          <LangSwitch value={lang} onChange={setLang} />
          <ButtonLink href="#hero-sim" variant="ghost" size="sm">
            <MonitorPlay className="size-4" strokeWidth={1.5} />
            Canlı Demo
          </ButtonLink>
          <ButtonLink href={waHref} target="_blank" rel="noopener noreferrer" size="sm">
            <WhatsAppIcon />
            WhatsApp&apos;tan Demo İste
          </ButtonLink>
        </div>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center rounded-md text-fg lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: DUR.fast, ease: EASE }}
            className="absolute inset-x-0 top-full border-b border-line bg-canvas lg:hidden"
          >
            <ul className="divide-y divide-line border-b border-line">
              {NAV_LINKS.map((l, i) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between px-5 py-4 font-display text-[18px] font-semibold tracking-[-0.02em]"
                  >
                    {l.label}
                    <span className="label-mono text-fg-muted">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 p-5">
              <div className="flex items-center justify-between">
                <span className="label-mono text-fg-muted">Dil</span>
                <LangSwitch value={lang} onChange={setLang} />
              </div>
              <ButtonLink href="#hero-sim" variant="secondary" onClick={() => setOpen(false)}>
                <MonitorPlay className="size-4" strokeWidth={1.5} />
                Canlı Demo
              </ButtonLink>
              <ButtonLink href={waHref} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                WhatsApp&apos;tan Demo İste
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
