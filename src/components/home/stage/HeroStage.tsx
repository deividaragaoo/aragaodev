"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { CharacterArt } from "@/components/scene/CharacterShot";
import { homeCopy } from "../copy";
import { sceneCopy } from "../scenes/copy";
import "./stage.css";

/** Painel de vidro com interface ilustrativa (não representa projetos nem métricas reais). */
function Pane({ label, kind }: { label: string; kind: "site" | "system" | "app" }) {
  return (
    <div className="hs-pane" aria-hidden="true">
      <div className="hs-pane-bar"><i /><i /><i /><span>{label}</span></div>
      {kind === "site" && (
        <div className="hs-pane-body">
          <b className="hs-sk hs-sk-hero" /><b className="hs-sk w-2/3" /><b className="hs-sk w-1/2" />
          <div className="mt-2 flex gap-1.5"><b className="hs-sk hs-sk-btn" /><b className="hs-sk hs-sk-btn hs-sk-ghost" /></div>
        </div>
      )}
      {kind === "system" && (
        <div className="hs-pane-body">
          <div className="hs-bars">{[38, 62, 48, 80, 56, 92, 70].map((h, i) => (<i key={i} style={{ height: `${h}%` }} />))}</div>
          <b className="hs-sk w-3/4" />
        </div>
      )}
      {kind === "app" && (
        <div className="hs-pane-body">
          <div className="grid grid-cols-2 gap-1.5"><b className="hs-sk hs-sk-tile" /><b className="hs-sk hs-sk-tile" /><b className="hs-sk hs-sk-tile" /><b className="hs-sk hs-sk-tile" /></div>
        </div>
      )}
    </div>
  );
}

/**
 * Opção B · Cena 01 — "Stage". Palco escuro em perspectiva: piso em grade que recua até um horizonte laranja,
 * palavra gigante em contorno atrás do personagem, painéis de vidro (Sites / Sistemas / Aplicativos) em profundidade.
 * Texto, botões e personagem estão no HTML inicial; a entrada é por CSS (transform) e vem dos lados. Sem scroll controlado.
 */
export function HeroStage({ onRequestContact }: { onRequestContact: () => void }) {
  const { locale } = usePreferences();
  const hero = homeCopy[locale].hero;
  const c = sceneCopy[locale].entry;
  const svc = homeCopy[locale].services.items;
  const d = (s: number) => ({ ["--d" as string]: `${s}s` });

  return (
    <section id="inicio" data-tone="dark" className="hs-root ds-tone-dark relative h-[100svh] min-h-[35rem] overflow-hidden">
      <div aria-hidden="true" className="hs-glow absolute inset-0" />
      <div aria-hidden="true" className="hs-word">ARAGÃO</div>

      {/* Piso em perspectiva + horizonte (a linha abre dos dois lados) */}
      <div aria-hidden="true" className="hs-floor-wrap">
        <div className="hs-floor" />
      </div>
      <span aria-hidden="true" className="hs-horizon hs-horizon-l" />
      <span aria-hidden="true" className="hs-horizon hs-horizon-r" />

      {/* Painéis de vidro — entram pelos lados, em profundidades diferentes */}
      <div aria-hidden="true" className="hs-slot hs-slot-a"><div className="hs-in-l" style={d(0.35)}><Pane label={svc[0]?.t ?? "Sites"} kind="site" /></div></div>
      <div aria-hidden="true" className="hs-slot hs-slot-b"><div className="hs-in-l" style={d(0.5)}><Pane label={svc[1]?.t ?? "Sistemas"} kind="system" /></div></div>
      <div aria-hidden="true" className="hs-slot hs-slot-c"><div className="hs-in-r" style={d(0.45)}><Pane label={svc[2]?.t ?? "Apps"} kind="app" /></div></div>

      {/* Personagem oficial */}
      <div className="hs-char">
        <div className="hero-in" style={d(0.1)}>
          <span aria-hidden="true" className="hs-rim" />
          <CharacterArt priority desktop="full" mobile="bust" sizesDesktop="36vw" sizesMobile="80vw" className="hs-char-img" />
        </div>
      </div>

      {/* Texto */}
      <div className="hs-copy">
        <p className="hero-in hs-badge" style={d(0.1)}>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-ds-orange-500)] shadow-[0_0_0_4px_rgba(255,106,0,0.25)]" />
          {hero.badge}
        </p>
        <h1 className="hero-in hs-title" style={d(0.15)}>
          {c.title.map((l) => (<span key={l} className="block">{l}{" "}</span>))}
          <span className="hs-acc block">{c.accent}</span>
        </h1>
        <p className="hero-in hs-lead" style={d(0.25)}>{hero.lead}</p>
        <div className="hero-in mt-6 flex flex-col gap-3 sm:flex-row" style={d(0.32)}>
          <Button size="lg" onClick={onRequestContact}>
            {hero.start}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
          <Button size="lg" variant="outline" href="#projetos">{hero.work}</Button>
        </div>
      </div>
    </section>
  );
}
