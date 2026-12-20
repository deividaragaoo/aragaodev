"use client";

import { useRef, useState } from "react";
import { AnimatePresence, m, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { usePreferences } from "@/components/providers/SitePreferences";
import { ease } from "@/lib/motion";
import { useSectionProgress } from "../motion-bits";
import { sceneCopy } from "./copy";
import "./scenes.css";

const N = 6;
const start = (i: number) => 0.1 + i * 0.13;

function Plate({ i, p }: { i: number; p: MotionValue<number> }) {
  const lit = useTransform(p, [start(i), start(i) + 0.07], [0, 1]);
  const opacity = useTransform(lit, [0, 1], [0.28, 1]);
  const glow = useTransform(lit, [0, 1], [0, 1]);
  return (
    <m.div className="en-plate" style={{ z: i * 54, opacity }}>
      <m.span aria-hidden="true" className="en-plate-fill" style={{ opacity: glow }} />
      <span aria-hidden="true" className="en-plate-grid" />
    </m.div>
  );
}

function Label({ i, p, side, text, top }: { i: number; p: MotionValue<number>; side: "l" | "r"; text: string; top: string }) {
  const o = useTransform(p, [start(i) - 0.02, start(i) + 0.05], [0.3, 1]);
  const line = useTransform(p, [start(i) - 0.02, start(i) + 0.08], [0, 1]);
  return (
    <m.div style={{ opacity: o, top }} className={`absolute z-10 hidden items-center gap-3 md:flex ${side === "l" ? "left-[5vw]" : "right-[5vw] flex-row-reverse"}`}>
      <span className="font-mono text-[0.75rem] uppercase tracking-[0.18em] text-white">{text}</span>
      <m.span style={{ scaleX: line, transformOrigin: side === "l" ? "0 50%" : "100% 50%" }} className="block h-px w-[11vw] bg-[var(--color-ds-orange-500)]" />
    </m.div>
  );
}

/**
 * Cena 04 — Digital Engine. Pilha isométrica de camadas (arquitetura); cada trecho da rolagem acende uma camada
 * e liga o conceito correspondente. Representação ilustrativa: sem números nem métricas.
 */
export function EngineScene() {
  const { locale } = usePreferences();
  const c = sceneCopy[locale].engine;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const p = useSectionProgress(ref);
  const [idx, setIdx] = useState(-1);
  useMotionValueEvent(p, "change", (v) => {
    const k = Math.min(N - 1, Math.floor((v - 0.1) / 0.13));
    setIdx(v < 0.1 ? -1 : k);
  });
  const rot = useTransform(p, [0, 1], reduce ? [0, 0] : [-18, 14]);
  const lift = useTransform(p, [0, 0.12], [60, 0]);
  const titleO = useTransform(p, [0, 0.08], [0, 1]);
  const cur = idx >= 0 ? c.layers[idx] : null;

  return (
    <section id="central" ref={ref} className="ds-tone-dark relative h-[380vh] max-md:h-[320vh]" aria-label={c.eyebrow}>
      <div className="argo-bg sticky top-0 h-[100svh] overflow-hidden">
        <span aria-hidden="true" className="argo-lines absolute inset-0" />
        <m.div style={{ opacity: titleO }} className="absolute left-5 top-[5.5rem] z-10 max-w-[30rem] sm:left-10 lg:left-[5vw] lg:top-[6.5rem]">
          <p className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-ds-orange-400)]"><span className="h-px w-8 bg-current" />{c.eyebrow}</p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(1.7rem,3.4vw,3.2rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white">{c.title}</h2>
        </m.div>

        {/* Pilha de camadas em perspectiva */}
        <div className="absolute inset-0 grid place-items-center" style={{ perspective: 1300 }}>
          <m.div style={{ y: lift }} className="en-stack-wrap">
            <m.div style={{ rotateX: 62, rotateZ: rot }} className="en-stack">
              {Array.from({ length: N }, (_, i) => <Plate key={i} i={i} p={p} />)}
            </m.div>
          </m.div>
        </div>

        {[0, 1, 2].map((i) => <Label key={i} i={i} p={p} side="l" text={c.layers[i].k} top={`${30 + i * 20}%`} />)}
        {[3, 4, 5].map((i) => <Label key={i} i={i} p={p} side="r" text={c.layers[i].k} top={`${30 + (i - 3) * 20}%`} />)}

        {/* Conceito ativo — sempre visível */}
        <div className="absolute inset-x-5 bottom-[6svh] z-10 mx-auto max-w-[44rem] text-center sm:inset-x-10">
          <AnimatePresence mode="wait">
            {cur && (
              <m.div key={idx} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: ease.out }}>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ds-orange-400)]">{String(idx + 1).padStart(2, "0")} / 06</p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.4rem,2.6vw,2.2rem)] font-bold tracking-[-0.03em] text-white">{cur.k}</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/75 sm:text-base">{cur.d}</p>
              </m.div>
            )}
          </AnimatePresence>
          <p className="mt-4 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-white/35">{c.note}</p>
        </div>
      </div>
    </section>
  );
}
