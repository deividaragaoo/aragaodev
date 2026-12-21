"use client";

import { usePreferences } from "@/components/providers/SitePreferences";
import { CharacterArt } from "@/components/scene/CharacterShot";
import { Reveal } from "./motion-bits";
import { HorizonEdge } from "./stage/HorizonEdge";
import { homeCopy } from "./copy";
import "./stage/stage.css";

/**
 * Opção B · Cena 04 — Pipeline. Palco escuro com uma linha de processo: seis nós alternando acima e abaixo da linha
 * (desktop) ou em linha do tempo vertical (mobile). O personagem entra pela direita, em pé sobre a linha.
 */
export function DifferentialsSection() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].why;

  return (
    <section id="diferenciais" className="st-dark ds-tone-dark relative scroll-mt-20 overflow-hidden py-20 sm:py-28" data-tone="dark">
      <HorizonEdge />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(40%_50%_at_85%_55%,rgba(255,106,0,0.22),transparent_70%)]" />
      <div className="relative mx-auto max-w-[90rem] px-5 sm:px-10 lg:px-[4vw]">
        <div className="pl-wrap">
          <Reveal dir="left" className="relative max-lg:pr-[38%] lg:col-span-6 lg:row-start-1 lg:mb-10">
            <p className="st-eyebrow">{c.eyebrow}</p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(1.9rem,3.6vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white">{c.title}</h2>
          </Reveal>

          {/* Personagem: em pé sobre a linha (desktop) / ao lado do título (mobile) */}
          <Reveal dir="right" delay={0.15} className="pointer-events-none max-lg:absolute max-lg:right-[-4%] max-lg:top-0 max-lg:w-[34%] lg:col-span-2 lg:col-start-7 lg:row-start-2 lg:self-end lg:justify-self-end lg:w-[min(100%,15rem)]" aria-hidden="true">
            <CharacterArt desktop="full" mobile="bust" sizesDesktop="14vw" sizesMobile="34vw" className="drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)]" />
          </Reveal>

          <Reveal dir="line" className="pl-line max-lg:hidden" aria-hidden="true" />

          <ol className="pl-list">
            {c.items.map((it, i) => {
              const up = i % 2 === 0;
              const start = i + 1;
              const place = { ["--c" as string]: start, ["--r" as string]: up ? 2 : 4 } as React.CSSProperties;
              return (
                <Reveal as="li" key={it.t} dir={up ? "left" : "right"} delay={i * 0.07} className="pl-node" style={place} data-up={String(up)}>
                  <span aria-hidden="true" className="pl-dot max-lg:block lg:block" />
                  <span className="font-mono text-xs text-[var(--color-ds-orange-400)]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-[1.2rem] font-bold tracking-[-0.025em] text-white">{it.t}</h3>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-white/70">{it.d}</p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
