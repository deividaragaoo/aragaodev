"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Cable, Globe, Layers, Settings2, ShoppingBag, Smartphone, Workflow } from "lucide-react";
import { Container, Eyebrow } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { EqBars, Gauge, Layers as LayersViz, NodeGraph, Sparkline } from "@/components/scene/hud";
import { ease } from "@/lib/motion";
import { RevealText } from "./motion-bits";
import { homeCopy } from "./copy";

const icons = [Globe, Settings2, Smartphone, ShoppingBag, Workflow, Layers, Cable];

/** Composição ilustrativa por módulo (sem dados reais). */
function Viz({ i }: { i: number }) {
  switch (i) {
    case 0:
      return (
        <div className="sv-browser">
          <div className="sv-bar"><i /><i /><i /></div>
          <div className="sv-hero" />
          <div className="sv-cols"><i /><i /><i /></div>
        </div>
      );
    case 1:
      return (
        <div className="sv-split"><NodeGraph /><LayersViz /></div>
      );
    case 2:
      return (
        <div className="sv-phones">
          <div className="sv-phone"><i /><i /><i /><b /></div>
          <div className="sv-phone sv-phone-b"><i /><b /><i /></div>
        </div>
      );
    case 3:
      return (
        <div className="sv-shop">
          <div className="sv-steps"><i data-on /><i data-on /><i /></div>
          <Sparkline />
          <div className="sv-bag"><ShoppingBag strokeWidth={1.4} /></div>
        </div>
      );
    case 4:
      return (
        <div className="sv-flow">
          {[0, 1, 2, 3].map((n) => <span key={n} className="sv-node" />)}
          <span className="sv-wire" />
          <span className="sv-dot" />
        </div>
      );
    case 5:
      return (
        <div className="sv-split"><LayersViz /><Gauge /></div>
      );
    default:
      return (
        <div className="sv-api">
          <span className="sv-box">{"{ }"}</span>
          <span className="sv-link"><i /><i /><i /></span>
          <span className="sv-box">{"</>"}</span>
          <EqBars n={8} className="sv-eq" />
        </div>
      );
  }
}

export function ServicesSection() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].services;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const cur = c.items[active];
  const Icon = icons[active];

  return (
    <section id="servicos" className="ds-section ds-tone-dark argo-bg relative scroll-mt-20 overflow-hidden" data-tone="dark">
      <span aria-hidden="true" className="argo-lines absolute inset-0" />
      <Container size="xl" className="relative">
        <div className="max-w-3xl">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <RevealText lines={[c.title]} className="ds-h1 mt-5 !text-[clamp(1.9rem,4.4vw,3.6rem)]" />
          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: ease.out }}
            className="ds-lead mt-5 max-w-xl"
          >
            {c.lead}
          </m.p>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Seletor de módulos (toque/clique/teclado); no mobile cada módulo abre seu conteúdo logo abaixo */}
          <ul role="tablist" aria-label={c.eyebrow} className="lg:col-span-5">
            {c.items.map((s, i) => {
              const I = icons[i];
              const on = i === active;
              return (
                <li key={s.t} className="border-b border-white/10 first:border-t">
                  <button
                    type="button"
                    role="tab"
                    id={`svc-tab-${i}`}
                    aria-selected={on}
                    aria-controls="svc-panel"
                    onClick={() => setActive(i)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                    onFocus={() => setActive(i)}
                    className="svc-row group flex w-full items-center gap-4 py-4 text-left lg:py-5"
                    data-on={on}
                  >
                    <span className="font-mono text-xs text-white/40 group-data-[on=true]:text-[var(--color-ds-orange-400)]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-[family-name:var(--font-display)] text-[clamp(1.25rem,2.4vw,1.9rem)] font-bold leading-tight tracking-[-0.03em] text-white/65 transition-colors group-data-[on=true]:text-white">
                      {s.t}
                    </span>
                    <I className="ml-auto h-5 w-5 shrink-0 text-white/30 transition-colors group-data-[on=true]:text-[var(--color-ds-orange-400)]" strokeWidth={1.8} aria-hidden="true" />
                  </button>
                  {/* mobile: conteúdo do módulo selecionado, inline */}
                  {on && (
                    <div className="pb-6 lg:hidden">
                      <div className="svc-stage"><Viz i={i} /></div>
                      <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/75">{s.d}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Palco 3D (desktop) */}
          <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${active}`} className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-28" style={{ perspective: 1400 }}>
              <AnimatePresence mode="wait">
                <m.div
                  key={active}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, rotateY: -14, x: 40, scale: 0.96 }}
                  animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, rotateY: 10, x: -30 }}
                  transition={{ duration: 0.45, ease: ease.out }}
                  className="svc-slab"
                >
                  <span className="svc-slab-ico"><Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" /></span>
                  <div className="svc-stage"><Viz i={active} /></div>
                  <h3 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em]">{cur.t}</h3>
                  <p className="mt-3 max-w-[34rem] text-[1.0625rem] leading-relaxed text-white/75">{cur.d}</p>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
