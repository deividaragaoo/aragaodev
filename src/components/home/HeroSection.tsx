"use client";

import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { CharacterShot } from "@/components/scene/CharacterShot";
import { EqBars, Gauge, HoloPanel, NodeGraph } from "@/components/scene/hud";
import { Particles } from "@/components/scene/Particles";
import { ease } from "@/lib/motion";
import { HomeLogo } from "./HomeLogo";
import { RevealText } from "./motion-bits";
import { homeCopy } from "./copy";
import "@/components/scene/scene.css";

/**
 * Cena 01 — abertura cinematográfica em ambiente 3D (CSS 3D + SVG + canvas).
 * Ordem: ambiente (piso, anéis) → linhas e partículas → painéis HUD → logomarca → título → personagem → botões.
 * Começa quando a tela de seleção fecha (`ready`). O conteúdo é interativo desde o início.
 */
export function HeroSection({ onRequestContact, ready }: { onRequestContact: () => void; ready: boolean }) {
  const { locale } = usePreferences();
  const c = homeCopy[locale].hero;
  const reduce = useReducedMotion();

  // Câmera reage ao mouse (desktop). No toque/mobile permanece estática.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 18, mass: 0.6 });
  const rotY = useTransform(sx, [-1, 1], reduce ? [0, 0] : [-9, 9]);
  const rotX = useTransform(sy, [-1, 1], reduce ? [0, 0] : [6, -6]);
  const charX = useTransform(sx, [-1, 1], reduce ? [0, 0] : [-10, 10]);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const fade = (delay: number, y = 18) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.8, delay: reduce ? 0 : delay, ease: ease.out },
  });
  const d = (s: number) => ({ ["--d" as string]: `${s}s` });

  return (
    <section id="inicio" className="relative isolate overflow-hidden" onPointerMove={onMove} onPointerLeave={onLeave}>
      {/* 1 · Ambiente */}
      <m.div aria-hidden="true" className="home-hero-bg absolute inset-0 -z-20" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ duration: 1, ease: ease.out }} />
      <m.div aria-hidden="true" className="home-grid absolute inset-0 -z-10" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ duration: 1.4, delay: 0.2 }} />
      {/* 2 · Partículas */}
      <m.div aria-hidden="true" className="absolute inset-0 -z-10" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ duration: 1.4, delay: 0.5 }}>
        <Particles className="h-full w-full" />
      </m.div>

      <div className="mx-auto grid min-h-[100svh] max-w-[90rem] grid-cols-1 gap-x-6 px-4 pb-0 pt-24 sm:px-8 md:pt-28 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:pb-10 lg:pt-24">
        {/* Cabeçalho: logo, selo e título de grande impacto */}
        <div className="relative z-10 lg:col-span-12 lg:text-center">
          <m.div {...fade(0.9)} className="lg:flex lg:justify-center">
            <HomeLogo priority className="h-9 sm:h-12" />
          </m.div>
          <m.p {...fade(1.05)} className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--ds-border-strong)] bg-white/70 px-3.5 py-2 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-[var(--ds-text-soft)] backdrop-blur sm:gap-2.5 sm:px-4 sm:text-[0.6875rem] sm:tracking-[0.16em]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-ds-orange-500)] shadow-[0_0_0_4px_rgba(255,106,0,0.2)]" />
            {c.badge}
          </m.p>
          <RevealText
            as="h1"
            lines={c.lines}
            accent={c.accent}
            active={ready}
            delay={1.15}
            step={0.07}
            className="mx-auto mt-5 max-w-[66rem] text-balance font-[family-name:var(--font-display)] text-[clamp(2rem,8.3vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[var(--ds-text)] md:text-[clamp(2.6rem,6.2vw,4.4rem)] lg:text-[clamp(2.8rem,4.2vw,4.6rem)] lg:leading-[0.98] lg:[&>span:nth-child(-n+3)]:inline"
          />
        </div>

        {/* Chamada + botões */}
        <div className="relative z-10 mt-5 lg:order-3 lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-end lg:pb-6">
          <m.p {...fade(2.0)} className="ds-lead max-w-[30rem] lg:max-w-[23rem]">{c.lead}</m.p>
          <m.div {...fade(2.3)} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={onRequestContact}>
              {c.start}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button size="lg" variant="outline" href="#projetos">{c.work}</Button>
          </m.div>
        </div>

        {/* Diferenciais */}
        <m.ul {...fade(2.5)} className="relative z-10 hidden lg:order-4 lg:col-span-4 lg:col-start-9 lg:row-start-2 lg:flex lg:flex-col lg:items-end lg:gap-2.5 lg:self-end lg:pb-8">
          {c.benefits.map((b) => (
            <li key={b} className="inline-flex items-center gap-2 text-[0.875rem] font-medium text-[var(--ds-text-soft)]">
              {b}
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--color-ds-orange-100)] text-[var(--color-ds-orange-700)]">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
              </span>
            </li>
          ))}
        </m.ul>

        {/* Palco 3D */}
        <div className="relative z-0 mt-4 flex justify-center lg:order-2 lg:col-span-12 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:items-end">
          <div className="h3d w-[min(94%,25rem)] md:w-[min(74%,30rem)] max-lg:md:w-[min(90%,34rem)] lg:w-[min(100%,min(36rem,calc((100svh-23rem)*0.9)))]" data-ready={ready}>
            <div className="relative aspect-[1/1.04] md:aspect-[4/5] lg:aspect-[1/1.02]">
              <m.div className="h3d-world" style={{ rotateX: rotX, rotateY: rotY }}>
                <span className="h3d-floor h3d-in" style={d(0)} aria-hidden="true" />
                <span className="h3d-core-glow h3d-in" style={d(0.2)} aria-hidden="true" />
                <div className="h3d-gyro" aria-hidden="true">
                  <span className="h3d-ring h3d-in" data-r="a" style={d(0.35)}><i className="h3d-node" /></span>
                  <span className="h3d-ring h3d-in" data-r="b" style={d(0.5)} />
                  <span className="h3d-ring h3d-in" data-r="c" style={d(0.65)}><i className="h3d-node" style={{ top: "auto", bottom: -5 }} /></span>
                </div>

                {/* 5 · Linhas de conexão */}
                <svg className="h3d-lines conn h3d-in hidden md:block" style={d(0.9)} viewBox="0 0 100 125" aria-hidden="true">
                  <path d="M20 20 C32 24, 40 34, 47 46" />
                  <path d="M82 36 C70 38, 62 42, 55 50" />
                  <path d="M17 100 C30 92, 40 80, 46 66" />
                  <circle cx="47" cy="46" r="1.1" />
                  <circle cx="55" cy="50" r="1.1" />
                  <circle cx="46" cy="66" r="1.1" />
                </svg>

                {/* 6 · Personagem (a câmera o desloca levemente) */}
                <m.div className="h3d-char" style={{ x: charX }}>
                  <m.div
                    className="w-[68%] max-md:w-[84%]"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 50 }}
                    animate={ready ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: 1.2, delay: reduce ? 0 : 1.6, ease: ease.out }}
                  >
                    <CharacterShot shot="bust" sizes="(min-width: 768px) 1px, 80vw" className="[mask-image:linear-gradient(to_bottom,#000_80%,transparent)] md:hidden" />
                    <CharacterShot shot="full" sizes="(min-width: 1024px) 24rem, 50vw" className="hidden drop-shadow-[0_30px_36px_rgba(22,23,26,0.35)] md:block" />
                  </m.div>
                </m.div>

                {/* 3 · HUD */}
                <div className="h3d-panel hidden lg:block" style={{ left: "-7%", top: "7%", width: "10.4rem" }}>
                  <div className="h3d-in" style={d(1.0)}>
                    <div className="h3d-float">
                      <HoloPanel label="Development system" status="Active" tone="light"><EqBars /></HoloPanel>
                    </div>
                  </div>
                </div>
                <div className="h3d-panel hidden lg:block" style={{ right: "-9%", top: "29%", width: "10.8rem" }}>
                  <div className="h3d-in" style={d(1.15)}>
                    <div className="h3d-float" style={{ animationDelay: "-2.4s" }}>
                      <HoloPanel label="Automation engine" status="Online" tone="light"><NodeGraph /></HoloPanel>
                    </div>
                  </div>
                </div>
                <div className="h3d-panel hidden lg:block" style={{ right: "-22%", bottom: "6%", width: "10.6rem" }}>
                  <div className="h3d-in" style={d(1.3)}>
                    <div className="h3d-float" style={{ animationDelay: "-4.4s" }}>
                      <HoloPanel label="Performance" status="Optimized" tone="light">
                        <div className="flex items-center gap-3"><Gauge /><span className="text-[0.5625rem] uppercase leading-relaxed tracking-[0.14em] opacity-70">Core<br />Web Vitals</span></div>
                      </HoloPanel>
                    </div>
                  </div>
                </div>
              </m.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
