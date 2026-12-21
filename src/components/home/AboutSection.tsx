"use client";

import { useRef } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Eyebrow } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { CharacterShot } from "@/components/scene/CharacterShot";
import { ease } from "@/lib/motion";
import { Reveal, useParallax } from "./motion-bits";
import { homeCopy } from "./copy";

/**
 * Cena 03 — Who We Are. Composição editorial: tipografia grande entra pela esquerda, régua laranja pela direita,
 * personagem em segundo plano (com close do rosto) e pilares em linhas que deslizam de lados alternados.
 */
export function AboutSection() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].about;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const charY = useParallax(ref, 60, -60);
  const lensY = useParallax(ref, -20, 40);
  const dir = (x: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, x },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, margin: "-10%" },
  });

  return (
    <section
      id="sobre"
      ref={ref}
      className="ds-section relative z-10 -mt-10 scroll-mt-20 overflow-hidden rounded-t-[2.25rem] bg-white shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.5)] lg:-mt-14 lg:rounded-t-[3.5rem]"
      data-tone="white"
    >
      {/* Horizonte: a linha laranja do palco continua na borda da seção, abrindo dos dois lados */}
      <Reveal dir="left" aria-hidden="true" className="ab-edge ab-edge-l" />
      <Reveal dir="right" aria-hidden="true" className="ab-edge ab-edge-r" />
      {/* Régua laranja — entra pela direita */}
      <m.span
        aria-hidden="true"
        initial={reduce ? { opacity: 0 } : { scaleY: 0, opacity: 0 }}
        whileInView={{ scaleY: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: ease.out }}
        style={{ transformOrigin: "50% 0" }}
        className="absolute bottom-0 right-[30%] top-0 hidden w-1 bg-[var(--color-ds-orange-500)] lg:block"
      />
      <div className="relative mx-auto grid max-w-[90rem] gap-10 px-5 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:px-[4vw]">
        <div className="lg:col-span-8">
          <m.div {...dir(-80)} transition={{ duration: 0.9, ease: ease.out }}>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <p className="mt-5 font-[family-name:var(--font-display)] text-[clamp(3rem,10.5vw,10.5rem)] font-extrabold leading-[0.88] tracking-[-0.065em] text-[var(--ds-text)]">
              Software<br /><span className="text-[var(--color-ds-orange-500)]">house.</span>
            </p>
          </m.div>
          <m.p {...dir(-60)} transition={{ duration: 0.9, delay: 0.15, ease: ease.out }} className="mt-8 max-w-[38rem] font-[family-name:var(--font-display)] text-[clamp(1.2rem,2vw,1.7rem)] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--ds-text)]">
            {c.statement}
          </m.p>
          <ul className="mt-12 max-w-[44rem]">
            {c.pillars.map((pl, i) => (
              <m.li
                key={pl.k}
                {...dir(i % 2 ? 120 : -120)}
                transition={{ duration: 0.9, delay: i * 0.08, ease: ease.out }}
                className="grid grid-cols-[3rem_1fr] gap-3 border-t-2 border-[var(--ds-text)] py-5 sm:grid-cols-[3.5rem_14rem_1fr]"
              >
                <span className="font-mono text-xs text-[var(--ds-accent-text)]">{pl.k}</span>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-[-0.03em]">{pl.t}</h3>
                <p className="col-span-2 text-[0.9375rem] leading-relaxed text-[var(--ds-text-soft)] sm:col-span-1">{pl.d}</p>
              </m.li>
            ))}
          </ul>
        </div>

        {/* Personagem em segundo plano + close do rosto */}
        <m.div {...dir(110)} transition={{ duration: 1.1, ease: ease.out }} className="relative mx-auto w-full max-w-[26rem] lg:col-span-4 lg:max-w-none">
          <m.div style={{ y: charY }} className="relative">
            <span aria-hidden="true" className="absolute inset-x-[-10%] bottom-0 top-[10%] rounded-t-full bg-[radial-gradient(closest-side,rgba(255,106,0,0.28),transparent_75%)]" />
            <CharacterShot shot="bust" sizes="(min-width: 1024px) 28vw, 80vw" className="relative drop-shadow-[0_24px_32px_rgba(22,23,26,0.3)]" />
          </m.div>
          <m.div aria-hidden="true" style={{ y: lensY }} className="absolute -left-[8%] bottom-[8%] z-10 aspect-square w-[40%] overflow-hidden rounded-full border-[4px] border-white bg-[#ffe9d6] shadow-[0_18px_40px_-12px_rgba(14,14,16,0.5),0_0_0_7px_rgba(255,106,0,0.25)]">
            <CharacterShot shot="face" decorative sizes="200px" className="!h-full !w-full scale-110 object-cover object-top" />
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
