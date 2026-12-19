"use client";

import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check, Code2, LayoutDashboard, Smartphone } from "lucide-react";
import { Button, Character } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { ease } from "@/lib/motion";
import { HomeLogo } from "./HomeLogo";
import { RevealText } from "./motion-bits";
import { homeCopy } from "./copy";

const chipIcons = [Code2, LayoutDashboard, Smartphone];
const chipPos = [
  "left-[-6%] top-[16%] lg:left-[-14%]",
  "right-[-4%] top-[36%] xl:right-[-10%]",
  "left-[-2%] top-[70%] lg:left-[-10%]",
];

/**
 * Abertura cinematográfica. A sequência só começa quando a tela de seleção fecha (`ready`):
 * fundo → logomarca → título → personagem → botões e elementos complementares.
 */
export function HeroSection({ onRequestContact, ready }: { onRequestContact: () => void; ready: boolean }) {
  const { locale } = usePreferences();
  const c = homeCopy[locale].hero;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const charY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -70]);
  const ringsY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 90]);
  const chipFast = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -140]);
  const chipSlow = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -40]);
  const copyY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 50]);
  const chipMv = [chipFast, chipSlow, chipFast];

  const fade = (delay: number, y = 18) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, delay: reduce ? 0 : delay, ease: ease.out },
  });

  return (
    <section id="inicio" ref={ref} className="relative isolate overflow-hidden">
      {/* 1 · Fundo */}
      <m.div
        aria-hidden="true"
        className="home-hero-bg absolute inset-0 -z-20"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 1.2, ease: ease.out }}
      />
      <m.div
        aria-hidden="true"
        className="home-grid absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 1.6, delay: 0.2 }}
      />

      <div className="mx-auto grid min-h-[100svh] max-w-[84rem] items-center gap-x-6 px-4 pb-0 pt-28 sm:px-8 md:pt-32 lg:grid-cols-12 lg:pb-16 lg:pt-28">
        {/* Texto */}
        <m.div style={{ y: copyY }} className="relative z-10 lg:col-span-7">
          <m.div {...fade(0.35)}>
            <HomeLogo priority className="h-9 sm:h-14" />
          </m.div>

          <m.p
            {...fade(0.6)}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--ds-border-strong)] bg-white/70 px-3.5 py-2 font-mono text-[0.625rem] uppercase tracking-[0.1em] sm:mt-6 sm:gap-2.5 sm:px-4 sm:text-[0.6875rem] sm:tracking-[0.16em] text-[var(--ds-text-soft)] backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-ds-orange-500)] shadow-[0_0_0_4px_rgba(255,106,0,0.2)]" />
            {c.badge}
          </m.p>

          <RevealText
            as="h1"
            lines={c.lines}
            accent={c.accent}
            active={ready}
            delay={0.75}
            step={0.08}
            className="mt-6 font-[family-name:var(--font-display)] text-[clamp(2rem,8.3vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[var(--ds-text)] md:text-[clamp(2.8rem,5vw,4.2rem)] lg:text-[clamp(3rem,4.5vw,4.6rem)]"
          />

          <m.p {...fade(1.55)} className="ds-lead mt-5 sm:mt-6 max-w-[34rem]">
            {c.lead}
          </m.p>

          <m.div {...fade(1.7)} className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <Button size="lg" onClick={onRequestContact}>
              {c.start}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button size="lg" variant="outline" href="#projetos">
              {c.work}
            </Button>
          </m.div>

          <m.ul {...fade(1.9)} className="mt-9 hidden flex-wrap gap-x-6 gap-y-2.5 sm:flex">
            {c.benefits.map((b) => (
              <li key={b} className="inline-flex items-center gap-2 text-[0.8125rem] font-medium text-[var(--ds-text-soft)]">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--color-ds-orange-100)] text-[var(--color-ds-orange-700)]">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {b}
              </li>
            ))}
          </m.ul>
        </m.div>

        {/* Palco do personagem */}
        <div className="relative z-0 mt-10 flex justify-center lg:col-span-5 lg:mt-0 lg:justify-end">
          <div className="relative w-[min(92%,26rem)] md:w-[min(70%,26rem)] lg:w-[clamp(280px,31vw,460px)]">
            {/* Anéis orbitais */}
            <m.div
              aria-hidden="true"
              style={{ y: ringsY }}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={ready ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: 1.6, delay: reduce ? 0 : 0.9, ease: ease.out }}
              className="pointer-events-none absolute left-1/2 top-[44%] -z-10 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 md:top-[48%] lg:w-[135%]"
            >
              <span className="home-ring inset-0" data-style="dashed" />
              <span className="home-ring inset-[11%]" data-style="solid-strong" />
              <span className="home-ring inset-[22%]">
                <span className="home-ring-dot left-1/2 top-[-5px] -ml-[5px]" />
              </span>
              <span className="absolute inset-[18%] rounded-full bg-[radial-gradient(closest-side,rgba(255,106,0,0.3),transparent_72%)]" />
            </m.div>

            {/* 4 · Personagem */}
            <m.div
              style={{ y: charY }}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 70, scale: 0.96 }}
              animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
              transition={{ duration: 1.3, delay: reduce ? 0 : 1.15, ease: ease.out }}
            >
              <Character
                priority
                desktop="full"
                mobile="bust"
                sizes="(min-width: 1024px) 31vw, (min-width: 768px) 26rem, 92vw"
                imgClassName="max-md:[mask-image:linear-gradient(to_bottom,#000_82%,transparent)] md:drop-shadow-[0_30px_40px_rgba(22,23,26,0.28)]"
              />
            </m.div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 left-1/2 hidden h-6 w-[70%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(22,23,26,0.35),transparent)] blur-md md:block"
            />

            {/* 5 · Elementos complementares */}
            {c.chips.map((label, i) => {
              const Icon = chipIcons[i];
              return (
                <m.div
                  key={label}
                  aria-hidden="true"
                  style={{ y: chipMv[i] }}
                  className={`pointer-events-none absolute z-20 hidden md:block ${chipPos[i]}`}
                >
                  <m.div
                    initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 16 }}
                    animate={ready ? { opacity: 1, scale: 1, y: 0 } : undefined}
                    transition={{ duration: 0.8, delay: reduce ? 0 : 2 + i * 0.18, ease: ease.out }}
                  >
                    <span className="home-chip" style={{ animationDelay: `${i * -1.7}s` }}>
                      <span className="ico">
                        <Icon className="h-4 w-4" strokeWidth={2.2} />
                      </span>
                      {label}
                    </span>
                  </m.div>
                </m.div>
              );
            })}
          </div>
        </div>
      </div>

      <m.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: reduce ? 0 : 2.6, duration: 1 }}
        className="home-scroll-wrap pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="home-scroll-cue" />
        <span className="ds-label">{c.scroll}</span>
      </m.div>
    </section>
  );
}
