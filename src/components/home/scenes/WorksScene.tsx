"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { projects } from "@/lib/data";
import { getProjectCopy } from "@/lib/i18n";
import { Reveal } from "../motion-bits";
import { HorizonEdge } from "../stage/HorizonEdge";
import { homeCopy } from "../copy";
import { sceneCopy } from "./copy";
import "./scenes.css";

const FEATURED_ID = "argo-pdv"; // tem cena própria (Theater)

function Slide({ project, i, n }: { project: (typeof projects)[number]; i: number; n: number }) {
  const { locale } = usePreferences();
  const c = homeCopy[locale].portfolio;
  const category = getProjectCopy(project.id, locale)?.category ?? project.category;
  return (
    <article className="sr-slide" data-v={i % 3} style={{ ["--pf-accent" as string]: project.accent }} aria-label={project.title}>
      <span className="sr-glow" aria-hidden="true" />
      <span className="sr-name" aria-hidden="true">{project.title}</span>
      <div className="sr-frame-wrap">
        <div className="sr-frame">
          <div className="sr-chrome" aria-hidden="true"><i /><i /><i /></div>
          {/* Imagem real do projeto, na proporção original (16:10): sem corte nem deformação */}
          <div className="sr-shot">
            <Image src={project.screen} alt={`${project.title} — ${category}`} fill sizes="(min-width: 1024px) 46vw, 80vw" quality={85} loading={i < 2 ? "eager" : "lazy"} className="object-cover" />
          </div>
        </div>
      </div>
      <div className="sr-info">
        <p className="ds-label !text-[var(--ds-accent-text)]">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {category}</p>
        <h3 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.7rem,3vw,2.8rem)] font-extrabold tracking-[-0.04em] text-[var(--ds-text)]">{project.title}</h3>
        <p className="ds-body mt-2 max-w-[28rem] !text-[1rem]">{c.shorts[project.id] ?? project.description}</p>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tecnologias">
          {project.tags.map((t) => (<li key={t}><Badge variant="neutral">{t}</Badge></li>))}
        </ul>
      </div>
    </article>
  );
}

/**
 * Opção B · Cena 05 — Showroom. Trilho horizontal NATIVO (scroll-snap) com um projeto por cartão e composição própria
 * (imagem à esquerda / à direita / central). Imagens reais dos projetos em proporção original; sem links externos.
 */
export function WorksScene() {
  const { locale } = usePreferences();
  const c = sceneCopy[locale].works;
  const p = homeCopy[locale].portfolio;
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
      bar.current.style.transform = `scaleX(${0.05 + (max > 0 ? (t.scrollLeft / max) * 0.95 : 0)})`;
    });
  };
  const go = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const slide = t.querySelector("article");
    t.scrollBy({ left: dir * ((slide?.clientWidth ?? t.clientWidth) + 19), behavior: "smooth" });
  };

  return (
    <section id="projetos" className="relative scroll-mt-20 overflow-hidden bg-[#efebe4] pb-12 pt-20 sm:pt-28" data-tone="soft">
      <HorizonEdge />
      <div className="mx-auto max-w-[90rem] px-5 sm:px-10 lg:px-[4vw]">
        <Reveal dir="left" className="max-w-[44rem]">
          <p className="st-eyebrow">{p.eyebrow}</p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(1.9rem,3.8vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[var(--ds-text)]">{p.title}</h2>
          <p className="mt-3 max-w-[32rem] text-[1.0625rem] leading-relaxed text-[var(--ds-text-soft)]">{p.lead}</p>
        </Reveal>
      </div>
      <Reveal dir="right" className="mt-8">
        <div ref={track} onScroll={onScroll} tabIndex={0} role="group" aria-roledescription="carrossel" aria-label={p.eyebrow} className="sr-track">
          {list.map((project, i) => <Slide key={project.id} project={project} i={i} n={n} />)}
        </div>
      </Reveal>
      <div className="mx-auto flex max-w-[90rem] items-center gap-4 px-5 sm:px-10 lg:px-[4vw]">
        <span className="font-mono text-xs text-[var(--ds-text-soft)]">01</span>
        <span className="relative h-[3px] flex-1 overflow-hidden rounded bg-black/10"><span ref={bar} className="absolute inset-0 bg-[var(--color-ds-orange-500)]" style={{ transform: "scaleX(0.05)", transformOrigin: "0 50%" }} /></span>
        <span className="font-mono text-xs text-[var(--ds-text-soft)]">{String(n).padStart(2, "0")}</span>
        <span className="hidden font-mono text-[0.625rem] uppercase tracking-[0.18em] text-[var(--ds-text-soft)] sm:inline">{c.hint}</span>
        <span className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label={locale === "en" ? "Previous" : "Anterior"} className="sr-arrow"><ArrowLeft className="h-4 w-4" aria-hidden="true" /></button>
          <button type="button" onClick={() => go(1)} aria-label={locale === "en" ? "Next" : "Próximo"} className="sr-arrow"><ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
        </span>
      </div>
    </section>
  );
}
