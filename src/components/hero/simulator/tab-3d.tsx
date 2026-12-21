"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, FileText, PackageSearch, RotateCcw, ScanLine, X } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "@/lib/motion";
import { PARTS as ALL_PARTS, PHONE, PRODUCT, type GuideLang, type PartId } from "./data";
import { MachineSvg, VIEW_DEFAULT, VIEW_LIMITS } from "./machine-svg";

const ORDER: PartId[] = ["sensor", "panel", "servo"];

type View = { yaw: number; pitch: number };
const clamp = (v: number, [lo, hi]: readonly [number, number]) => Math.min(hi, Math.max(lo, v));
const fit = (v: View): View => ({ yaw: clamp(v.yaw, VIEW_LIMITS.yaw), pitch: clamp(v.pitch, VIEW_LIMITS.pitch) });
const DRAG_SLOP = 4; // px: bundan kısa hareket pin dokunuşu sayılır
const DEG_PER_PX = 0.45;
const KEY_STEP = 6;

/**
 * Çizimi elle döndürme (otomatik dönüş yok): fare veya parmakla sürükleme,
 * ok tuşları, Home ile sıfırlama. Dokunmatikte yalnızca yatay sürükleme
 * döndürür; dikey kaydırma sayfayı kaydırmaya devam eder.
 */
function useRotate() {
  const [view, setView] = useState<View>({ ...VIEW_DEFAULT });
  const drag = useRef<{ id: number; x: number; y: number; start: View; moved: boolean } | null>(null);
  // Sürükleme biter bitmez gelen click'in pini seçmesini engeller
  const suppressClick = useRef(false);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, start: view, moved: false };
    suppressClick.current = false;
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < DRAG_SLOP) return;
      d.moved = true;
      // Yakalama yalnızca gerçek sürüklemede: pin dokunuşlarının click'i bozulmaz
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const pitchOn = e.pointerType !== "touch";
    setView(fit({ yaw: d.start.yaw - dx * DEG_PER_PX, pitch: pitchOn ? d.start.pitch + dy * DEG_PER_PX : d.start.pitch }));
  };
  const end = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    suppressClick.current = d.moved;
    drag.current = null;
  };
  const onClickCapture = (e: { stopPropagation: () => void; preventDefault: () => void }) => {
    if (suppressClick.current) {
      e.stopPropagation();
      e.preventDefault();
      suppressClick.current = false;
    }
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return; // pinlerin kendi Enter/Space'i
    const step = e.shiftKey ? KEY_STEP * 2 : KEY_STEP;
    const next: Partial<Record<string, View>> = {
      ArrowLeft: { ...view, yaw: view.yaw + step },
      ArrowRight: { ...view, yaw: view.yaw - step },
      ArrowUp: { ...view, pitch: view.pitch + step },
      ArrowDown: { ...view, pitch: view.pitch - step },
      Home: { ...VIEW_DEFAULT },
    };
    const v = next[e.key];
    if (!v) return;
    e.preventDefault();
    setView(fit(v));
  };
  const reset = () => setView({ ...VIEW_DEFAULT });
  const isDefault = view.yaw === VIEW_DEFAULT.yaw && view.pitch === VIEW_DEFAULT.pitch;

  return {
    view,
    isDefault,
    reset,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: end,
      onPointerCancel: end,
      onClickCapture,
      onKeyDown,
    },
  };
}

