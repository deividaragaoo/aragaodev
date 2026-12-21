"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { projects } from "@/lib/data";
import { getProjectCopy } from "@/lib/i18n";
import { Reveal } from "../motion-bits";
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

function Slide({ project, i }: { project: (typeof projects)[number]; i: number }) {
  const { locale } = usePreferences();
  const c = homeCopy[locale].portfolio;
  const category = getProjectCopy(project.id, locale)?.category ?? project.category;
  return (
    <article className="wk-slide" style={{ ["--pf-accent" as string]: project.accent }} aria-label={project.title}>
      <Reveal dir="left" className="wk-name" aria-hidden="true">{project.title}</Reveal>
      <Reveal dir="right" className="wk-device-wrap">
        <div className="wk-device" style={{ transform: "rotateY(-9deg)" }}>
          <div className="pf-lid"><Cover p={project} i={i} /></div>
          <div className="pf-base" aria-hidden="true" />
        </div>
      </Reveal>
      <Reveal dir="up" delay={0.1} className="wk-info">
        <p className="ds-label !text-[var(--ds-accent-text)]">{String(i + 1).padStart(2, "0")} · {category}</p>
        <h3 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.6rem,3vw,2.6rem)] font-extrabold tracking-[-0.04em]">{project.title}</h3>
        <p className="ds-body mt-2 max-w-[26rem] !text-[0.9375rem]">{c.shorts[project.id] ?? project.description}</p>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tecnologias">
          {project.tags.map((t) => (<li key={t}><Badge variant="neutral">{t}</Badge></li>))}
        </ul>
      </Reveal>
    </article>
  );
}

/**
 * Cena 06 — Selected Works. Galeria horizontal com rolagem NATIVA (scroll-snap): arraste/deslize, use as setas
 * ou o teclado. A rolagem vertical da página nunca é sequestrada. Capas de marca (sem capturas inventadas).
 */
export function WorksScene() {
  const { locale } = usePreferences();
  const c = sceneCopy[locale].works;
  const list = projects.filter((x) => x.id !== FEATURED_ID);
  const n = list.length;
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);

  const onScroll = () => {
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const t = track.current;
      if (!t || !bar.current) return;
      const max = t.scrollWidth - t.clientWidth;
      bar.current.style.transform = `scaleX(${0.04 + (max > 0 ? (t.scrollLeft / max) * 0.96 : 0)})`;
    });
  };
  const go = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * (track.current.clientWidth), behavior: "smooth" });

  return (
    <section id="projetos" className="wk-bg relative scroll-mt-20" data-tone="soft">
      <p className="absolute left-5 top-8 z-10 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ds-accent-text)] sm:left-10 lg:left-[5vw]">
        <span className="h-px w-8 bg-current" />{homeCopy[locale].portfolio.eyebrow} · {c.eyebrow}
      </p>
      <div ref={track} onScroll={onScroll} tabIndex={0} role="group" aria-roledescription="carrossel" aria-label={c.eyebrow} className="wk-track">
        {list.map((project, i) => <Slide key={project.id} project={project} i={i} />)}
      </div>
      <div className="relative z-10 flex items-center gap-4 px-5 pb-8 sm:px-10 lg:px-[5vw]">
        <span className="font-mono text-xs text-[var(--ds-text-muted)]">01</span>
        <span className="relative h-[3px] flex-1 overflow-hidden rounded bg-black/10"><span ref={bar} className="absolute inset-0 bg-[var(--color-ds-orange-500)]" style={{ transform: `scaleX(${0.04})`, transformOrigin: "0 50%" }} /></span>
        <span className="font-mono text-xs text-[var(--ds-text-muted)]">{String(n).padStart(2, "0")}</span>
        <span className="hidden font-mono text-[0.625rem] uppercase tracking-[0.18em] text-[var(--ds-text-muted)] sm:inline">{c.hint}</span>
        <span className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Anterior" className="wk-arrow"><ArrowLeft className="h-4 w-4" aria-hidden="true" /></button>
          <button type="button" onClick={() => go(1)} aria-label="Próximo" className="wk-arrow"><ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
        </span>
      </div>
    </section>
  );
}
