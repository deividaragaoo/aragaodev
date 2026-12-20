"use client";

import { useRef } from "react";
import { m, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { Badge } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { projects } from "@/lib/data";
import { getProjectCopy } from "@/lib/i18n";
import { useSectionProgress } from "../motion-bits";
import { homeCopy } from "../copy";
import { sceneCopy } from "./copy";
import "./scenes.css";

const FEATURED_ID = "argo-pdv"; // tem cena própria
const PATTERNS = ["grid", "dots", "lines", "rings", "grid", "dots"] as const;
const MONOGRAMS: Record<string, string> = {
  "partiu-pizza": "PP",
  "pizzaria-carioca": "PC",
  "pierre-onassis": "PO",
  "bruno-toquinho": "BT",
  "mana-pizzaria": "MP",
  "sistema-concessionarias": "SC",
};

function Cover({ p, i }: { p: (typeof projects)[number]; i: number }) {
  return (
    <div className="pf3-stage !rounded-[0.5rem]" data-p={PATTERNS[i % PATTERNS.length]} style={{ ["--pf-accent" as string]: p.accent }}>
      <span className="pf3-glow" aria-hidden="true" />
      <span className="pf3-pattern" aria-hidden="true" />
      <span className="pf3-arc" aria-hidden="true" />
      <span className="pf3-ghost" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
      <span className="pf3-mono" aria-hidden="true">{MONOGRAMS[p.id] ?? p.title.slice(0, 2).toUpperCase()}</span>
      <span className="pf3-name">{p.title}</span>
    </div>
  );
}

function Slide({ project, i, n, p, reduce }: { project: (typeof projects)[number]; i: number; n: number; p: MotionValue<number>; reduce: boolean }) {
  const { locale } = usePreferences();
  const c = homeCopy[locale].portfolio;
  const category = getProjectCopy(project.id, locale)?.category ?? project.category;
  // local: -1 (slide à direita) … 0 (em foco) … +1 (saiu pela esquerda)
  const local = useTransform(p, (v) => v * (n - 1) - i);
  const nameX = useTransform(local, (v) => `${reduce ? 0 : v * -14}vw`);
  const devX = useTransform(local, (v) => `${reduce ? 0 : v * 10}vw`);
  const devRot = useTransform(local, [-1, 0, 1], reduce ? [-9, -9, -9] : [24, -9, -30]);
  const infoO = useTransform(local, [-0.6, -0.1, 0.1, 0.6], [0, 1, 1, 0]);
  return (
    <article className="relative h-full w-screen shrink-0 overflow-hidden" style={{ ["--pf-accent" as string]: project.accent }} aria-label={project.title}>
      <m.h3 style={{ x: nameX }} className="wk-name" aria-hidden="true">{project.title}</m.h3>
      <m.div style={{ x: devX }} className="wk-device-wrap">
        <m.div style={{ rotateY: devRot }} className="wk-device">
          <div className="pf-lid"><Cover p={project} i={i} /></div>
          <div className="pf-base" aria-hidden="true" />
        </m.div>
      </m.div>
      <m.div style={{ opacity: infoO }} className="wk-info">
        <p className="ds-label !text-[var(--ds-accent-text)]">{String(i + 1).padStart(2, "0")} · {category}</p>
        <h3 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.6rem,3vw,2.6rem)] font-extrabold tracking-[-0.04em]">{project.title}</h3>
        <p className="ds-body mt-2 max-w-[26rem] !text-[0.9375rem]">{c.shorts[project.id] ?? project.description}</p>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tecnologias">
          {project.tags.map((t) => (<li key={t}><Badge variant="neutral">{t}</Badge></li>))}
        </ul>
      </m.div>
    </article>
  );
}

/**
 * Cena 06 — Selected Works. O scroll vertical conduz uma galeria horizontal fixada: um projeto por tela,
 * nome gigante em contorno, aparelho em perspectiva com parallax próprio. Capas de marca (sem capturas inventadas).
 */
export function WorksScene() {
  const { locale } = usePreferences();
  const c = sceneCopy[locale].works;
  const reduce = !!useReducedMotion();
  const list = projects.filter((x) => x.id !== FEATURED_ID);
  const n = list.length;
  const ref = useRef<HTMLElement>(null);
  const p = useSectionProgress(ref);
  const x = useTransform(p, [0, 1], ["0%", `${(-(n - 1) / n) * 100}%`]);
  const bar = useTransform(p, [0, 1], [0.04, 1]);

  return (
    <section id="projetos" ref={ref} className="wk-bg relative scroll-mt-20" style={{ height: `${n * 85 + 100}svh` }} data-tone="soft">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <p className="absolute left-5 top-[5.4rem] z-10 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ds-accent-text)] sm:left-10 lg:left-[5vw]">
          <span className="h-px w-8 bg-current" />{homeCopy[locale].portfolio.eyebrow} · {c.eyebrow}
        </p>
        <m.div style={{ x, width: `${n * 100}vw` }} className="flex h-full">
          {list.map((project, i) => <Slide key={project.id} project={project} i={i} n={n} p={p} reduce={reduce} />)}
        </m.div>
        <div className="absolute inset-x-5 bottom-[4svh] z-10 flex items-center gap-4 sm:inset-x-10 lg:inset-x-[5vw]">
          <span className="font-mono text-xs text-[var(--ds-text-muted)]">01</span>
          <span className="relative h-[3px] flex-1 overflow-hidden rounded bg-black/10"><m.span style={{ scaleX: bar, transformOrigin: "0 50%" }} className="absolute inset-0 bg-[var(--color-ds-orange-500)]" /></span>
          <span className="font-mono text-xs text-[var(--ds-text-muted)]">{String(n).padStart(2, "0")}</span>
          <span className="hidden font-mono text-[0.625rem] uppercase tracking-[0.18em] text-[var(--ds-text-muted)] sm:inline">{c.hint}</span>
        </div>
      </div>
    </section>
  );
}
