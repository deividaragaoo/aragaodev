"use client";

import { useState } from "react";
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Cable, Globe, Layers, Settings2, ShoppingBag, Smartphone, Workflow } from "lucide-react";
import { usePreferences } from "@/components/providers/SitePreferences";
import { ease } from "@/lib/motion";
import { Reveal } from "../motion-bits";
import { homeCopy } from "../copy";
import { sceneCopy } from "./copy";
import { Viz } from "./service-viz";
import "./scenes.css";

const icons = [Globe, Settings2, Smartphone, ShoppingBag, Workflow, Layers, Cable];
const N = 7;
// Posição de cada módulo numa elipse (centro 50/50)
const pos = (i: number) => {
  const a = ((i * 360) / N - 90) * (Math.PI / 180);
  return { x: 50 + 39 * Math.cos(a), y: 50 + 36 * Math.sin(a) };
};

/**
 * Cena 05 — Services Ecosystem (rolagem nativa). Desktop: lista completa dos 7 serviços (nome + descrição sempre visíveis)
 * ao lado do mapa orbital; os módulos entram por lados alternados ao aparecer na tela e se ligam ao núcleo.
 * Passar o mouse / focar um serviço destaca o módulo no mapa. Mobile: linha do tempo vertical.
 */
export function EcosystemScene() {
  const { locale } = usePreferences();
  const items = homeCopy[locale].services.items;
  const c = sceneCopy[locale].eco;
  const reduce = !!useReducedMotion();
  const [idx, setIdx] = useState(0);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 50, damping: 18 });
  const sy = useSpring(py, { stiffness: 50, damping: 18 });
  const ry = useTransform(sx, [-1, 1], reduce ? [0, 0] : [-9, 9]);
  const rx = useTransform(sy, [-1, 1], reduce ? [60, 60] : [66, 54]);
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  return (
    <section id="servicos" className="relative scroll-mt-20" data-tone="light">
      {/* Desktop — lista + mapa orbital */}
      <div className="eco-bg hidden lg:block">
        <div className="mx-auto grid max-w-[90rem] grid-cols-12 items-center gap-6 px-[5vw] py-24">
          <div className="col-span-5">
            <Reveal dir="left">
              <p className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ds-accent-text)]"><span className="h-px w-8 bg-current" />{c.eyebrow}</p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2.2rem,3.5vw,3.8rem)] font-extrabold leading-[0.98] tracking-[-0.045em]">
                {c.title[0]}<br /><span className="text-[var(--color-ds-orange-500)]">{c.title[1]}</span>
              </h2>
            </Reveal>
            <ol className="mt-8 grid gap-1">
              {items.map((s, i) => {
                const Icon = icons[i];
                return (
                  <Reveal as="li" dir="left" delay={i * 0.05} key={s.t}>
                    <button type="button" className="eco-item" data-on={i === idx} onMouseEnter={() => setIdx(i)} onFocus={() => setIdx(i)} onClick={() => setIdx(i)}>
                      <span className="eco-item-ico"><Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" /></span>
                      <span className="block text-left">
                        <span className="block font-[family-name:var(--font-display)] text-[1.15rem] font-bold tracking-[-0.02em]">{s.t}</span>
                        <span className="mt-0.5 block text-[0.9375rem] leading-snug text-[var(--ds-text-soft)]">{s.d}</span>
                      </span>
                    </button>
                  </Reveal>
                );
              })}
            </ol>
          </div>

          {/* Mapa orbital 3D */}
          <Reveal dir="fade" className="eco-stage col-span-7" onPointerMove={onMove} aria-hidden="true" style={{ perspective: 1400 }}>
            <m.div style={{ rotateY: ry }} className="absolute inset-[4%]">
              <m.div style={{ rotateX: rx }} className="eco-orbit">
                <div className="eco-ring" />
                <div className="eco-ring eco-ring-b" />
              </m.div>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                {Array.from({ length: N }, (_, i) => {
                  const { x, y } = pos(i);
                  return <path key={i} d={`M50 50 L${x} ${y}`} className="eco-link" style={{ ["--i" as string]: i }} />;
                })}
              </svg>
              <div className="eco-core"><span>{c.core}</span></div>
              {items.map((s, i) => {
                const Icon = icons[i];
                const { x, y } = pos(i);
                return (
                  <Reveal key={s.t} dir={i % 2 ? "right" : "left"} delay={0.25 + i * 0.09} className="absolute" style={{ left: `${x}%`, top: `${y}%`, translate: "-50% -50%" }}>
                    <div className="eco-node" data-on={i === idx}>
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                      <span>{s.t}</span>
                    </div>
                  </Reveal>
                );
              })}
            </m.div>
          </Reveal>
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
