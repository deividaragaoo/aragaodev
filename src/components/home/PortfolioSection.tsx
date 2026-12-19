"use client";

import Image from "next/image";
import { m, useReducedMotion } from "framer-motion";
import { Badge, Container, Eyebrow } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { projects } from "@/lib/data";
import { getProjectCopy } from "@/lib/i18n";
import { ease } from "@/lib/motion";
import { RevealText } from "./motion-bits";
import { homeCopy } from "./copy";

const FEATURED_ID = "argo-pdv"; // tem seção própria

/**
 * Portfólio estático (sem links), com a mesma moldura, proporção e hierarquia em todos os projetos.
 * Cada capa usa a tela real do projeto e o brilho da cor da própria marca.
 */
export function PortfolioSection() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].portfolio;
  const reduce = useReducedMotion();
  const list = projects.filter((p) => p.id !== FEATURED_ID);

  return (
    <section id="projetos" className="ds-section relative scroll-mt-20" data-tone="soft">
      <Container size="xl">
        <div className="max-w-3xl">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <RevealText lines={[c.title]} className="ds-h1 mt-5 !text-[clamp(1.9rem,4.4vw,3.6rem)]" />
          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: ease.out }}
            className="ds-lead mt-5 max-w-xl"
          >
            {c.lead}
          </m.p>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-10 pb-0 sm:grid-cols-2 lg:mt-16 lg:gap-x-10 lg:gap-y-14 lg:pb-20">
          {list.map((p, i) => {
            const category = getProjectCopy(p.id, locale)?.category ?? p.category;
            const alt = p.gallery[0]?.alt ?? p.title;
            return (
              <li key={p.id} className={i % 2 === 1 ? "sm:translate-y-12 lg:translate-y-24" : ""}>
                <m.article
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 56, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-8%" }}
                  transition={{ duration: 1, ease: ease.out }}
                  className="pf2-card"
                  style={{ ["--pf-accent" as string]: p.accent }}
                >
                  <div className="pf2-stage">
                    <div className="pf2-win">
                      <div className="pf2-bar" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="pf2-shot">
                        <Image
                          src={p.screen}
                          alt={alt}
                          fill
                          sizes="(min-width: 1280px) 520px, (min-width: 640px) 44vw, 90vw"
                          quality={75}
                          className="object-cover object-left-top"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start justify-between gap-4 px-4 pb-4 pt-5 sm:px-5">
                    <div>
                      <p className="ds-label !text-[var(--ds-accent-text)]">
                        {String(i + 1).padStart(2, "0")} · {category}
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-[1.45rem] font-bold tracking-[-0.03em] sm:text-[1.65rem]">
                        {p.title}
                      </h3>
                      <p className="ds-small mt-2 max-w-md !text-[0.9375rem]">{c.shorts[p.id] ?? p.description}</p>
                    </div>
                  </div>
                  <ul className="flex flex-wrap gap-2 px-4 pb-4 sm:px-5" aria-label="Tecnologias">
                    {p.tags.map((t) => (
                      <li key={t}>
                        <Badge variant="neutral">{t}</Badge>
                      </li>
                    ))}
                  </ul>
                </m.article>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
