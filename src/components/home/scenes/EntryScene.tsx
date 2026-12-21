"use client";

import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { CharacterArt } from "@/components/scene/CharacterShot";
import { EqBars, HoloPanel } from "@/components/scene/hud";
import { Particles } from "@/components/scene/Particles";
import { HomeLogo } from "../HomeLogo";
import { Reveal } from "../motion-bits";
import { homeCopy } from "../copy";
import { sceneCopy } from "./copy";
import "./scenes.css";

const FRAMES = 6;

/**
 * Cenas 01 + 02 — Digital Entry e The Digital World (rolagem NATIVA, sem seção fixada).
 * Hero: texto e botões já no HTML (animação curta por CSS), túnel de molduras em perspectiva e personagem.
 * Em seguida, a cena escura "mundo digital" com frases entrando por lados opostos ao rolar.
 */
export function EntryScene({ onRequestContact }: { onRequestContact: () => void; ready?: boolean }) {
  const { locale } = usePreferences();
  const hero = homeCopy[locale].hero;
  const c = sceneCopy[locale].entry;
  const reduce = useReducedMotion();

  // Cursor: parallax suave (somente mouse)
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 55, damping: 18 });
  const sy = useSpring(py, { stiffness: 55, damping: 18 });
  const tunX = useTransform(sx, [-1, 1], reduce ? [0, 0] : [-26, 26]);
  const tunY = useTransform(sy, [-1, 1], reduce ? [0, 0] : [-16, 16]);
  const charPx = useTransform(sx, [-1, 1], reduce ? [0, 0] : [-12, 12]);
  const panelPx = useTransform(sx, [-1, 1], reduce ? [0, 0] : [18, -18]);
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const d = (s: number) => ({ ["--d" as string]: `${s}s` });

  return (
    <>
      <section id="inicio" onPointerMove={onMove} className="relative h-[100svh] min-h-[34rem] overflow-hidden">
        <div aria-hidden="true" className="home-hero-bg absolute inset-0" />
        <div aria-hidden="true" className="absolute inset-0"><Particles className="h-full w-full" /></div>

        {/* Túnel arquitetônico em perspectiva (estático; só o cursor o move) */}
        <m.div aria-hidden="true" style={{ x: tunX, y: tunY }} className="et-tunnel">
          <div className="et-cam">
            {Array.from({ length: FRAMES }, (_, i) => (
              <div key={i} className="et-frame" style={{ transform: `translateZ(${-i * 320}px)`, opacity: 1 - i * 0.1 }} />
            ))}
          </div>
        </m.div>

        {/* Interface mínima em profundidade (direita) */}
        <m.div style={{ x: panelPx }} aria-hidden="true" className="absolute right-[6%] top-[19%] z-[3] hidden w-[11rem] lg:block">
          <div className="hero-in" style={d(0.5)}>
            <div className="h3d-float"><HoloPanel label="Development system" status="Active" tone="light"><EqBars /></HoloPanel></div>
          </div>
        </m.div>

        {/* Personagem — recorte por tela, uma única requisição */}
        <div className="absolute bottom-0 left-[1%] z-[4] w-[min(33vw,58svh)] max-lg:left-auto max-lg:right-[-8%] max-lg:top-[10%] max-lg:bottom-auto max-lg:w-[min(84vw,32rem)]">
          <m.div style={{ x: charPx }}>
           <div className="hero-in" style={d(0.1)}>
            <span aria-hidden="true" className="et-glow" />
            <CharacterArt
              priority
              desktop="full"
              mobile="bust"
              sizesDesktop="34vw"
              sizesMobile="84vw"
              className="relative lg:drop-shadow-[0_30px_40px_rgba(22,23,26,0.35)] max-lg:[mask-image:linear-gradient(to_bottom,#000_82%,transparent)]"
            />
           </div>
          </m.div>
        </div>

        {/* Logo, título editorial, chamada e botões — presentes no HTML inicial */}
        <div className="absolute inset-0 z-10">
          <div className="hero-in absolute left-4 top-[5.2rem] sm:left-8 lg:left-[4vw]" style={d(0.05)}>
            <HomeLogo priority className="h-8 sm:h-11" />
          </div>
          <div className="absolute bottom-[5svh] left-4 right-4 sm:left-8 sm:right-8 lg:left-[35vw] lg:right-[3vw]">
            <p className="hero-in mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--ds-border-strong)] bg-white/70 px-3.5 py-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-[var(--ds-text-soft)] sm:text-[0.6875rem]" style={d(0.1)}>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-ds-orange-500)] shadow-[0_0_0_4px_rgba(255,106,0,0.2)]" />
              {hero.badge}
            </p>
            <h1 className="hero-in font-[family-name:var(--font-display)] text-[clamp(1.85rem,8vw,3rem)] font-extrabold leading-[1.0] tracking-[-0.045em] text-[var(--ds-text)] sm:text-[clamp(2.4rem,6vw,3.6rem)] lg:text-[clamp(2.4rem,4.4vw,4.8rem)] lg:leading-[0.98]" style={d(0.15)}>
              {c.title.map((l) => (<span key={l} className="block">{l}{" "}</span>))}
              <span className="ds-grad-text block">{c.accent}</span>
            </h1>
            <p className="hero-in ds-lead mt-4 max-w-[34rem] max-lg:text-[0.9375rem]" style={d(0.25)}>{hero.lead}</p>
            <div className="hero-in mt-5 flex flex-col gap-3 sm:flex-row" style={d(0.32)}>
              <Button size="lg" onClick={onRequestContact}>
                {hero.start}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button size="lg" variant="outline" href="#projetos">{hero.work}</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Cena 02 — frases entram por lados opostos, ao rolar */}
      <section className="argo-bg relative overflow-hidden text-white" aria-label={c.worldTag}>
        <span aria-hidden="true" className="argo-lines absolute inset-0" />
        <div className="relative flex min-h-[78svh] flex-col justify-center px-5 py-24 sm:px-10 lg:px-[6vw]">
          <Reveal as="p" dir="fade" className="mb-5 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-ds-orange-400)]">
            <span className="h-px w-8 bg-current" />{c.worldTag}
          </Reveal>
          <Reveal as="p" dir="left" className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,7vw,7.2rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
            {c.world[0]}
          </Reveal>
          <Reveal as="p" dir="right" delay={0.12} className="self-end text-right font-[family-name:var(--font-display)] text-[clamp(2.1rem,7vw,7.2rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-[var(--color-ds-orange-500)]">
            {c.world[1]}
          </Reveal>
          <Reveal dir="right" delay={0.2} aria-hidden="true" className="mt-10 hidden w-[12rem] self-end lg:block">
            <HoloPanel label="Automation engine" status="Online" tone="dark"><EqBars n={10} /></HoloPanel>
          </Reveal>
        </div>
      </section>
    </>
  );
}
