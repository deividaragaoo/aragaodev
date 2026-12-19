"use client";

import { m, useReducedMotion } from "framer-motion";
import { Container, Eyebrow, Orbit } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { ease } from "@/lib/motion";
import { RevealText } from "./motion-bits";
import { homeCopy } from "./copy";

export function DifferentialsSection() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].why;
  const reduce = useReducedMotion();

  return (
    <section id="diferenciais" className="ds-section relative scroll-mt-20 overflow-hidden" data-tone="light">
      <Container size="xl" className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <RevealText lines={[c.title]} className="ds-h1 mt-5 !text-[clamp(1.9rem,4vw,3.3rem)]" />
            <span aria-hidden="true" className="pointer-events-none mt-8 block w-[70%] max-w-xs text-[var(--color-ds-orange-500)] opacity-60 max-lg:hidden">
              <Orbit className="h-auto w-full" strokeWidth={1.5} />
            </span>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {c.items.map((it, i) => (
            <m.li
              key={it.t}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: i % 2 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-6%" }}
              transition={{ duration: 0.85, ease: ease.out }}
              className="why-row"
            >
              <span className="k">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-[1.3rem] font-bold tracking-[-0.025em] sm:text-[1.55rem]">{it.t}</h3>
                <p className="ds-body mt-1.5 max-w-xl">{it.d}</p>
              </div>
            </m.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