export function Tab3d({ lang }: { lang: GuideLang }) {
  const PARTS = ALL_PARTS[lang];
  const t = PHONE[lang];
  const [active, setActive] = useState<PartId | null>(null);
  const [arHint, setArHint] = useState(false);
  // Talebi oluşturulan parçalar (demo: gerçek üründe servis paneline düşer)
  const [requested, setRequested] = useState<PartId[]>([]);
  const part = active ? PARTS[active] : null;
  const { view, isDefault, reset, handlers } = useRotate();

  return (
    <div className="flex h-full flex-col">
      <div className="relative min-h-0 flex-1 overflow-hidden bg-ink">
        {/* başlık bloğu */}
        <div className="label-mono pointer-events-none absolute start-3 top-2.5 z-10 text-[9px] leading-relaxed text-white/55">
          <p className="text-white/75">
            <span dir="ltr">{PRODUCT.short}</span>
            {isDefault && <> · {t.iso}</>}
          </p>
          <p>{t.scale}</p>
          <p dir="ltr" className="tabular-nums">
            AZ {Math.round(view.yaw)}° · EL {Math.round(view.pitch)}°
          </p>
        </div>
        <div className="absolute end-3 top-2.5 z-10 flex flex-col items-end gap-1">
          <p className="label-mono pointer-events-none text-[9px] text-white/55">{active ? t.selected : t.tapPins}</p>
          <p className="label-mono pointer-events-none text-[9px] text-white/40">{t.rotateHint}</p>
          {!isDefault && (
            <button
              type="button"
              onClick={reset}
              aria-label={t.resetView}
              title={t.resetView}
              className="-me-2 grid size-8 place-items-center rounded-md text-white/60 transition-colors duration-200 hover:text-white"
            >
              <RotateCcw className="size-3.5" strokeWidth={1.5} />
            </button>
          )}
        </div>

        {/* çizim (pinler SVG içinde); çizim yönü dile göre aynalanmaz */}
        <div
          dir="ltr"
          tabIndex={0}
          role="group"
          aria-roledescription="3D"
          aria-label={t.rotateLabel}
          {...handlers}
          className="absolute inset-x-1 top-9 bottom-12 cursor-grab touch-pan-y select-none rounded-md outline-none focus-visible:ring-1 focus-visible:ring-accent-bright active:cursor-grabbing"
        >
          <MachineSvg
            yaw={view.yaw}
            pitch={view.pitch}
            active={active}
            onSelect={(id) => setActive((cur) => (cur === id ? null : id))}
            labels={PARTS}
            title={t.drawing}
          />
        </div>

        {/* lejant */}
        <div className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-3 gap-1.5 px-3 pb-3">
          {ORDER.map((id) => {
            const p = PARTS[id];
            const isActive = active === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActive(isActive ? null : id)}
                aria-label={`${p.no} ${p.name}`}
                className={cn(
                  "label-mono h-9 truncate rounded-[4px] border px-1.5 text-[9px] transition-colors duration-200",
                  isActive
                    ? "border-accent-bright bg-accent/25 text-white"
                    : "border-white/15 text-white/65 hover:border-white/35",
                )}
              >
                <span className="text-accent-bright">{p.no}</span> {p.chip}
              </button>
            );
          })}
        </div>

        {/* parça kartı */}
        <AnimatePresence>
          {part && (
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: DUR.base, ease: EASE }}
              className="absolute inset-x-2.5 bottom-2.5 z-20 rounded-md border border-ink-line bg-ink-card p-3 text-white"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="label-mono text-[9px] text-white/50">
                    <span className="text-accent-bright">{part.no}</span> ·{" "}
                    <span dir="ltr">P/N {part.pn}</span>
                  </p>
                  <p className="mt-0.5 font-display text-[15px] font-semibold tracking-[-0.02em]">{part.name}</p>
                  <p className="mt-0.5 text-[11px] text-white/60">{part.spec}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label={t.closeCard}
                  className="-mt-2 -me-2 grid size-10 place-items-center rounded-md text-white/60 hover:text-white"
                >
                  <X className="size-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-2.5 grid grid-cols-[auto_1fr] items-center gap-x-2.5 gap-y-1.5 border-t border-ink-line pt-2.5 text-[11px]">
                <span dir="ltr" className="label-mono rounded-[3px] bg-danger/20 px-1.5 py-0.5 text-[9px] text-[#FCA5A5]">
                  {part.fault}
                </span>
                <span className="text-white/80">{part.faultText}</span>
                <FileText className="ms-1 size-3.5 text-white/50" strokeWidth={1.5} />
                <span className="label-mono text-[9.5px] text-white/60">{part.ref}</span>
                <span
                  aria-hidden
                  className={cn("ms-1.5 size-1.5 rounded-full", part.stockOk ? "bg-ok" : "bg-white/45")}
                />
                <span className="text-white/80">{part.stock}</span>
              </div>

              {requested.includes(part.id) ? (
                <p
                  role="status"
                  className="mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-md border border-ok/40 bg-ok/10 text-[11.5px] font-semibold text-[#6EE7B7]"
                >
                  <Check className="size-3.5" strokeWidth={1.5} />
                  {t.spareDone}
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => setRequested((r) => [...r, part.id])}
                  className="mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-md border border-white/15 text-[11.5px] font-semibold transition-colors duration-200 hover:border-white/40"
                >
                  <PackageSearch className="size-3.5" strokeWidth={1.5} />
                  {t.spareRequest}
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* AR */}
      <div className="shrink-0 border-t border-line p-3">
        <AnimatePresence mode="wait" initial={false}>
          {arHint ? (
            <motion.button
              key="hint"
              type="button"
              onClick={() => setArHint(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DUR.fast, ease: EASE }}
              className="flex h-11 w-full items-center gap-2.5 rounded-md border border-line bg-canvas px-3 text-start"
            >
              <ScanLine className="size-4 shrink-0 text-accent" strokeWidth={1.5} />
              <span className="text-[11px] leading-snug text-fg">
                {t.arHint}
                <span dir="ltr" className="label-mono block text-[8.5px] text-fg-muted">
                  IOS QUICK LOOK · ANDROID SCENE VIEWER
                </span>
              </span>
            </motion.button>
          ) : (
            <motion.button
              key="cta"
              type="button"
              onClick={() => setArHint(true)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DUR.fast, ease: EASE }}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-fg text-[12.5px] font-semibold text-white transition-colors duration-200 hover:bg-fg/90"
            >
              <ScanLine className="size-4" strokeWidth={1.5} />
              {t.arCta}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
