"use client";

import { CharacterShot } from "@/components/scene/CharacterShot";
import { useRef } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Character, Container, Eyebrow, Orbit } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { ease } from "@/lib/motion";
import { ScrollWords, useParallax } from "./motion-bits";
import { homeCopy } from "./copy";

export function AboutSection() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].about;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const charY = useParallax(ref, 40, -40);
  const ringY = useParallax(ref, -30, 50);

  return (
    <section id="sobre" ref={ref} className="ds-section relative z-10 -mt-10 scroll-mt-20 overflow-hidden rounded-t-[2.25rem] shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.45)] lg:-mt-14 lg:rounded-t-[3.5rem]" data-tone="white">
      <Container size="xl" className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Composição do personagem */}
        <m.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: -40, rotate: -1.5 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{ duration: 1.1, ease: ease.out }}
          className="relative mx-auto w-full max-w-[28rem] lg:col-span-5 lg:max-w-none"
        >
          <div className="relative aspect-[5/5.6] overflow-hidden rounded-[2rem] border border-[var(--ds-border)] bg-[linear-gradient(160deg,#fff4ea_0%,#ffe9d6_55%,#efebe4_100%)] shadow-[var(--shadow-ds-md)] lg:aspect-[5/6]">
            <m.div style={{ y: ringY }} aria-hidden="true" className="absolute -right-[20%] -top-[10%] w-[90%] text-[var(--color-ds-orange-500)] opacity-70">
              <Orbit className="h-auto w-full" />
            </m.div>
            <span aria-hidden="true" className="absolute inset-x-[10%] top-[16%] bottom-0 rounded-t-full bg-[radial-gradient(closest-side,rgba(255,106,0,0.32),transparent_75%)]" />
            <m.div style={{ y: charY }} className="absolute inset-x-[6%] bottom-[-6%]">
              <Character
                desktop="bust"
                mobile="bust"
                sizes="(min-width: 1024px) 36vw, 90vw"
                imgClassName="drop-shadow-[0_24px_32px_rgba(22,23,26,0.3)]"
              />
            </m.div>
            <div aria-hidden="true" className="absolute bottom-[7%] right-[5%] z-10 aspect-square w-[30%] overflow-hidden rounded-full border-[3px] border-white bg-[#ffe9d6] shadow-[0_18px_40px_-12px_rgba(14,14,16,0.5),0_0_0_6px_rgba(255,106,0,0.25)]">
              <CharacterShot shot="face" decorative sizes="160px" className="!h-full !w-full scale-110 object-cover object-top" />
            </div>
            <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--ds-text-soft)] backdrop-blur">
              AragãoDev
            </span>
          </div>
        </m.div>

        {/* Texto editorial */}
        <div className="lg:col-span-7 lg:pl-6">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <ScrollWords
            text={c.statement}
            className="mt-6 font-[family-name:var(--font-display)] text-[clamp(1.55rem,3.1vw,2.6rem)] font-bold leading-[1.18] tracking-[-0.03em] text-[var(--ds-text)]"
          />
          <ul className="mt-12 grid gap-8 sm:grid-cols-3">
            {c.pillars.map((p, i) => (
              <m.li
                key={p.k}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: ease.out }}
                className="home-pillar"
              >
                <span className="font-mono text-xs text-[var(--ds-accent-text)]">{p.k}</span>
                <h3 className="ds-h3 mt-2 !text-[1.15rem]">{p.t}</h3>
                <p className="ds-small mt-2">{p.d}</p>
              </m.li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
