"use client";

import { m, useReducedMotion } from "framer-motion";
import { Cable, Globe, Layers, Settings2, ShoppingBag, Smartphone, Workflow } from "lucide-react";
import { Container, Eyebrow } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { ease } from "@/lib/motion";
import { EqBars, Gauge, Layers as LayersViz, NodeGraph, Sparkline } from "@/components/scene/hud";
import { RevealText } from "./motion-bits";
import { homeCopy } from "./copy";

const icons = [Globe, Settings2, Smartphone, ShoppingBag, Workflow, Layers, Cable];
const motifs = ["grid", "dots", "rings", "lines", "dots", "grid", "rings"] as const;
// Grade assimétrica (12 colunas no desktop)
const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-5",
  "lg:col-span-7",
];
// Direção de entrada variada para evitar repetição
const enter = [
  { x: -48, y: 0 },
  { x: 48, y: 0 },
  { x: 0, y: 48 },
  { x: 0, y: 64 },
  { x: 0, y: 48 },
  { x: -48, y: 24 },
  { x: 48, y: 24 },
];

function onMove(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
  if (e.pointerType === "mouse") {
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
    el.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 8}deg`);
  }
}
function onLeave(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

/** Mini-visual decorativo por módulo (ilustrativo, sem dados reais). */
function Vis({ i }: { i: number }) {
  switch (i) {
    case 0:
      return (
        <div className="svc-wire" aria-hidden="true">
          <i /><i /><i /><b />
        </div>
      );
    case 1: return <NodeGraph />;
    case 2:
      return (
        <div className="svc-phone" aria-hidden="true"><i /><i /><b /></div>
      );
    case 3: return <Sparkline />;
    case 4: return <Gauge />;
    case 5: return <LayersViz />;
    default: return <EqBars n={10} />;
  }
}

export function ServicesSection() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].services;
  const reduce = useReducedMotion();

  return (
    <section id="servicos" className="ds-section ds-tone-dark argo-bg relative scroll-mt-20 overflow-hidden" data-tone="dark">
      <span aria-hidden="true" className="argo-lines absolute inset-0" />
      <Container size="xl" className="relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <RevealText
              lines={[c.title]}
              className="ds-h1 mt-5 !text-[clamp(1.9rem,4.4vw,3.6rem)]"
            />
          </div>
          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: ease.out }}
            className="ds-lead lg:col-span-4"
          >
            {c.lead}
          </m.p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {c.items.map((s, i) => {
            const Icon = icons[i];
            const off = reduce ? { x: 0, y: 0 } : enter[i];
            return (
              <m.li
                key={s.t}
                initial={{ opacity: 0, ...off }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-6%" }}
                transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: ease.out }}
                className={`${spans[i]} ${i === 6 ? "sm:col-span-2" : ""}`}
              >
                <article
                  onPointerMove={onMove}
                  onPointerLeave={onLeave}
                  data-tone="dark"
                  data-i={i}
                  className="svc-card group flex h-full min-h-[15rem] flex-col justify-between"
                >
                  <span className="svc-motif" data-m={motifs[i]} aria-hidden="true" />
                  <span className="svc-vis" aria-hidden="true"><Vis i={i} /></span>
                  <div className="flex items-start justify-between">
                    <span className="svc-ico">
                      <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="svc-num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-10 sm:pr-[7.25rem]">
                    <h3 className="font-[family-name:var(--font-display)] text-[1.35rem] font-bold leading-tight tracking-[-0.025em] sm:text-[1.5rem]">
                      {s.t}
                    </h3>
                    <p className="svc-desc ds-small mt-3 max-w-[28rem] !text-[0.9375rem] !text-inherit opacity-80">{s.d}</p>
                    <span className="svc-bar mt-5 block" aria-hidden="true" />
                  </div>
                </article>
              </m.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
