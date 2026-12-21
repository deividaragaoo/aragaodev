"use client";

import { useState } from "react";
import { Cable, Globe, Layers, Settings2, ShoppingBag, Smartphone, Workflow } from "lucide-react";
import { usePreferences } from "@/components/providers/SitePreferences";
import { Reveal } from "../motion-bits";
import { HorizonEdge } from "../stage/HorizonEdge";
import { homeCopy } from "../copy";
import { Viz } from "./service-viz";
import "./scenes.css";

const icons = [Globe, Settings2, Smartphone, ShoppingBag, Workflow, Layers, Cable];

/**
 * Opção B · Cena 03 — Index. Índice tipográfico dos 7 serviços: numeral em contorno, nome e descrição sempre visíveis
 * e uma "placa" ilustrativa em perspectiva do lado oposto. Linhas ímpares entram pela esquerda, pares pela direita.
 */
export function IndexScene({ onRequestContact }: { onRequestContact: () => void }) {
  const { locale } = usePreferences();
  const c = homeCopy[locale].services;
  const [on, setOn] = useState<number | null>(null);

  return (
    <section id="servicos" className="relative scroll-mt-20 overflow-hidden bg-[#f6f4f0] py-20 sm:py-28" data-tone="light">
      <HorizonEdge />
      <div className="mx-auto max-w-[90rem] px-5 sm:px-10 lg:px-[4vw]">
        <Reveal dir="left" className="max-w-[46rem]">
          <p className="st-eyebrow">{c.eyebrow}</p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2rem,4.4vw,4.2rem)] font-extrabold leading-[1] tracking-[-0.045em] text-[var(--ds-text)]">{c.title}</h2>
          <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-[var(--ds-text-soft)]">{c.lead}</p>
        </Reveal>

        <ol className="mt-12 lg:mt-16">
          {c.items.map((s, i) => {
            const Icon = icons[i];
            const flip = i % 2 === 1;
            return (
              <li key={s.t} className="ix-row" data-flip={flip} data-on={on === i} onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)}>
                <Reveal dir={flip ? "right" : "left"} className="ix-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</Reveal>
                <Reveal dir={flip ? "right" : "left"} delay={0.08} className="ix-body max-w-[36rem]">
                  <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-[var(--color-ds-orange-50)] text-[var(--color-ds-orange-700)] ring-1 ring-[rgba(255,106,0,0.25)]"><Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" /></span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.5rem,2.6vw,2.3rem)] font-bold tracking-[-0.035em] text-[var(--ds-text)]">{s.t}</h3>
                  <p className="mt-2 text-[1rem] leading-relaxed text-[var(--ds-text-soft)]">{s.d}</p>
                  <button type="button" onClick={onRequestContact} className="mt-3 text-sm font-semibold text-[var(--ds-accent-text)] underline-offset-4 hover:underline">
                    {locale === "en" ? "Talk about this" : "Conversar sobre isso"} →
                  </button>
                </Reveal>
                <Reveal dir={flip ? "left" : "right"} delay={0.16} className="ix-plate-wrap" aria-hidden="true">
                  <div className="ix-plate"><Viz i={i} /></div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
