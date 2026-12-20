"use client";

import { useRef, useState } from "react";
import { AnimatePresence, m, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Cable, Globe, Layers, Settings2, ShoppingBag, Smartphone, Workflow } from "lucide-react";
import { usePreferences } from "@/components/providers/SitePreferences";
import { ease } from "@/lib/motion";
import { useSectionProgress } from "../motion-bits";
import { homeCopy } from "../copy";
import { sceneCopy } from "./copy";
import { Viz } from "./service-viz";
import "./scenes.css";

const icons = [Globe, Settings2, Smartphone, ShoppingBag, Workflow, Layers, Cable];
const N = 7;
const at = (i: number) => 0.05 + i * 0.125;
// Posição de cada módulo numa elipse (centro 50/50)
const pos = (i: number) => {
  const a = ((i * 360) / N - 90) * (Math.PI / 180);
  return { x: 50 + 39 * Math.cos(a), y: 50 + 36 * Math.sin(a) };
};

function Node({ i, p, name, active, reduce }: { i: number; p: MotionValue<number>; name: string; active: boolean; reduce: boolean }) {
  const Icon = icons[i];
  const side = i % 2 ? 1 : -1;
  const x = useTransform(p, [at(i), at(i) + 0.08], reduce ? [0, 0] : [side * 340, 0]);
  const z = useTransform(p, [at(i), at(i) + 0.08], reduce ? [0, 0] : [-300, 0]);
  const opacity = useTransform(p, [at(i), at(i) + 0.05], [0, 1]);
  const { x: px, y: py } = pos(i);
  return (
    <div className="absolute" style={{ left: `${px}%`, top: `${py}%`, translate: "-50% -50%" }}>
      <m.div style={{ x, z, opacity }} className="eco-node" data-on={active}>
        <Icon className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
        <span>{name}</span>
      </m.div>
    </div>
  );
}

function Link({ i, p }: { i: number; p: MotionValue<number> }) {
  const { x, y } = pos(i);
  const len = useTransform(p, [at(i), at(i) + 0.08], [0, 1]);
  return <m.path d={`M50 50 L${x} ${y}`} style={{ pathLength: len }} className="eco-link" />;
}

/**
 * Cena 05 — Services Ecosystem. Desktop: cena fixada; os 7 módulos entram um a um, por lados alternados, e se ligam ao núcleo.
 * A descrição do módulo ativo fica sempre visível. Mobile: linha do tempo vertical, com todo o conteúdo à vista.
 */
export function EcosystemScene() {
  const { locale } = usePreferences();
  const items = homeCopy[locale].services.items;
  const c = sceneCopy[locale].eco;
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const p = useSectionProgress(ref);
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(p, "change", (v) => setIdx(Math.max(0, Math.min(N - 1, Math.floor((v - 0.05) / 0.125)))));

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 50, damping: 18 });
  const sy = useSpring(py, { stiffness: 50, damping: 18 });
  const ry = useTransform(sx, [-1, 1], reduce ? [0, 0] : [-9, 9]);
  const rx = useTransform(sy, [-1, 1], reduce ? [0, 0] : [66, 54]);
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const ActiveIcon = icons[idx];

  return (
    <section id="servicos" className="relative scroll-mt-20" data-tone="light">
      {/* Desktop — cena fixada */}
      <div ref={ref} onPointerMove={onMove} className="relative hidden h-[620vh] lg:block">
        <div className="eco-bg sticky top-0 h-[100svh] overflow-hidden">
          <div className="absolute left-[5vw] top-[7.5rem] z-10 max-w-[28rem]">
            <p className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ds-accent-text)]"><span className="h-px w-8 bg-current" />{c.eyebrow}</p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2.4rem,4.4vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.045em]">
              {c.title[0]}<br /><span className="text-[var(--color-ds-orange-500)]">{c.title[1]}</span>
            </h2>
          </div>

          {/* Módulo ativo: descrição sempre visível */}
          <div className="absolute bottom-[9svh] left-[5vw] z-10 w-[min(26rem,34vw)]">
            <AnimatePresence mode="wait">
              <m.div key={idx} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.4, ease: ease.out }}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--color-ds-orange-50)] text-[var(--color-ds-orange-700)] ring-1 ring-[rgba(255,106,0,0.25)]"><ActiveIcon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" /></span>
                <p className="mt-4 font-mono text-xs text-[var(--ds-accent-text)]">{String(idx + 1).padStart(2, "0")} / 07</p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-[1.9rem] font-bold tracking-[-0.03em]">{items[idx].t}</h3>
                <p className="mt-2 text-[1.0625rem] leading-relaxed text-[var(--ds-text-soft)]">{items[idx].d}</p>
              </m.div>
            </AnimatePresence>
          </div>

          {/* Mapa orbital 3D */}
          <div className="absolute inset-y-0 right-0 w-[64vw]" style={{ perspective: 1400 }}>
            <m.div style={{ rotateY: ry }} className="absolute inset-[9%_4%_9%_4%]">
              <m.div style={{ rotateX: rx }} className="eco-orbit">
                <div className="eco-ring" />
                <div className="eco-ring eco-ring-b" />
              </m.div>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
                {Array.from({ length: N }, (_, i) => <Link key={i} i={i} p={p} />)}
              </svg>
              <div className="eco-core"><span>{c.core}</span></div>
              {items.map((s, i) => <Node key={s.t} i={i} p={p} name={s.t} active={i === idx} reduce={reduce} />)}
            </m.div>
          </div>
        </div>
      </div>

      {/* Mobile / tablet — linha do tempo vertical */}
      <div className="eco-bg px-5 py-20 sm:px-10 lg:hidden">
        <p className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ds-accent-text)]"><span className="h-px w-8 bg-current" />{c.eyebrow}</p>
        <h2 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2.2rem,9vw,3.4rem)] font-extrabold leading-[0.98] tracking-[-0.045em]">
          {c.title[0]} <span className="text-[var(--color-ds-orange-500)]">{c.title[1]}</span>
        </h2>
        <ol className="eco-line mt-10">
          {items.map((s, i) => {
            const Icon = icons[i];
            return (
              <m.li
                key={s.t}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: i % 2 ? 60 : -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.7, ease: ease.out }}
                className="eco-step"
              >
                <span className="eco-dot"><Icon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" /></span>
                <div className="eco-card">
                  <p className="font-mono text-xs text-[var(--ds-accent-text)]">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold tracking-[-0.03em]">{s.t}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--ds-text-soft)]">{s.d}</p>
                  <div className="svc-stage mt-4 !h-[9.5rem]"><Viz i={i} /></div>
                </div>
              </m.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
