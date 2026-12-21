"use client";

import { usePreferences } from "@/components/providers/SitePreferences";
import { Reveal } from "../motion-bits";
import { sceneCopy } from "./copy";
import "./scenes.css";

const N = 6;

/**
 * Cena 04 — Digital Engine (rolagem nativa). Pilha isométrica de camadas (arquitetura): ao entrar na tela, as camadas
 * acendem em sequência por transições CSS. Os 6 conceitos ficam sempre visíveis. Ilustrativa: sem números nem métricas.
 */
export function EngineScene() {
  const { locale } = usePreferences();
  const c = sceneCopy[locale].engine;

  return (
    <section id="central" className="ds-tone-dark argo-bg relative overflow-hidden" aria-label={c.eyebrow}>
      <span aria-hidden="true" className="argo-lines absolute inset-0" />
      <div className="relative mx-auto max-w-[90rem] px-5 py-20 sm:px-10 lg:px-[5vw] lg:py-28">
        <Reveal dir="left" className="max-w-[28rem]">
          <p className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-ds-orange-400)]"><span className="h-px w-8 bg-current" />{c.eyebrow}</p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(1.9rem,3.6vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white">{c.title}</h2>
        </Reveal>

        <div className="mt-16 grid items-center gap-10 max-md:mt-44 lg:mt-6 lg:grid-cols-[1fr_minmax(0,34rem)_1fr] lg:gap-6">
          <ul className="hidden gap-8 lg:grid">
            {[0, 1, 2].map((i) => (
              <Reveal as="li" dir="left" delay={i * 0.1} key={i} className="flex items-center gap-3">
                <span className="font-mono text-[0.75rem] uppercase tracking-[0.18em] text-white">{c.layers[i].k}</span>
                <span className="block h-px w-[8vw] bg-[var(--color-ds-orange-500)]" />
              </Reveal>
            ))}
          </ul>

          {/* Pilha de camadas em perspectiva */}
          <Reveal dir="fade" className="en-stage mx-auto" style={{ perspective: 1300 }} aria-hidden="true">
            <div className="en-stack-wrap">
              <div className="en-stack">
                {Array.from({ length: N }, (_, i) => (
                  <div key={i} className="en-plate" style={{ transform: `translateZ(${i * 54}px)`, ["--i" as string]: i }}>
                    <span className="en-plate-fill" />
                    <span className="en-plate-grid" />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <ul className="hidden gap-8 lg:grid">
            {[3, 4, 5].map((i, k) => (
              <Reveal as="li" dir="right" delay={k * 0.1} key={i} className="flex flex-row-reverse items-center gap-3">
                <span className="font-mono text-[0.75rem] uppercase tracking-[0.18em] text-white">{c.layers[i].k}</span>
                <span className="block h-px w-[8vw] bg-[var(--color-ds-orange-500)]" />
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Conceitos — todos sempre visíveis */}
        <ol className="mt-12 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {c.layers.map((l, i) => (
            <Reveal as="li" dir={i % 2 ? "right" : "left"} delay={(i % 3) * 0.08} key={l.k} className="border-t border-white/15 pt-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ds-orange-400)]">{String(i + 1).padStart(2, "0")} / 06</p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-[1.35rem] font-bold tracking-[-0.03em] text-white">{l.k}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/75">{l.d}</p>
            </Reveal>
          ))}
        </ol>
        <p className="mt-8 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-white/35">{c.note}</p>
      </div>
    </section>
  );
}
