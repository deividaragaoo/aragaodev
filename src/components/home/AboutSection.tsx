"use client";

import { usePreferences } from "@/components/providers/SitePreferences";
import { CharacterShot } from "@/components/scene/CharacterShot";
import { Reveal } from "./motion-bits";
import { HorizonEdge } from "./stage/HorizonEdge";
import { homeCopy } from "./copy";

/**
 * Opção B · Cena 02 — Manifesto. Cartão claro editorial que "sobe" sobre o palco do Hero.
 * Título gigante entra pela esquerda; busto + lente do rosto pela direita; pilares em colunas alternando os lados.
 */
export function AboutSection() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].about;
  const dirs = ["left", "up", "right"] as const;

  return (
    <section
      id="sobre"
      className="relative z-10 scroll-mt-20 overflow-hidden bg-white py-16 sm:py-24 lg:py-32"
      data-tone="white"
    >
      <HorizonEdge />
      <div className="mx-auto max-w-[90rem] px-5 sm:px-10 lg:px-[4vw]">
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="relative min-h-[14.25rem] sm:max-lg:min-h-[24rem] lg:col-span-8 lg:min-h-0">
            <Reveal dir="left">
              <p className="st-eyebrow">{c.eyebrow}</p>
              <h2 className="mf-title mt-5">
                {c.title[0]}<br /><span className="text-[var(--color-ds-orange-500)]">{c.title[1]}</span>
              </h2>
            </Reveal>
          </div>

          {/* Personagem: busto + lente do rosto */}
          <Reveal dir="right" className="relative max-lg:absolute max-lg:right-[-6%] max-lg:top-10 max-lg:w-[min(44%,19rem)] lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:mx-auto lg:w-full lg:max-w-[26rem]">
            <span aria-hidden="true" className="absolute inset-x-[-10%] bottom-0 top-[10%] rounded-t-full bg-[radial-gradient(closest-side,rgba(255,106,0,0.28),transparent_75%)]" />
            <CharacterShot who="ela" shot="bust" sizes="(min-width: 1024px) 26vw, 44vw" className="relative [mask-image:linear-gradient(to_bottom,#000_66%,transparent_97%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_66%,transparent_97%)] drop-shadow-[0_24px_32px_rgba(22,23,26,0.3)]" />
            <div aria-hidden="true" className="mf-lens absolute -left-[10%] bottom-[8%] z-10 hidden aspect-square w-[38%] overflow-hidden rounded-full border-[4px] border-white bg-[#ffe9d6] sm:block">
              <CharacterShot who="ela" shot="face" decorative sizes="160px" className="!h-full !w-full scale-110 object-cover object-top" />
            </div>
          </Reveal>

          <Reveal dir="left" delay={0.1} className="lg:col-span-8">
            <p className="max-w-[38rem] font-[family-name:var(--font-display)] text-[clamp(1.2rem,2vw,1.7rem)] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--ds-text)]">{c.statement}</p>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-3 lg:gap-10">
          {c.pillars.map((pl, i) => (
            <Reveal as="li" dir={dirs[i]} delay={i * 0.08} key={pl.k} className="mf-pillar">
              <span className="font-mono text-xs text-[var(--ds-accent-text)]">{pl.k}</span>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-[1.4rem] font-bold tracking-[-0.03em]">{pl.t}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--ds-text-soft)]">{pl.d}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
