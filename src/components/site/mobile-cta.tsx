"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { DUR, EASE } from "@/lib/motion";
import { path, type Locale } from "@/i18n/config";
import { UI } from "@/i18n/ui";
import { DEMO_MESSAGE, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./whatsapp-icon";

/**
 * Mobil (< lg) alt iletişim çubuğu: ilk ekran geçilince görünür, footer'a yaklaşınca gizlenir.
 * İletişim sayfasında gösterilmez.
 */
export function MobileCta({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const contactHref = path("contact", locale);
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const footer = document.getElementById("site-footer");
      const pastFold = window.scrollY > window.innerHeight * 0.8;
      const atFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight : false;
      setShow(pastFold && !atFooter);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (pathname === contactHref) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="mobile-cta"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: DUR.base, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface print:hidden px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] lg:hidden"
        >
          <div className="mx-auto flex max-w-[560px] gap-2">
            <ButtonLink href={contactHref} className="flex-1">
              {t.demo}
            </ButtonLink>
            <ButtonLink
              href={whatsappLink(DEMO_MESSAGE[locale])}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              aria-label={t.whatsappWrite}
              className="w-12 px-0"
            >
              <WhatsAppIcon />
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
