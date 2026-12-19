"use client";

import { m, useReducedMotion } from "framer-motion";
import { Badge, Container, Eyebrow } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { projects } from "@/lib/data";
import { getProjectCopy } from "@/lib/i18n";
import { ease } from "@/lib/motion";
import { RevealText } from "./motion-bits";
import { homeCopy } from "./copy";

function tilt(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--ry", `${x * 10}deg`);
  el.style.setProperty("--rx", `${-y * 8}deg`);
  el.style.setProperty("--lx", `${(x + 0.5) * 100}%`);
  el.style.setProperty("--ly", `${(y + 0.5) * 100}%`);
}
function untilt(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--ry", "0deg");
  e.currentTarget.style.setProperty("--rx", "0deg");
}

const FEATURED_ID = "argo-pdv"; // tem seção própria
const PATTERNS = ["grid", "dots", "lines", "rings", "grid", "dots"] as const;
const MONOGRAMS: Record<string, string> = {
  "partiu-pizza": "PP",
  "pizzaria-carioca": "PC",
  "pierre-onassis": "PO",
  "bruno-toquinho": "BT",
  "mana-pizzaria": "MP",
  "sistema-concessionarias": "SC",
};

/**
 * Portfólio estático (sem links). Cada projeto tem uma capa de marca padronizada (monograma, nome e a cor
 * da própria marca), sem capturas de tela. Todas com a mesma proporção, moldura e hierarquia.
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
                        return (
              <li key={p.id} className={i % 2 === 1 ? "sm:translate-y-12 lg:translate-y-24" : ""}>
                <m.article
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 56, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-8%" }}
                  transition={{ duration: 1, ease: ease.out }}
                  className="pf2-card pf2-3d"
                  onPointerMove={tilt}
                  onPointerLeave={untilt}
                  style={{ ["--pf-accent" as string]: p.accent }}
                >
                  <div className="pf3-stage" data-p={PATTERNS[i % PATTERNS.length]}>
                    <span className="pf3-glow" aria-hidden="true" />
                    <span className="pf3-pattern" aria-hidden="true" />
                    <span className="pf3-arc" aria-hidden="true" />
                    <span className="pf3-ghost" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="pf3-mono" aria-hidden="true">
                      {MONOGRAMS[p.id] ?? p.title.slice(0, 2).toUpperCase()}
                    </span>
                    <h3 className="pf3-name">{p.title}</h3>
                  </div>
                  <div className="flex items-start justify-between gap-4 px-4 pb-4 pt-5 sm:px-5">
                    <div>
                      <p className="ds-label !text-[var(--ds-accent-text)]">
                        {String(i + 1).padStart(2, "0")} · {category}
                      </p>
                      <p className="ds-body mt-3 max-w-md !text-[0.9375rem]">{c.shorts[p.id] ?? p.description}</p>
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
