"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Badge, Container, Eyebrow } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { projects } from "@/lib/data";
import { getProjectCopy } from "@/lib/i18n";
import { ease } from "@/lib/motion";
import { RevealText } from "./motion-bits";
import { homeCopy } from "./copy";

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
 * Vitrine de projetos: um aparelho em perspectiva no centro e a lista de projetos ao lado.
 * A "tela" exibe a capa de marca padronizada (sem capturas de tela e sem funcionalidades inventadas).
 * Mobile: o projeto selecionado abre inline, logo abaixo do item tocado.
 */
function Cover({ p, i }: { p: (typeof projects)[number]; i: number }) {
  return (
    <div className="pf3-stage !rounded-[0.5rem]" data-p={PATTERNS[i % PATTERNS.length]} style={{ ["--pf-accent" as string]: p.accent }}>
      <span className="pf3-glow" aria-hidden="true" />
      <span className="pf3-pattern" aria-hidden="true" />
      <span className="pf3-arc" aria-hidden="true" />
      <span className="pf3-ghost" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
      <span className="pf3-mono" aria-hidden="true">{MONOGRAMS[p.id] ?? p.title.slice(0, 2).toUpperCase()}</span>
      <h3 className="pf3-name">{p.title}</h3>
    </div>
  );
}

function Device({ p, i }: { p: (typeof projects)[number]; i: number }) {
  return (
    <div className="pf-device">
      <div className="pf-lid"><Cover p={p} i={i} /></div>
      <div className="pf-base" aria-hidden="true" />
    </div>
  );
}

export function PortfolioSection() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].portfolio;
  const reduce = useReducedMotion();
  const list = projects.filter((p) => p.id !== FEATURED_ID);
  const [active, setActive] = useState(0);
  const cur = list[active];

  const Info = ({ p, i }: { p: (typeof projects)[number]; i: number }) => {
    const category = getProjectCopy(p.id, locale)?.category ?? p.category;
    return (
      <div>
        <p className="ds-label !text-[var(--ds-accent-text)]">{String(i + 1).padStart(2, "0")} · {category}</p>
        <p className="ds-body mt-3 max-w-md !text-[0.9375rem]">{c.shorts[p.id] ?? p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologias">
          {p.tags.map((t) => (<li key={t}><Badge variant="neutral">{t}</Badge></li>))}
        </ul>
      </div>
    );
  };

  return (
    <section id="projetos" className="ds-section relative scroll-mt-20 overflow-hidden" data-tone="soft">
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

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Palco: aparelho em perspectiva (desktop) */}
          <div className="relative hidden lg:order-2 lg:col-span-7 lg:block" style={{ perspective: 1600 }}>
            <span aria-hidden="true" className="pf-floor" />
            <AnimatePresence mode="wait">
              <m.div
                key={cur.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, rotateY: 22, x: 60, scale: 0.94 }}
                animate={{ opacity: 1, rotateY: -9, x: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, rotateY: -30, x: -60 }}
                transition={{ duration: 0.55, ease: ease.out }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <Device p={cur} i={active} />
              </m.div>
            </AnimatePresence>
          </div>

          <ul role="tablist" aria-label={c.eyebrow} className="lg:order-1 lg:col-span-5">
            {list.map((p, i) => {
              const on = i === active;
              return (
                <li key={p.id} className="border-b border-[var(--ds-border-strong)] first:border-t">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(i)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                    onFocus={() => setActive(i)}
                    className="pf-row group flex w-full items-center gap-4 py-4 text-left lg:py-5"
                    data-on={on}
                    style={{ ["--pf-accent" as string]: p.accent }}
                  >
                    <span className="font-mono text-xs text-[var(--ds-text-muted)] group-data-[on=true]:text-[var(--ds-accent-text)]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-[family-name:var(--font-display)] text-[clamp(1.25rem,2.4vw,1.9rem)] font-bold leading-tight tracking-[-0.03em] text-[var(--ds-text-muted)] transition-colors group-data-[on=true]:text-[var(--ds-text)]">{p.title}</span>
                    <span aria-hidden="true" className="ml-auto h-2.5 w-2.5 shrink-0 rounded-full transition-transform group-data-[on=true]:scale-150" style={{ background: p.accent }} />
                  </button>
                  {on && (
                    <div className="pb-6">
                      <div className="lg:hidden"><Device p={p} i={i} /></div>
                      <div className="mt-5"><Info p={p} i={i} /></div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
