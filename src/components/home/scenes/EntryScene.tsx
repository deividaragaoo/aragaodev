"use client";

import { useRef } from "react";
import { m, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { CharacterShot } from "@/components/scene/CharacterShot";
import { EqBars, HoloPanel } from "@/components/scene/hud";
import { Particles } from "@/components/scene/Particles";
import { ease } from "@/lib/motion";
import { HomeLogo } from "../HomeLogo";
import { RevealText, useSectionProgress } from "../motion-bits";
import { homeCopy } from "../copy";
import { sceneCopy } from "./copy";
import "./scenes.css";

const FRAMES = 6;

/** Moldura do túnel: a "câmera" avança (camZ) e cada moldura passa por ela e desaparece. */
function Frame({ i, camZ }: { i: number; camZ: MotionValue<number> }) {
  const z = useTransform(camZ, (v) => v - i * 320);
  const opacity = useTransform(camZ, (v) => {
    const zz = v - i * 320;
    return Math.max(0, Math.min(1, (1050 - zz) / 450)) * (1 - i * 0.1);
  });
  return <m.div aria-hidden="true" style={{ z, opacity }} className="et-frame" />;
}

/**
 * Cenas 01 + 02 — Digital Entry e The Digital World.
 * Uma cena fixada (~300vh): abertura clara com túnel arquitetônico em perspectiva; ao rolar, a câmera atravessa as molduras,
 * o personagem sai pela esquerda, o ambiente escurece e duas frases entram por lados opostos.
 */
export function EntryScene({ onRequestContact, ready }: { onRequestContact: () => void; ready: boolean }) {
  const { locale } = usePreferences();
  const hero = homeCopy[locale].hero;
  const c = sceneCopy[locale].entry;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const p = useSectionProgress(ref);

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

  const R = (a: [number, number], b: [number, number] | [string, string]) => useTransform(p, a, reduce ? (b.map((_, i) => (i ? b[1] : b[0])) as never) : (b as never));
  // Coreografia (p = progresso 0→1 da cena)
  const camZ = useTransform(p, [0, 0.6], reduce ? [0, 0] : [0, 1900]);
  const dark = useTransform(p, [0.28, 0.62], [0, 1]);
  const phase1 = useTransform(p, [0.18, 0.36], [1, 0]);
  const p1x = R([0.18, 0.4], [0, -160]);
  const p1pe = useTransform(p, (v) => (v > 0.34 ? "none" : "auto"));
  const charX = R([0.16, 0.46], ["0vw", "-46vw"]);
  const charO = useTransform(p, [0.3, 0.46], [1, 0]);
  const t1x = R([0.42, 0.58], [-300, 0]);
  const t1o = useTransform(p, [0.42, 0.56], [0, 1]);
  const t2x = R([0.54, 0.7], [300, 0]);
  const t2o = useTransform(p, [0.54, 0.68], [0, 1]);
  const tagO = useTransform(p, [0.4, 0.52], [0, 1]);
  const panelX = R([0.6, 0.78], [260, 0]);
  const panelO = useTransform(p, [0.6, 0.74], [0, 1]);

  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, delay: reduce ? 0 : delay, ease: ease.out },
  });

  return (
    <section id="inicio" ref={ref} onPointerMove={onMove} className="relative h-[300vh] max-md:h-[250vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Ambientes: claro → grafite */}
        <div aria-hidden="true" className="home-hero-bg absolute inset-0" />
        <m.div aria-hidden="true" style={{ opacity: dark }} className="argo-bg absolute inset-0" />
        <m.div aria-hidden="true" style={{ opacity: dark }} className="argo-lines absolute inset-0" />
        <m.div aria-hidden="true" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ duration: 1.4, delay: 0.3 }} className="absolute inset-0">
          <Particles className="h-full w-full" />
        </m.div>

        {/* Túnel arquitetônico em perspectiva */}
        <m.div
          aria-hidden="true"
          style={{ x: tunX, y: tunY }}
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 1.6, ease: ease.out }}
          className="et-tunnel"
        >
          <div className="et-cam">
            {Array.from({ length: FRAMES }, (_, i) => (
              <Frame key={i} i={i} camZ={camZ} />
            ))}
          </div>
        </m.div>

        {/* Interface mínima em profundidade (direita) */}
        <m.div style={{ opacity: phase1, x: panelPx }} aria-hidden="true" className="absolute right-[6%] top-[19%] z-[3] hidden w-[11rem] lg:block">
          <m.div {...rise(1.5)}>
            <div className="h3d-float"><HoloPanel label="Development system" status="Active" tone="light"><EqBars /></HoloPanel></div>
          </m.div>
        </m.div>

        {/* Personagem — corpo inteiro, à esquerda */}
        <m.div
          style={{ x: charX, opacity: charO }}
          className="absolute bottom-0 left-[1%] z-[4] w-[min(33vw,58svh)] max-lg:left-auto max-lg:right-[-8%] max-lg:top-[10%] max-lg:bottom-auto max-lg:w-[min(84vw,32rem)]"
        >
          <m.div style={{ x: charPx }} {...rise(1.5)}>
            <span aria-hidden="true" className="et-glow" />
            <CharacterShot shot="full" priority sizes="(min-width: 1024px) 34vw, 1px" className="relative hidden drop-shadow-[0_30px_40px_rgba(22,23,26,0.35)] lg:block" />
            <CharacterShot shot="bust" priority sizes="(min-width: 1024px) 1px, 84vw" className="relative lg:hidden [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]" />
          </m.div>
        </m.div>

        {/* Cena 01 — logo, título editorial, chamada e botões */}
        <m.div style={{ opacity: phase1, x: p1x, pointerEvents: p1pe }} className="absolute inset-0 z-10">
          <m.div {...rise(0.8)} className="absolute left-4 top-[5.2rem] sm:left-8 lg:left-[4vw]">
            <HomeLogo priority className="h-8 sm:h-11" />
          </m.div>
          <div className="absolute bottom-[5svh] left-4 right-4 sm:left-8 sm:right-8 lg:left-[35vw] lg:right-[3vw]">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--ds-border-strong)] bg-white/70 px-3.5 py-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-[var(--ds-text-soft)] backdrop-blur sm:text-[0.6875rem]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-ds-orange-500)] shadow-[0_0_0_4px_rgba(255,106,0,0.2)]" />
              {hero.badge}
            </p>
            <RevealText
              as="h1"
              lines={c.title}
              accent={c.accent}
              active={ready}
              delay={1.0}
              step={0.06}
              className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,8vw,3rem)] font-extrabold leading-[1.0] tracking-[-0.045em] text-[var(--ds-text)] sm:text-[clamp(2.4rem,6vw,3.6rem)] lg:text-[clamp(2.4rem,4.4vw,4.8rem)] lg:leading-[0.98]"
            />
            <m.p {...rise(2.0)} className="ds-lead mt-4 max-w-[34rem] max-lg:text-[0.9375rem]">{hero.lead}</m.p>
            <m.div {...rise(2.3)} className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={onRequestContact}>
                {hero.start}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button size="lg" variant="outline" href="#projetos">{hero.work}</Button>
            </m.div>
          </div>
        </m.div>

        {/* Cena 02 — frases entram por lados opostos */}
        <div aria-hidden="false" className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center px-5 text-white sm:px-10 lg:px-[6vw]">
          <m.p style={{ opacity: tagO }} className="mb-5 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-ds-orange-400)]">
            <span className="h-px w-8 bg-current" />{c.worldTag}
          </m.p>
          <m.p style={{ x: t1x, opacity: t1o }} className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,7vw,7.2rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
            {c.world[0]}
          </m.p>
          <m.p style={{ x: t2x, opacity: t2o }} className="self-end text-right font-[family-name:var(--font-display)] text-[clamp(2.1rem,7vw,7.2rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-[var(--color-ds-orange-500)]">
            {c.world[1]}
          </m.p>
        </div>
        <m.div style={{ x: panelX, opacity: panelO }} aria-hidden="true" className="absolute bottom-[8%] right-[5%] z-[3] hidden w-[12rem] lg:block">
          <HoloPanel label="Automation engine" status="Online" tone="dark"><EqBars n={10} /></HoloPanel>
        </m.div>
      </div>
    </section>
  );
}
