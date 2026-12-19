"use client";

import { useRef, useState } from "react";
import { m, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { usePreferences } from "@/components/providers/SitePreferences";
import { CharacterShot } from "@/components/scene/CharacterShot";
import { EqBars, Gauge, HoloPanel, Layers, NodeGraph, Sparkline } from "@/components/scene/hud";
import { useSectionProgress } from "./motion-bits";
import "@/components/scene/scene.css";

const copy = {
  pt: {
    eyebrow: "Central tecnológica",
    title: ["Tecnologia complexa,", "entregue com simplicidade."],
    note: "Elementos visuais ilustrativos",
    panels: {
      dev: ["Development system", "Active"],
      sol: ["Digital solutions", ""],
      auto: ["Automation engine", "Online"],
      arch: ["System architecture", ""],
      perf: ["Performance", "Optimized"],
      log: ["Pipeline", "Ready"],
    },
    sol: ["Sites", "Sistemas", "Aplicativos"],
  },
  en: {
    eyebrow: "Tech control room",
    title: ["Complex technology,", "delivered with simplicity."],
    note: "Illustrative visual elements",
    panels: {
      dev: ["Development system", "Active"],
      sol: ["Digital solutions", ""],
      auto: ["Automation engine", "Online"],
      arch: ["System architecture", ""],
      perf: ["Performance", "Optimized"],
      log: ["Pipeline", "Ready"],
    },
    sol: ["Websites", "Systems", "Apps"],
  },
} as const;

/** Janela de entrada controlada pela rolagem: o painel "vem do fundo" (escala + deslocamento). */
function Win({ p, at, side, className, style, children }: { p: MotionValue<number>; at: number; side: -1 | 1; className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const opacity = useTransform(p, [at, at + 0.09], [0, 1]);
  const scale = useTransform(p, [at, at + 0.12], reduce ? [1, 1] : [0.7, 1]);
  const x = useTransform(p, [at, at + 0.12], reduce ? [0, 0] : [side * -60, 0]);
  return (
    <m.div className={className} style={{ ...style, opacity, scale, x }}>
      {children}
    </m.div>
  );
}

function Line({ p, at, d }: { p: MotionValue<number>; at: number; d: string }) {
  const pathLength = useTransform(p, [at, at + 0.14], [0, 1]);
  return <m.path d={d} style={{ pathLength }} />;
}

/**
 * Transição T1 + Cena 02: a rolagem escurece o ambiente, a "câmera" se aproxima do personagem
 * e os painéis da central tecnológica entram em profundidade. Sticky ≈ 1,4 telas de rolagem.
 */
export function CentralScene() {
  const { locale } = usePreferences();
  const c = copy[locale];
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const p = useSectionProgress(ref);

  const dark = useTransform(p, [0, 0.2], [0, 1]);
  const charOpacity = useTransform(p, [0.02, 0.14], [0, 1]);
  const charScale = useTransform(p, [0.04, 0.5], reduce ? [1, 1] : [0.72, 1.04]);
  const charY = useTransform(p, [0.04, 0.5], reduce ? [0, 0] : [60, 0]);
  const worldScale = useTransform(p, [0, 0.6], reduce ? [1, 1] : [0.7, 1.2]);
  const titleOpacity = useTransform(p, [0.14, 0.26], [0, 1]);
  const titleY = useTransform(p, [0.14, 0.26], reduce ? [0, 0] : [30, 0]);
  const noteOpacity = useTransform(p, [0.7, 0.8], [0, 1]);

  // Mobile: um painel por vez
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(p, "change", (v) => {
    const i = v < 0.28 ? -1 : Math.min(5, Math.floor(((v - 0.28) / 0.6) * 6));
    setIdx((cur) => (cur === i ? cur : i));
  });

  const panels = {
    dev: <HoloPanel label={`${c.panels.dev[0]}`} status={c.panels.dev[1]}><EqBars n={14} /></HoloPanel>,
    sol: (
      <HoloPanel label={c.panels.sol[0]}>
        <ul className="space-y-1 text-[0.6875rem] tracking-wide">
          {c.sol.map((s, i) => (
            <li key={s} className="flex items-center gap-2"><span className="text-[#ff8a2a]">0{i + 1}</span>{s}</li>
          ))}
        </ul>
        <Sparkline className="mt-2" />
      </HoloPanel>
    ),
    auto: <HoloPanel label={c.panels.auto[0]} status={c.panels.auto[1]}><NodeGraph /></HoloPanel>,
    arch: <HoloPanel label={c.panels.arch[0]}><Layers /></HoloPanel>,
    perf: (
      <HoloPanel label={c.panels.perf[0]} status={c.panels.perf[1]}>
        <div className="flex items-center gap-3"><Gauge /><span className="text-[0.5625rem] uppercase leading-relaxed tracking-[0.14em] opacity-70">Core<br />Web Vitals</span></div>
      </HoloPanel>
    ),
    log: (
      <HoloPanel label={c.panels.log[0]} status={c.panels.log[1]}>
        <ul className="space-y-1 text-[0.6875rem] tracking-wide text-white/80">
          <li><span className="text-[#ff8a2a]">▸</span> design</li>
          <li><span className="text-[#ff8a2a]">▸</span> code</li>
          <li><span className="text-[#ff8a2a]">▸</span> deploy<span className="ml-1 inline-block h-3 w-1.5 translate-y-0.5 animate-pulse bg-[#ff8a2a]" /></li>
        </ul>
      </HoloPanel>
    ),
  };
  const order = ["dev", "sol", "auto", "arch", "perf", "log"] as const;

  return (
    <section id="central" ref={ref} className="relative h-[250vh] max-md:h-[210vh]" aria-label={c.eyebrow}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[#f7f5f1]">
        {/* ambiente escuro (escurece com a rolagem) */}
        <m.div aria-hidden="true" className="argo-bg absolute inset-0" style={{ opacity: dark }} />
        <m.div aria-hidden="true" className="argo-lines absolute inset-0" style={{ opacity: dark }} />

        {/* câmera: piso e anéis crescem ao nos aproximarmos */}
        <m.div aria-hidden="true" className="h3d absolute inset-0" data-ready="true" style={{ scale: worldScale }}>
          <div className="h3d-world">
            <span className="h3d-floor" />
            <div className="h3d-gyro" style={{ top: "62%", width: "min(92vh, 80vw)", marginLeft: "calc(min(92vh, 80vw) / -2)", marginTop: "calc(min(92vh, 80vw) / -2)" }}>
              <span className="h3d-ring" data-r="a" />
              <span className="h3d-ring" data-r="b" style={{ borderColor: "rgba(255,255,255,0.28)" }} />
              <span className="h3d-ring" data-r="c" />
            </div>
          </div>
        </m.div>

        {/* título */}
        <m.div style={{ opacity: titleOpacity, y: titleY }} className="absolute inset-x-0 top-[13%] z-10 px-5 text-center text-white md:top-[10%]">
          <p className="ds-eyebrow !text-[#ff8a2a]">{c.eyebrow}</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-[family-name:var(--font-display)] text-[clamp(1.7rem,4.2vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">
            {c.title[0]} <span className="block text-[#ff8a2a]">{c.title[1]}</span>
          </h2>
        </m.div>

        {/* linhas de conexão (desktop) */}
        <svg className="conn absolute inset-0 z-[5] hidden h-full w-full md:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <Line p={p} at={0.3} d="M21 30 C30 32, 38 45, 45 58" />
          <Line p={p} at={0.36} d="M21 55 C30 56, 38 58, 44 62" />
          <Line p={p} at={0.42} d="M23 78 C32 76, 40 70, 45 66" />
          <Line p={p} at={0.33} d="M76 29 C68 33, 62 45, 56 58" />
          <Line p={p} at={0.39} d="M78 54 C70 56, 63 58, 57 62" />
          <Line p={p} at={0.45} d="M75 79 C67 76, 61 70, 56 66" />
        </svg>

        {/* personagem: close no torso e símbolo A */}
        <m.div style={{ opacity: charOpacity, scale: charScale, y: charY }} className="absolute bottom-[-3%] left-1/2 z-[6] w-[min(100vw,25rem)] -translate-x-1/2 origin-bottom md:w-[min(54vh,31rem)]">
          <CharacterShot shot="bust" sizes="(min-width: 768px) 32rem, 100vw" className="drop-shadow-[0_0_60px_rgba(255,106,0,0.35)]" />
        </m.div>

        {/* painéis — desktop */}
        <div className="absolute inset-0 z-10 mx-auto hidden max-w-[88rem] md:block">
          <Win p={p} at={0.28} side={-1} className="absolute w-[15rem]" style={{ left: "3%", top: "24%" }}>{panels.dev}</Win>
          <Win p={p} at={0.34} side={-1} className="absolute w-[15rem]" style={{ left: "1%", top: "49%" }}>{panels.arch}</Win>
          <Win p={p} at={0.4} side={-1} className="absolute w-[14rem]" style={{ left: "5%", top: "71%" }}>{panels.sol}</Win>
          <Win p={p} at={0.31} side={1} className="absolute w-[15rem]" style={{ right: "3%", top: "22%" }}>{panels.auto}</Win>
          <Win p={p} at={0.37} side={1} className="absolute w-[14rem]" style={{ right: "1%", top: "47%" }}>{panels.perf}</Win>
          <Win p={p} at={0.43} side={1} className="absolute w-[13rem]" style={{ right: "5%", top: "72%" }}>{panels.log}</Win>
        </div>

        {/* painel único — mobile */}
        <div className="absolute inset-x-4 top-[30%] z-10 md:hidden" aria-hidden="true">
          {idx >= 0 && (
            <m.div key={order[idx]} initial={{ opacity: 0, y: 18, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.45 }}>
              {panels[order[idx]]}
            </m.div>
          )}
        </div>

        <m.p style={{ opacity: noteOpacity }} className="absolute inset-x-0 bottom-3 z-10 text-center font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-white/45 max-md:hidden">
          {c.note}
        </m.p>
      </div>
    </section>
  );
}
