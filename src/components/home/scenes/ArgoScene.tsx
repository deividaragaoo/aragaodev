"use client";

import { useState } from "react";
import Image from "next/image";
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, BarChart3, Boxes, Gauge, Receipt, ShoppingCart, TrendingUp, Users } from "lucide-react";
import { Button, Eyebrow } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { projects } from "@/lib/data";
import { Reveal } from "../motion-bits";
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

/** Camada "explodida": sai do dashboard para uma profundidade própria quando a cena entra na tela (transição CSS). */
function Float({ dx, dy, z, className, children }: { dx: number; dy: number; z: number; className: string; children: React.ReactNode }) {
  return (
    <div aria-hidden="true" className={`argo-float ag-float absolute ${className}`} style={{ ["--dx" as string]: `${dx}px`, ["--dy" as string]: `${dy}px`, ["--dz" as string]: `${z}px` }}>
      {children}
    </div>
  );
}

/**
 * Cena 07 — ARGO PDV (rolagem nativa). O dashboard real fica em perspectiva e, ao entrar na tela, "explode" em camadas
 * (recortes da captura real) em profundidades diferentes. Os 7 módulos reais ficam sempre visíveis com suas descrições.
 */
export function ArgoScene() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].argo;
  const reduce = !!useReducedMotion();
  const argo = projects.find((x) => x.id === "argo-pdv")!;
  const [idx, setIdx] = useState(0);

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

  return (
    <section id="argo-pdv" className="ds-tone-dark scroll-mt-20" data-tone="dark">
      <div onPointerMove={onMove} className="relative">
        <div className="argo-bg relative overflow-hidden py-20 lg:py-28">
          <span aria-hidden="true" className="argo-lines absolute inset-0" />
          <div className="relative mx-auto grid max-w-[90rem] items-center gap-10 px-5 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:px-[4vw]">
            {/* Identidade + navegação de módulos */}
            <Reveal dir="left" className="lg:col-span-5">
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
            </Reveal>

            {/* Dashboard real em perspectiva — explode em camadas */}
            <Reveal dir="right" className="ag-stage relative lg:col-span-7" style={{ perspective: 1500 }}>
              <m.div style={{ rotateY: tY, rotateX: tX, transformStyle: "preserve-3d" }} className="relative mx-auto w-[94%] lg:w-[92%]">
                <div className="argo-laptop" style={{ transform: "rotateY(-16deg) rotateX(8deg)", transformStyle: "preserve-3d" }}>
                  <div className="argo-lid">
                    <div className="argo-screen">
                      <Image src={argo.screen} alt={c.alt} fill sizes="(min-width: 1024px) 52vw, 94vw" quality={80} className="object-cover object-left-top" />
                    </div>
                  </div>
                  <div className="argo-base" aria-hidden="true" />
                </div>
                <Float dx={-50} dy={-80} z={140} className="-left-4 top-[2%] hidden w-[30%] sm:block"><Crop x={316} y={150} w={420} h={150} /></Float>
                <Float dx={70} dy={-70} z={200} className="-right-4 top-[6%] hidden w-[28%] sm:block"><Crop x={930} y={330} w={620} h={260} /></Float>
                <Float dx={70} dy={90} z={160} className="-right-2 bottom-[2%] hidden w-[30%] sm:block"><Crop x={930} y={614} w={620} h={326} /></Float>
                <Float dx={-60} dy={90} z={90} className="-left-2 bottom-[-2%] hidden w-[22%] sm:block"><Crop x={316} y={330} w={590} h={610} /></Float>
              </m.div>
              <p className="mt-10 text-center font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-white/40">{c.floats.note}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
