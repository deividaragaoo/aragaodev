"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { m, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, BarChart3, Boxes, Gauge, Receipt, ShoppingCart, TrendingUp, Users } from "lucide-react";
import { Button, Eyebrow } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { projects } from "@/lib/data";
import { useSectionProgress } from "../motion-bits";
import { homeCopy } from "../copy";
import "./scenes.css";

const icons = [BarChart3, ShoppingCart, Boxes, TrendingUp, Receipt, Users, Gauge];

/** Recorte literal da captura real (1600×1000). */
function Crop({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <span
      aria-hidden="true"
      className="block bg-no-repeat"
      style={{
        aspectRatio: `${w} / ${h}`,
        backgroundImage: "url(/projects/argo-pdv/screen.webp)",
        backgroundSize: `${(1600 / w) * 100}% auto`,
        backgroundPosition: `${(x / (1600 - w)) * 100}% ${(y / (1000 - h)) * 100}%`,
      }}
    />
  );
}

function useFloat(ex: MotionValue<number>, dx: number, dy: number, z: number) {
  return {
    x: useTransform(ex, (v) => v * dx),
    y: useTransform(ex, (v) => v * dy),
    z: useTransform(ex, (v) => v * z),
    opacity: useTransform(ex, [0, 0.25], [0, 1]),
  };
}

/**
 * Cena 07 — ARGO PDV. Apresentação de produto: o dashboard real fica em perspectiva e, ao rolar, "explode" em camadas
 * (recortes da captura real) em profundidades diferentes, enquanto a navegação lateral percorre os 7 módulos reais.
 */
export function ArgoScene() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].argo;
  const reduce = !!useReducedMotion();
  const argo = projects.find((x) => x.id === "argo-pdv")!;
  const ref = useRef<HTMLDivElement>(null);
  const p = useSectionProgress(ref);
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(p, "change", (v) => setIdx(Math.max(0, Math.min(6, Math.floor(v * 7.4)))));

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 55, damping: 18 });
  const sy = useSpring(py, { stiffness: 55, damping: 18 });
  const tY = useTransform(sx, [-1, 1], reduce ? [0, 0] : [-6, 6]);
  const tX = useTransform(sy, [-1, 1], reduce ? [0, 0] : [3, -3]);
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const ex = useTransform(p, [0.05, 0.55], reduce ? [0, 0] : [0, 1]); // fator de explosão
  const baseRY = useTransform(p, [0, 0.5], reduce ? [-16, -16] : [-4, -18]);
  const baseRX = useTransform(p, [0, 0.5], reduce ? [8, 8] : [2, 8]);
  const kpi = useFloat(ex, -50, -80, 140);
  const stock = useFloat(ex, 70, -70, 200);
  const flow = useFloat(ex, 70, 90, 160);
  const chart = useFloat(ex, -60, 90, 90);

  return (
    <section id="argo-pdv" className="ds-tone-dark scroll-mt-20" data-tone="dark">
      <div ref={ref} onPointerMove={onMove} className="relative lg:h-[360vh]">
        <div className="argo-bg relative overflow-hidden py-20 lg:sticky lg:top-0 lg:h-[100svh] lg:py-0">
          <span aria-hidden="true" className="argo-lines absolute inset-0" />
          <div className="relative mx-auto grid h-full max-w-[90rem] items-center gap-10 px-5 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:px-[4vw]">
            {/* Identidade + navegação de módulos */}
            <div className="lg:col-span-5 lg:pt-16">
              <Eyebrow>{c.eyebrow}</Eyebrow>
              <h2 className="mt-5 flex items-center gap-4" aria-label={`${argo.title} ${c.brand}`}>
                <Image src={argo.logo!} alt="" width={512} height={512} sizes="96px" className="h-14 w-14 shrink-0 drop-shadow-[0_0_28px_rgba(255,106,0,0.55)] sm:h-[4.5rem] sm:w-[4.5rem]" />
                <span className="font-[family-name:var(--font-display)] text-[clamp(2.4rem,5.6vw,4.4rem)] font-extrabold leading-none tracking-[-0.05em]">
                  ARGO <span className="text-[var(--color-ds-orange-500)]">PDV</span>
                  <span className="mt-2 block font-mono text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-[var(--ds-text-muted)]">{c.brand}</span>
                </span>
              </h2>
              <p className="mt-5 max-w-[30rem] text-[1.0625rem] leading-relaxed text-white/80">{c.lead}</p>

              <ul className="mt-6 grid gap-1">
                {c.modules.map((mod, i) => {
                  const Icon = icons[i];
                  const on = i === idx;
                  return (
                    <li key={mod.t}>
                      <button type="button" onClick={() => setIdx(i)} aria-current={on} className="ag-mod" data-on={on}>
                        <span className="ag-ico"><Icon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" /></span>
                        <span className="flex-1 text-left">
                          <span className="block font-[family-name:var(--font-display)] text-base font-bold">{mod.t}</span>
                          <span className="ag-desc block text-[0.8125rem] leading-snug text-white/65">{mod.d}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-7">
                <Button size="lg" href={argo.url}>
                  {c.cta}
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </Button>
              </div>
            </div>

            {/* Dashboard real em perspectiva — explode em camadas */}
            <div className="relative lg:col-span-7" style={{ perspective: 1500 }}>
              <m.div style={{ rotateY: tY, rotateX: tX, transformStyle: "preserve-3d" }} className="relative mx-auto w-[94%] lg:w-[92%]">
                <m.div style={{ rotateY: baseRY, rotateX: baseRX, transformStyle: "preserve-3d" }} className="argo-laptop">
                  <div className="argo-lid">
                    <div className="argo-screen">
                      <Image src={argo.screen} alt={c.alt} fill sizes="(min-width: 1024px) 52vw, 94vw" quality={80} className="object-cover object-left-top" />
                    </div>
                  </div>
                  <div className="argo-base" aria-hidden="true" />
                </m.div>
                <m.div aria-hidden="true" style={kpi} className="argo-float absolute -left-4 top-[2%] hidden w-[30%] sm:block"><Crop x={316} y={150} w={420} h={150} /></m.div>
                <m.div aria-hidden="true" style={stock} className="argo-float absolute -right-4 top-[6%] hidden w-[28%] sm:block"><Crop x={930} y={330} w={620} h={260} /></m.div>
                <m.div aria-hidden="true" style={flow} className="argo-float absolute -right-2 bottom-[2%] hidden w-[30%] sm:block"><Crop x={930} y={614} w={620} h={326} /></m.div>
                <m.div aria-hidden="true" style={chart} className="argo-float absolute -left-2 bottom-[-2%] hidden w-[22%] sm:block"><Crop x={316} y={330} w={590} h={610} /></m.div>
              </m.div>
              <p className="mt-10 text-center font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-white/40">{c.floats.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
