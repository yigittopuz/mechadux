"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { DUR, EASE } from "@/lib/motion";
import { DEMO_MESSAGE, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./whatsapp-icon";

/**
 * Mobil (< lg) yapışkan dönüşüm çubuğu.
 * Hero ekrandan çıkınca görünür; kapanış kartı (#demo) ekrana girince gizlenir.
 */
export function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const hero = document.getElementById("top");
      const demo = document.getElementById("demo");
      if (!hero || !demo) return;
      const heroGone = hero.getBoundingClientRect().bottom < 0;
      const atEnd = demo.getBoundingClientRect().top < window.innerHeight;
      setShow(heroGone && !atEnd);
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

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="mobile-cta"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: DUR.base, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/95 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-[6px] lg:hidden"
        >
          <div className="mx-auto flex max-w-[560px] items-center gap-3">
            <p className="label-mono min-w-0 flex-1 text-[10px] leading-snug text-fg-muted">
              PDF VEYA FOTOĞRAF GÖNDERİN
              <span className="block text-fg">KENDİ ÜRÜNÜNÜZLE DEMO</span>
            </p>
            <a
              href={whatsappLink(DEMO_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-md bg-accent px-4 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-accent-hover"
            >
              <WhatsAppIcon />
              Demo İste
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
